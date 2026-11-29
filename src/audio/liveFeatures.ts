// Per-frame features from live audio (shared computer / tab audio or the
// microphone). The offline FeatureExtractor sees the whole track ahead of time;
// here every value comes from the sound so far:
// - every new sample goes through band filters in 5 ms steps (like the offline
//   analysis), so kicks or note onsets are caught however fast the screen redraws
// - the tempo locks on after a few seconds of beats
// - a drop is recognised when strong beats come back after a quiet part
// Levels are normalised with slow automatic gains, so quiet and loud sources
// both move the visuals.

import { estimateTempo } from './analysis';
import { clamp, highpass4, lowpass4, percentile, type Biquad } from './dsp';
import { KICK_SLOTS, smoothTo, WAVE_POINTS, type Features, type ReactOptions } from './features';
import { extractWave, SpectrumAnalyzer } from './spectrum';

/** Analysis steps per second (same as the offline envelopes). */
const HOP_RATE = 200;
/** Seconds of onsets kept for the tempo estimate and the intensity. */
const HISTORY = 12;
/** Kick-band share (dB) below which pulses follow note onsets (see analysis.ts). */
const ONSET_SHARE_DB = -15;
const TRAVEL_TAU = 0.25;

// band order: kick, full, sub, bass, low-mid, mid, high
const KICK = 0;
const FULL = 1;
const BANDS = 7;

interface Onset {
    t: number;
    s: number;
    v: number;
}

/** A biquad cascade that keeps its state between calls (one sample at a time). */
class StreamFilter {
    private readonly z1: Float64Array;
    private readonly z2: Float64Array;
    constructor(private readonly stages: Biquad[]) {
        this.z1 = new Float64Array(stages.length);
        this.z2 = new Float64Array(stages.length);
    }
    step(x: number): number {
        let y = x;
        for (let s = 0; s < this.stages.length; s++) {
            const { b0, b1, b2, a1, a2 } = this.stages[s];
            const out = b0 * y + this.z1[s];
            this.z1[s] = b1 * y - a1 * out + this.z2[s];
            this.z2[s] = b2 * y - a2 * out;
            y = out;
        }
        return y;
    }
}

/** Mean and spread of the last second of detection values (O(1) per step). */
class RunningStats {
    private readonly buf: Float64Array;
    private head = 0;
    private n = 0;
    private sum = 0;
    private sum2 = 0;
    constructor(size: number) {
        this.buf = new Float64Array(size);
    }
    push(v: number): void {
        if (this.n === this.buf.length) {
            const old = this.buf[this.head];
            this.sum -= old;
            this.sum2 -= old * old;
        } else {
            this.n++;
        }
        this.buf[this.head] = v;
        this.head = (this.head + 1) % this.buf.length;
        this.sum += v;
        this.sum2 += v * v;
    }
    get mean(): number {
        return this.n ? this.sum / this.n : 0;
    }
    get sd(): number {
        if (!this.n) return 0;
        const m = this.sum / this.n;
        return Math.sqrt(Math.max(0, this.sum2 / this.n - m * m));
    }
}

/** dB level follower: jumps up at once, falls slowly, never below a floor. */
function follow(peak: number, db: number, dt: number, fallPerSec: number, floor: number): number {
    return Math.max(floor, db > peak ? db : peak - fallPerSec * dt);
}

export class LiveFeatures {
    readonly pulseSourceInfo = { onsets: false };
    private readonly analyzer: SpectrumAnalyzer;
    private readonly f: Features;
    private raw = new Float32Array(96);
    private peakAge = new Float32Array(96);
    // ---- 5 ms analysis steps
    private readonly hopLen: number;
    private readonly hopDt: number;
    private readonly filters: (StreamFilter | null)[];
    private readonly acc = new Float64Array(BANDS);
    private hopFill = 0;
    private hops = 0;
    /** band power of the last three steps (for a 3-step average, like the offline envelopes) */
    private readonly powHist: Float64Array[] = [new Float64Array(BANDS), new Float64Array(BANDS), new Float64Array(BANDS)];
    private readonly dbHist: Float64Array[] = [new Float64Array(BANDS).fill(-120), new Float64Array(BANDS).fill(-120), new Float64Array(BANDS).fill(-120)];
    private readonly ref = new Float64Array(BANDS).fill(-60);
    private readonly normHist: Float64Array[] = [new Float64Array(BANDS), new Float64Array(BANDS), new Float64Array(BANDS)];
    private readonly level = new Float64Array(BANDS);
    private energyNow = 0;
    private kickShare = 0;
    private onsetMode = false;
    private rawOdf = [0, 0, 0];
    private odfPrev = 0;
    private readonly stats: RunningStats;
    private onsets: Onset[] = [];
    private lastOnset = -1;
    // ---- per frame
    private tempoAt = 0;
    private bpm = 0;
    private phase = 0;
    private pendingBpm = 0;
    private energySlow = 0;
    private lastDrop = -99;
    private dropStrength = 0;
    private dropCount = 0;
    private hitSince = 0;

