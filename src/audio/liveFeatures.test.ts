import { describe, expect, it } from 'vitest';
import { DEFAULT_REACT } from './features';
import { LiveFeatures } from './liveFeatures';
import { synthPiano, synthTrack } from './synth';

/** Feeds a track to the live analyser frame by frame, like the browser's analyser nodes would. */
function runLive(mono: Float32Array, sr: number, fps = 60) {
    const lf = new LiveFeatures(sr);
    const N = lf.bufferSize;
    const buf = new Float32Array(N);
    const hits: number[] = [];
    let drops = 0;
    let finite = true;
    const frames = Math.floor((mono.length / sr) * fps);
    let prevEnd = 0;
    for (let i = 1; i <= frames; i++) {
        const t = i / fps;
        const end = Math.round(t * sr);
        const start = end - N;
        for (let j = 0; j < N; j++) {
            const k = start + j;
            buf[j] = k >= 0 && k < mono.length ? mono[k] : 0;
        }
        const f = lf.compute(buf, buf, t, 1 / fps, DEFAULT_REACT, 0.5, end - prevEnd);
        prevEnd = end;
        if (f.kickHit > 0) hits.push(t);
        if (f.dropHit > 0) drops++;
        finite &&= [f.kick, f.energy, f.bass, f.intensity, f.beatPhase, f.spectrum[10]].every(Number.isFinite);
    }
    return { hits, drops, finite, bpm: lf.tempo, onsets: lf.pulseSourceInfo.onsets };
}

/** Share of true events with a detection just after them (live detection can only be late). */
function match(hits: number[], truth: number[], maxLate = 0.075) {
    const used = new Set<number>();
    let found = 0;
    for (const t of truth) {
        const i = hits.findIndex((h, k) => !used.has(k) && h >= t - 0.01 && h <= t + maxLate);
        if (i >= 0) {
            used.add(i);
            found++;
        }
    }
    return { recall: found / truth.length, precision: hits.length ? used.size / hits.length : 0 };
}

describe('live features', () => {
    it.each([60, 15])('catches hardstyle kicks as they happen at %s fps, locks the tempo and sees the drop', (fps) => {
        const s = synthTrack({
            bpm: 150,
            parts: [
                { bars: 8, kicks: true, hats: true },
                { bars: 8, kicks: false, pads: true },
                { bars: 8, kicks: true, hats: true, reverseBass: true },
            ],
        });
        const r = runLive(s.mono, s.sampleRate, fps);
        // a hit shows on the first frame after the kick
        const m = match(r.hits, s.kickTimes, 1 / fps + 0.03);
        expect(r.finite).toBe(true);
        expect(r.onsets).toBe(false);
        expect(m.recall).toBeGreaterThan(0.9);
        expect(m.precision).toBeGreaterThan(0.9);
        expect(Math.abs(r.bpm - 150)).toBeLessThan(1);
        expect(r.drops).toBeGreaterThanOrEqual(1);
    });

    it('follows note onsets when there is no kick drum (piano)', () => {
        const s = synthPiano({ bpm: 100, bars: 12, pitch: 2 });
        const r = runLive(s.mono, s.sampleRate);
        const m = match(r.hits, s.noteTimes);
        expect(r.finite).toBe(true);
        expect(r.onsets).toBe(true);
        expect(m.recall).toBeGreaterThan(0.85);
        expect(m.precision).toBeGreaterThan(0.85);
        expect(Math.abs(r.bpm - 100)).toBeLessThan(1);
        expect(r.drops).toBe(0);
    });

    it('stays still on silence', () => {
        const r = runLive(new Float32Array(44100 * 3), 44100);
        expect(r.finite).toBe(true);
        expect(r.hits.length).toBe(0);
    });
});
