// Procedural hard-dance track synthesiser. Used by the unit tests to validate
// kick / BPM / drop detection against known ground truth, and handy for
// generating test material. Pure TS, no DOM.

import { mulberry32 } from './dsp';

export interface SynthPart {
    bars: number;
    kicks: boolean;
    pads?: boolean;
    build?: boolean;
    hats?: boolean;
    reverseBass?: boolean;
    /** Kick rolls (16ths) in the last bar of the part. */
    roll?: boolean;
    /** Quiet, accelerating build-up kicks (quarters, then 8ths, then 16ths). */
    buildKicks?: boolean;
    /** Loudness of the build-up kicks (default 0.22, ramps up by 0.2). */
    buildKickAmp?: number;
}

export interface SynthOptions {
    bpm: number;
    sampleRate?: number;
    parts: SynthPart[];
    seed?: number;
    kickTail?: number;
}

export interface SynthResult {
    mono: Float32Array;
    sampleRate: number;
    kickTimes: number[];
    dropTimes: number[];
    duration: number;
}

export function synthTrack(opts: SynthOptions): SynthResult {
    const sr = opts.sampleRate ?? 44100;
    const beat = 60 / opts.bpm;
    const totalBars = opts.parts.reduce((a, p) => a + p.bars, 0);
    const duration = totalBars * 4 * beat + 1;
    const out = new Float32Array(Math.ceil(duration * sr));
    const rnd = mulberry32(opts.seed ?? 7);
    const kickTimes: number[] = [];
    const dropTimes: number[] = [];
    const tail = Math.min(opts.kickTail ?? 0.3, beat * 0.92);

    const addKick = (t0: number, amp: number) => {
        const start = Math.round(t0 * sr);
        const len = Math.round(tail * sr);
        let phase = 0;
        for (let i = 0; i < len && start + i < out.length; i++) {
            const t = i / sr;
            const f = 52 + 190 * Math.exp(-t / 0.02);
            phase += (2 * Math.PI * f) / sr;
            const envA = t < 0.002 ? t / 0.002 : Math.exp(-t / (tail * 0.9));
            const fade = i > len - sr * 0.01 ? (len - i) / (sr * 0.01) : 1;
            let s = Math.sin(phase) * envA;
            s = Math.tanh(5 * s) * 0.75 * fade;
            const click = t < 0.004 ? (rnd() * 2 - 1) * (1 - t / 0.004) * 0.4 : 0;
            out[start + i] += amp * (s + click);
        }
        kickTimes.push(t0);
    };

    const addNoise = (t0: number, dur: number, amp: number, hp: boolean) => {
        const start = Math.round(t0 * sr);
        const len = Math.round(dur * sr);
        let prev = 0;
        for (let i = 0; i < len && start + i < out.length; i++) {
            const t = i / sr;
            const n = rnd() * 2 - 1;
            const v = hp ? n - prev : n;
            prev = n;
            out[start + i] += v * amp * Math.exp(-t / (dur * 0.35));
        }
    };

    const addTone = (t0: number, dur: number, freq: number, amp: number, rise = false) => {
        const start = Math.round(t0 * sr);
        const len = Math.round(dur * sr);
        for (let i = 0; i < len && start + i < out.length; i++) {
            const t = i / sr;
            const e = rise ? Math.pow(t / dur, 2) : Math.min(1, t / 0.05) * Math.min(1, (dur - t) / 0.05);
            out[start + i] += Math.sin(2 * Math.PI * freq * t) * amp * e;
        }
    };

    let bar = 0;
    let prevKicks = true;
    let prevLen = 0;
    for (const part of opts.parts) {
        const t0 = bar * 4 * beat;
        if (part.kicks && !prevKicks && prevLen >= 4) dropTimes.push(t0);
        for (let b = 0; b < part.bars; b++) {
            for (let q = 0; q < 4; q++) {
                const t = t0 + (b * 4 + q) * beat;
                const lastBar = b === part.bars - 1;
                if (part.kicks) {
                    if (part.roll && lastBar && q >= 2) {
                        for (let s = 0; s < 4; s++) addKick(t + (s * beat) / 4, 0.8);
                    } else {
                        addKick(t, 0.9);
                    }
                }
                if (part.hats) addNoise(t + beat / 2, 0.05, 0.12, true);
                if (part.reverseBass) addTone(t + beat * 0.3, beat * 0.45, 55, 0.25, true);
                if (part.buildKicks) {
                    const prog = (b * 4 + q) / (part.bars * 4);
                    const div = prog < 0.5 ? 1 : prog < 0.75 ? 2 : 4;
                    for (let k = 0; k < div; k++) {
                        addKick(t + (k * beat) / div, (part.buildKickAmp ?? 0.22) + 0.2 * prog);
                        kickTimes.pop(); // not counted as real kicks
                    }
                }
                if (part.build) {
                    const prog = (b * 4 + q) / (part.bars * 4);
                    const div = prog < 0.5 ? 2 : prog < 0.75 ? 4 : 8;
                    for (let s = 0; s < div; s++) addNoise(t + (s * beat) / div, 0.06, 0.15 + 0.25 * prog, true);
                }
            }
            if (part.pads) {
                const tb = t0 + b * 4 * beat;
                const chord = [220, 277.18, 329.63, 110];
                for (const f of chord) addTone(tb, 4 * beat, f, 0.05);
                addTone(tb, 4 * beat, 55, 0.04);
            }
        }
        bar += part.bars;
        prevKicks = part.kicks;
        prevLen = part.bars;
    }

    // normalise to -1 dBFS
    let peak = 1e-9;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    const g = 0.89 / peak;
    for (let i = 0; i < out.length; i++) out[i] *= g;

    return { mono: out, sampleRate: sr, kickTimes, dropTimes, duration: out.length / sr };
}