    constructor(private readonly sampleRate: number) {
        this.analyzer = new SpectrumAnalyzer(sampleRate);
        const sr = sampleRate;
        this.hopLen = Math.max(1, Math.round(sr / HOP_RATE));
        this.hopDt = this.hopLen / sr;
        this.stats = new RunningStats(HOP_RATE);
        this.filters = [
            new StreamFilter([...highpass4(sr, 30), ...lowpass4(sr, 150)]),
            null,
            new StreamFilter(lowpass4(sr, 60)),
            new StreamFilter([...highpass4(sr, 60), ...lowpass4(sr, 250)]),
            new StreamFilter([...highpass4(sr, 250), ...lowpass4(sr, 1000)]),
            new StreamFilter([...highpass4(sr, 1000), ...lowpass4(sr, 4000)]),
            new StreamFilter(highpass4(sr, 4000)),
        ];
        this.f = {
            time: 0,
            dt: 0,
            duration: 0,
            progress: 0,
            spectrum: new Float32Array(96),
            peaks: new Float32Array(96),
            wave: new Float32Array(WAVE_POINTS),
            waveR: new Float32Array(WAVE_POINTS),
            sub: 0,
            bass: 0,
            lowMid: 0,
            mid: 0,
            high: 0,
            energy: 0,
            kick: 0,
            kickAge: 99,
            kickHit: 0,
            recentKicks: new Float32Array(KICK_SLOTS * 2),
            bpm: 120,
            beatPhase: 0,
            beatIndex: 0,
            barPhase: 0,
            barIndex: 0,
            beatPulse: 0,
            intensity: 0.3,
            drop: 0,
            dropAge: 99,
            dropHit: 0,
            build: 0,
            section: 'intro',
            hot: 0,
            dropCount: 0,
            travel: 0,
            kickTravel: 0,
        };
    }

    /** Minimum buffer length the caller should provide (longer buffers are fine). */
    get bufferSize(): number {
        return this.analyzer.size;
    }

    /** Detected tempo, or 0 while it is still locking on. */
    get tempo(): number {
        return this.bpm;
    }

    /** One 5 ms analysis step that ended at `t` (seconds). */
    private hop(t: number, sens: number): void {
        const dt = this.hopDt;
        this.hops++;
        // band dB over the last three steps
        const pw = this.powHist;
        pw.push(pw.shift()!);
        for (let b = 0; b < BANDS; b++) pw[2][b] = this.acc[b] / this.hopLen;
        const db = this.dbHist;
        db.push(db.shift()!);
        for (let b = 0; b < BANDS; b++) db[2][b] = 10 * Math.log10((pw[0][b] + pw[1][b] + pw[2][b]) / 3 + 1e-14);
        const now = db[2];
        // slow automatic gains; the kick reference falls slowest so breakdowns do not turn into kicks
        for (let b = 0; b < BANDS; b++) this.ref[b] = follow(this.ref[b], now[b], dt, b === KICK ? 0.3 : 1.2, b === KICK ? -95 : -75);
        const nh = this.normHist;
        nh.push(nh.shift()!);
        for (let b = 0; b < BANDS; b++) {
            nh[2][b] = clamp((now[b] - (this.ref[b] - 36)) / 36);
            this.level[b] = nh[2][b];
        }
        const silent = now[FULL] < -78;
        this.energyNow = silent ? 0 : clamp((now[FULL] - (this.ref[FULL] - 30)) / 30);

        // kick drum, or note onsets when the kick band carries little of the mix
        this.kickShare += (this.ref[KICK] - this.ref[FULL] - this.kickShare) * Math.min(1, dt / 1.5);
        if (this.hops > HOP_RATE / 2) {
            if (!this.onsetMode && this.kickShare < ONSET_SHARE_DB) this.onsetMode = true;
            else if (this.onsetMode && this.kickShare > ONSET_SHARE_DB + 3) this.onsetMode = false;
        }

        // detection function: kick-band rise over 10 ms (dB), or the rise of all bands
        let raw: number;
        if (this.onsetMode) {
            const w = [0, 0, 0, 0.8, 1, 1, 0.6];
            raw = 0;
            for (let b = 3; b < BANDS; b++) raw += w[b] * Math.max(0, nh[2][b] - nh[0][b]);
        } else {
            raw = Math.max(0, now[KICK] - db[0][KICK]);
        }
        this.rawOdf = [this.rawOdf[1], this.rawOdf[2], raw];
        // smoothed value for the previous step (centred, so it lags one step)
        const odf = 0.25 * this.rawOdf[0] + 0.5 * this.rawOdf[1] + 0.25 * this.rawOdf[2];
        const tOdf = t - dt;
        const k = this.onsetMode ? 1.9 - 1.3 * sens : 2.2 - 1.6 * sens;
        const absMin = this.onsetMode ? 0.07 - 0.04 * sens : 4 - 2.5 * sens;
        const minGap = this.onsetMode ? 0.09 : 0.07;
        const levelRange = 10 + 20 * sens;
        const loud = !silent && (this.onsetMode ? now[FULL] > this.ref[FULL] - 38 : now[KICK] > this.ref[KICK] - levelRange);
        const thr = this.stats.mean + k * this.stats.sd;
        this.stats.push(odf);
        const last = this.onsets[this.onsets.length - 1];
        if (last && tOdf - last.t < 0.03 && odf > last.v) {
            // still rising just after the onset: refine its strength
            last.v = odf;
            last.s = this.strength(odf, now);
        } else if (this.hops > 4 && odf >= absMin && odf >= thr && odf > this.odfPrev && tOdf - this.lastOnset >= minGap && loud) {
            const s = this.strength(odf, now);
            this.onsets.push({ t: tOdf, s, v: odf });
            this.lastOnset = tOdf;
            this.hitSince = Math.max(this.hitSince, s);
        }
        this.odfPrev = odf;
    }

