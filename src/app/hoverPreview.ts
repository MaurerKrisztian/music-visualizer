// Live preview of a preset inside its gallery card while the pointer rests on
// it (or a finger holds it on a touch screen), so people can see a look move
// before they pick it. One small engine and canvas are created on first use and
// moved into whichever card is being previewed.
//
// While the track plays, the card follows the playhead, so it pulses with what
// you hear. While paused, it loops a few seconds around the first drop.

import { FeatureExtractor } from '../audio/features';
import type { Envelopes, Interpretation } from '../audio/analysis';
import { Engine } from '../engine/engine';
import { ensureFont, fontsVersion, fontWeight } from '../project/fonts';
import { applyPreset, type Preset } from '../project/presets';
import { projectStore } from '../project/store';
import type { Project } from '../project/types';
import { engineImages } from './preview';
import { appStore, getChannels, player, reactOptions } from './session';

/** Seconds shown in the paused loop. */
const LOOP_LEN = 4;
/** Seconds simulated before the first frame (particles, trails, spectrum history). */
const PRE_ROLL = 0.8;
const MAX_W = 640;

let canvas: HTMLCanvasElement | null = null;
let engine: Engine | null = null;
let extractor: FeatureExtractor | null = null;
let extractorFor: { channels: Float32Array[]; env: Envelopes; interp: Interpretation } | null = null;
let host: HTMLElement | null = null;
let project: Project | null = null;
let raf = 0;
let lastNow = 0;
let frame = 0;
let t = 0;
let loopStart = 0;
let loopEnd = LOOP_LEN;
let following = false;
/** A preview asked for while the track is still loading starts once its analysis is ready. */
let pending: { el: HTMLElement; preset: Preset } | null = null;
let unsubPending: (() => void) | null = null;

function clearPending(): void {
    pending = null;
    unsubPending?.();
    unsubPending = null;
}

function ensureEngine(): boolean {
    if (engine && !engine.isLost) return true;
    try {
        engine?.dispose();
        canvas = document.createElement('canvas');
        canvas.className = 'preset-live';
        engine = new Engine(canvas, { fontWeight, fontsVersion });
        return true;
    } catch (e) {
        console.warn('preset preview unavailable', e);
        engine = null;
        canvas = null;
        return false;
    }
}

function ensureExtractor(): FeatureExtractor | null {
    const st = appStore.get();
    const channels = getChannels();
    if (!st.env || !st.interp || !st.track || channels.length === 0) return null;
    if (!extractor || !extractorFor || extractorFor.channels !== channels) {
        extractor = new FeatureExtractor({ channels, sampleRate: st.env.sampleRate, duration: st.track.duration });
        extractorFor = null;
    }
    if (!extractorFor || extractorFor.env !== st.env || extractorFor.interp !== st.interp) {
        extractor.setAnalysis(st.env, st.interp);
        extractorFor = { channels, env: st.env, interp: st.interp };
    }
    return extractor;
}

/** A few seconds leading into the first drop (or from the middle when there is none). */
function loopWindow(): [number, number] {
    const st = appStore.get();
    const dur = st.track?.duration ?? 0;
    const anchor = st.interp && st.interp.drops.length ? st.interp.drops[0] - 1 : dur * 0.4;
    const a = Math.max(0, Math.min(dur - LOOP_LEN, anchor));
    return [a, Math.max(a + 0.5, Math.min(dur, a + LOOP_LEN))];
}

function sizeToHost(): void {
    if (!host || !engine) return;
    const r = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.min(MAX_W, Math.max(64, Math.round(r.width * dpr)));
    const h = Math.max(36, Math.round((w * r.height) / Math.max(1, r.width)));
    if (engine.width !== w || engine.height !== h) engine.setSize(w, h);
}

function renderAt(time: number, dt: number): void {
    if (!engine || !extractor || !project) return;
    const f = extractor.compute(time, dt, reactOptions(project));
    // a huge range turns off the fades and the intro title card, like the paused main preview
    engine.render(project, f, { time, dt, rangeStart: -1e6, rangeEnd: 1e6, frame: frame++ }, engineImages(project));
}

function playheadTime(): number {
    return Math.max(0, player.visualTime + projectStore.get().sync.previewOffsetMs / 1000);
}

const loop = (now: number): void => {
    raf = requestAnimationFrame(loop);
    if (!engine || !host || !project) return;
    // never take GPU time from an export, and give up if the context was lost
    if (engine.isLost || appStore.get().exporting) {
        stopPresetPreview();
        return;
    }
    const dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;
    sizeToHost();
    if (player.playing) {
        // follow the track so the card moves with what you hear
        following = true;
        t = playheadTime();
    } else {
        if (following) {
            following = false;
            t = loopStart;
        }
        t += dt;
        if (t >= loopEnd) t = loopStart;
    }
    renderAt(t, dt);
};

/** Creates the preview engine ahead of the first hover (compiling shaders takes a moment). */
export function warmPresetPreview(): void {
    if (!appStore.get().exporting) ensureEngine();
}

/** Starts the live preview of a preset inside `el` (the card's picture area). */
export function startPresetPreview(el: HTMLElement, preset: Preset): void {
    stopPresetPreview();
    if (appStore.get().exporting) return;
    const ex = ensureExtractor();
    if (!ex) {
        pending = { el, preset };
        unsubPending = appStore.subscribe(() => {
            const st = appStore.get();
            if (!pending || st.stage !== 'ready' || !st.env || !st.interp) return;
            const p = pending;
            unsubPending?.();
            unsubPending = null;
            // still wanted (the pointer did not leave meanwhile) and still on screen
            setTimeout(() => {
                if (pending === p && p.el.isConnected) startPresetPreview(p.el, p.preset);
            }, 0);
        });
        return;
    }
    if (!ensureEngine() || !canvas || !engine) return;
    host = el;
    const p = applyPreset(projectStore.get(), preset);
    p.fx.fadeIn = 0;
    p.fx.fadeOut = 0;
    project = p;
    void ensureFont(p.text.font);
    el.appendChild(canvas);
    sizeToHost();
    [loopStart, loopEnd] = loopWindow();
    following = player.playing;
    const from = following ? playheadTime() : loopStart;
    engine.reset();
    ex.reset();
    const step = 1 / 30;
    for (let x = Math.max(0, from - PRE_ROLL); x < from - 1e-6; x += step) renderAt(x, step);
    t = from;
    renderAt(t, step);
    const c = canvas;
    requestAnimationFrame(() => c.classList.add('on'));
    lastNow = performance.now();
    raf = requestAnimationFrame(loop);
}

/** Stops the live preview (only if it is showing in `el`, when given). */
export function stopPresetPreview(el?: HTMLElement): void {
    if (el && el !== host && el !== pending?.el) return;
    clearPending();
    cancelAnimationFrame(raf);
    raf = 0;
    if (canvas) {
        canvas.classList.remove('on');
        canvas.remove();
    }
    host = null;
    project = null;
}