export interface PianoOptions {
    bpm: number;
    bars: number;
    /** pitch multiplier (2 = an octave up) */
    pitch?: number;
    sampleRate?: number;
    seed?: number;
}

/**
 * Piano-like test music without drums or low end: decaying harmonic notes on
 * every beat, some chord tones and off-beat eighths, varying velocity.
 */
export function synthPiano(opts: PianoOptions): { mono: Float32Array; sampleRate: number; noteTimes: number[]; duration: number } {
    const sr = opts.sampleRate ?? 44100;
    const beat = 60 / opts.bpm;
    const duration = opts.bars * 4 * beat + 1.5;
    const out = new Float32Array(Math.ceil(duration * sr));
    const rnd = mulberry32(opts.seed ?? 11);
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25].map((f) => f * (opts.pitch ?? 1));
    const noteTimes: number[] = [];
    const addNote = (t0: number, f: number, amp: number) => {
        const start = Math.round(t0 * sr);
        const len = Math.round(1.6 * sr);
        const w = (2 * Math.PI * f) / sr;
        for (let i = 0; i < len && start + i < out.length; i++) {
            const t = i / sr;
            const env = (t < 0.004 ? t / 0.004 : 1) * Math.exp(-t / 0.45);
            const s = Math.sin(w * i) + 0.5 * Math.sin(2 * w * i) * Math.exp(-t / 0.25) + 0.25 * Math.sin(3 * w * i) * Math.exp(-t / 0.15);
            out[start + i] += amp * env * s * 0.3;
        }
    };
    for (let b = 0; b < opts.bars * 4; b++) {
        const t = 0.25 + b * beat;
        const accent = b % 4 === 0 ? 1 : 0.7;
        const f = scale[Math.floor(rnd() * scale.length)];
        addNote(t, f, accent * (0.75 + 0.25 * rnd()));
        if (rnd() < 0.3) addNote(t, f * 1.5, 0.5 * accent);
        noteTimes.push(t);
        if (rnd() < 0.25) {
            addNote(t + beat / 2, scale[Math.floor(rnd() * scale.length)], 0.55);
            noteTimes.push(t + beat / 2);
        }
    }
    let peak = 1e-6;
    for (let i = 0; i < out.length; i++) peak = Math.max(peak, Math.abs(out[i]));
    for (let i = 0; i < out.length; i++) out[i] *= 0.8 / peak;
    return { mono: out, sampleRate: sr, noteTimes, duration };
}

/**
 * Boom-bap / lo-fi drums: kicks on 1 and the "a" of 3 (plus one on the "and"
 * of 2 every other bar), snares on 2 and 4, swung eighth-note hats.
 */
export function synthBoomBap(opts: { bpm: number; bars: number; sampleRate?: number; seed?: number }): { mono: Float32Array; sampleRate: number; duration: number } {
    const sr = opts.sampleRate ?? 44100;
    const beat = 60 / opts.bpm;
    const six = beat / 4;
    const duration = opts.bars * 4 * beat + 1;
    const out = new Float32Array(Math.ceil(duration * sr));
    const rnd = mulberry32(opts.seed ?? 5);
    const hit = (t0: number, len: number, f: (t: number) => number) => {
        const s0 = Math.round(t0 * sr);
        for (let i = 0; i < len * sr && s0 + i < out.length; i++) out[s0 + i] += f(i / sr);
    };
    const swing = (s: number) => s * six + (s % 4 === 2 ? 0.07 * beat : 0);
    for (let b = 0; b < opts.bars; b++) {
        const t0 = 0.2 + b * 4 * beat;
        for (const s of b % 2 ? [0, 7, 10] : [0, 10]) {
            let ph = 0;
            hit(t0 + swing(s), 0.4, (t) => {
                ph += (2 * Math.PI * (47 + 85 * Math.exp(-t / 0.035))) / sr;
                return Math.tanh(1.7 * Math.sin(ph) * Math.exp(-t / 0.25)) * 0.8;
            });
        }
        for (const s of [4, 12]) hit(t0 + swing(s) + 0.012, 0.3, (t) => (Math.sin(2 * Math.PI * 180 * t) * 0.4 + (rnd() * 2 - 1) * 0.5) * Math.exp(-t / 0.08));
        for (let s = 0; s < 16; s += 2) hit(t0 + swing(s), 0.06, (t) => (rnd() * 2 - 1) * 0.15 * Math.exp(-t / 0.015));
    }
    return { mono: out, sampleRate: sr, duration };
}