    private strength(odf: number, db: Float64Array): number {
        const vals = this.onsets.slice(-32).map((o) => o.v);
        vals.push(odf);
        const vRef = Math.max(1e-3, percentile(vals, 0.9));
        if (this.onsetMode) {
            const lv = clamp((db[FULL] - (this.ref[FULL] - 38)) / 38);
            return clamp(0.35 * lv + 0.65 * clamp(odf / vRef), 0.12, 1);
        }
        const range = 30;
        const lv = clamp((db[KICK] - (this.ref[KICK] - range)) / range);
        return clamp(0.55 * lv + 0.45 * clamp(odf / vRef), 0.1, 1);
    }

    /**
     * Features for the newest audio. `left` / `right` hold the latest
     * `bufferSize` samples (the newest at the end), `newSamples` of them arrived
     * since the last call, and `time` (seconds) is the time of the newest sample.
     */
    compute(left: Float32Array, right: Float32Array, time: number, dt: number, o: ReactOptions, sensitivity = 0.5, newSamples?: number): Features {
        const f = this.f;
        const sr = this.sampleRate;
        dt = Math.max(1e-3, Math.min(0.1, dt));
        f.time = time;
        f.dt = dt;
        const sens = clamp(sensitivity);

        // ---- every new sample, in 5 ms steps
        const len = left.length;
        const fresh = Math.min(len, Math.max(0, Math.round(newSamples ?? dt * sr)));
        this.hitSince = 0;
        for (let i = len - fresh; i < len; i++) {
            const x = (left[i] + right[i]) * 0.5;
            for (let b = 0; b < BANDS; b++) {
                const y = b === FULL ? x : this.filters[b]!.step(x);
                this.acc[b] += y * y;
            }
            if (++this.hopFill >= this.hopLen) {
                this.hop(time - (len - 1 - i) / sr, sens);
                this.acc.fill(0);
                this.hopFill = 0;
            }
        }
        this.pulseSourceInfo.onsets = this.onsetMode;
        while (this.onsets.length && this.onsets[0].t < time - HISTORY) this.onsets.shift();

        // ---- spectrum bars, peaks and scope wave (same look as with a loaded track)
        const bars = o.spectrum.bars;
        if (f.spectrum.length !== bars) {
            f.spectrum = new Float32Array(bars);
            f.peaks = new Float32Array(bars);
            this.raw = new Float32Array(bars);
            this.peakAge = new Float32Array(bars);
        }
        const chans = [left, right];
        this.analyzer.compute(chans, len - this.analyzer.size / 2, o.spectrum, this.raw);
        for (let i = 0; i < bars; i++) {
            const v = smoothTo(f.spectrum[i], this.raw[i], dt, 0.012, o.spectrumRelease);
            f.spectrum[i] = v;
            if (v >= f.peaks[i]) {
                f.peaks[i] = v;
                this.peakAge[i] = 0;
            } else {
                this.peakAge[i] += dt;
                if (this.peakAge[i] > 0.25) f.peaks[i] = Math.max(v, f.peaks[i] - (this.peakAge[i] - 0.25) * 2.2 * dt);
            }
        }
        extractWave(chans, len, Math.round(sr * 0.03), f.wave, f.waveR);

        // ---- band levels
        f.sub = smoothTo(f.sub, this.level[2], dt, 0.015, o.bandRelease);
        f.bass = smoothTo(f.bass, this.level[3], dt, 0.015, o.bandRelease);
        f.lowMid = smoothTo(f.lowMid, this.level[4], dt, 0.015, o.bandRelease);
        f.mid = smoothTo(f.mid, this.level[5], dt, 0.015, o.bandRelease);
        f.high = smoothTo(f.high, this.level[6], dt, 0.01, o.bandRelease * 0.8);
        f.energy = smoothTo(f.energy, this.energyNow, dt, 0.03, 0.3);
        this.energySlow = smoothTo(this.energySlow, f.energy, dt, 0.5, 1.2);

        // ---- kick pulse and the last kicks (shock rings, echoes, bouncing letters)
        f.kickHit = this.hitSince;
        let kick = 0;
        let pulseSum = 0;
        for (let s = 0; s < KICK_SLOTS; s++) {
            const on = this.onsets[this.onsets.length - 1 - s];
            f.recentKicks[s * 2] = on ? Math.max(0, time - on.t) : 99;
            f.recentKicks[s * 2 + 1] = on ? on.s : 0;
            if (on) kick = Math.max(kick, on.s * Math.exp(-Math.max(0, time - on.t) / Math.max(0.02, o.kickDecay)));
        }
        for (let i = this.onsets.length - 1; i >= 0 && i >= this.onsets.length - 12; i--) pulseSum += this.onsets[i].s * Math.exp(-Math.max(0, time - this.onsets[i].t) / TRAVEL_TAU);
        f.kick = kick;
        f.kickAge = this.lastOnset >= 0 ? Math.max(0, time - this.lastOnset) : 99;
        f.travel += f.energy * dt;
        f.kickTravel += pulseSum * dt;

        // ---- tempo: re-estimated twice a second from the recent onsets
        if (time - this.tempoAt >= 0.5 && this.onsets.length >= 8) {
            this.tempoAt = time;
            const times = Float32Array.from(this.onsets.map((x) => x.t));
            const str = Float32Array.from(this.onsets.map((x) => x.s));
            const est = estimateTempo(times, str, 60, 320, null);
            if (est && est.confidence >= 0.2) {
                const close = this.bpm > 0 && Math.abs(est.bpm - this.bpm) / this.bpm < 0.04;
                // a different tempo has to show up twice in a row before the grid jumps to it
                if (!this.bpm || close || (this.pendingBpm && Math.abs(est.bpm - this.pendingBpm) / est.bpm < 0.04)) {
                    this.bpm = est.bpm;
                    this.phase = est.phase;
                    this.pendingBpm = 0;
                } else {
                    this.pendingBpm = est.bpm;
                }
            }
        }
        const bpm = this.bpm || 120;
        const period = 60 / bpm;
        const x = (time - this.phase) / period;
        f.bpm = bpm;
        f.beatIndex = Math.floor(x);
        f.beatPhase = x - Math.floor(x);
        f.barIndex = Math.floor(f.beatIndex / 4);
        f.barPhase = ((((f.beatIndex % 4) + 4) % 4) + f.beatPhase) / 4;
        f.beatPulse = this.bpm ? Math.exp((-(f.beatPhase * period) / Math.max(0.05, o.kickDecay)) * 1.2) : 0;

        // ---- intensity, drop scene, drops
        let recent = 0;
        let recentN = 0;
        let before = 0;
        for (const on of this.onsets) {
            if (on.t > time - 2) recent += on.s;
            if (on.t > time - 1.2) recentN++;
            if (on.t > time - 4.5 && on.t < time - 1.2 && on.s > 0.4) before++;
        }
        const kd = clamp(recent / 2 / (bpm / 60) / 0.85);
        const target = this.onsetMode ? 0.08 + 0.3 * kd + 0.62 * this.energySlow : 0.08 + 0.6 * kd + 0.32 * this.energySlow * this.energySlow;
        f.intensity = smoothTo(f.intensity, clamp(target), dt, 0.4, 0.8);
        f.hot = smoothTo(f.hot, kd > 0.55 ? 1 : 0, dt, 0.12, 0.45);
        f.dropHit = 0;
        if (!this.onsetMode && before === 0 && recentN >= 3 && f.energy > 0.45 && time - this.lastDrop > 10 && time > 6) {
            this.lastDrop = time;
            this.dropStrength = clamp(0.55 + (f.energy - this.energySlow) * 1.6, 0.3, 1);
            this.dropCount++;
            f.dropHit = this.dropStrength;
        }
        f.dropAge = time - this.lastDrop;
        f.drop = f.dropAge < 50 ? this.dropStrength * Math.exp(-f.dropAge / 1.6) : 0;
        f.dropCount = this.dropCount;
        f.build = 0;
        f.section = f.hot > 0.5 ? (f.dropAge < 30 ? 'drop' : 'main') : time < 8 ? 'intro' : 'breakdown';
        return f;
    }
}
