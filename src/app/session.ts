// App-level state that is not part of the saved project: the loaded track,
// analysis results, playback and export status. Plus load/restore logic.

import { applyDropEdits, DEFAULT_SYNC, interpret, type Envelopes, type Interpretation, type SyncOptions } from '../audio/analysis';
import { analyzeInWorker, decodeAudioFile } from '../audio/decode';
import { DEFAULT_REACT, FeatureExtractor, type Features, type ReactOptions } from '../audio/features';
import { LiveFeatures } from '../audio/liveFeatures';
import { LiveInput, NoAudioSharedError, type LiveSource } from '../audio/liveInput';
import { Player } from '../audio/player';
import { assets } from '../project/assets';
import { createDefaultProject, normalizeProject } from '../project/defaults';
import { applyPreset, PRESETS } from '../project/presets';
import { parseLyrics } from '../project/lyrics';
import { idbGet, idbPut } from '../project/idb';
import { projectStore, setProject, Store } from '../project/store';
import type { Project } from '../project/types';
import demoUrl from '../assets/demo.mp3';
import ccAmbientUrl from '../assets/cc-ambient.mp3';
import ccFunkUrl from '../assets/cc-funk.mp3';
import ccHouseUrl from '../assets/cc-house.mp3';
import ccLofiUrl from '../assets/cc-lofi.mp3';
import ccHiphopUrl from '../assets/cc-hiphop.mp3';
import ccJazzUrl from '../assets/cc-jazz.mp3';
import ccMetalUrl from '../assets/cc-metal.mp3';
import ccPianoUrl from '../assets/cc-piano.mp3';
import ccRockUrl from '../assets/cc-rock.mp3';
import ccSynthwaveUrl from '../assets/cc-synthwave.mp3';

export interface TrackInfo {
    name: string;
    duration: number;
    sampleRate: number;
    channels: number;
    isDemo: boolean;
}

export interface AppState {
    track: TrackInfo | null;
    stage: 'idle' | 'decoding' | 'analyzing' | 'ready' | 'error';
    progress: number;
    message: string;
    env: Envelopes | null;
    interp: Interpretation | null;
    playing: boolean;
    exporting: boolean;
    tab: string;
    toast: { text: string; kind: 'info' | 'error'; id: number } | null;
    /** Live mode: the visuals react to the computer's sound or the microphone instead of the track. */
    live: { source: LiveSource } | null;
}

export const appStore = new Store<AppState>({
    track: null,
    stage: 'idle',
    progress: 0,
    message: '',
    env: null,
    interp: null,
    playing: false,
    exporting: false,
    tab: 'look',
    toast: null,
    live: null,
}, false, false);

export const player = new Player();
let buffer: AudioBuffer | null = null;
let extractor: FeatureExtractor | null = null;
let channels: Float32Array[] = [];
let loadToken = 0;

player.onEnded = () => appStore.update((s) => void (s.playing = false), false);

export function getAudioBuffer(): AudioBuffer | null {
    return buffer;
}

export function getChannels(): Float32Array[] {
    return channels;
}

export function getExtractor(): FeatureExtractor | null {
    return extractor;
}

export function toast(text: string, kind: 'info' | 'error' = 'info'): void {
    appStore.update((s) => void (s.toast = { text, kind, id: Date.now() }), false);
}

/** Full interpretation for a project: detection plus the user's manual drop edits. */
export function interpretFor(env: Envelopes, p: Project): Interpretation {
    return applyDropEdits(interpret(env, syncOptions(p)), p.sync.addedDrops ?? [], p.sync.removedDrops ?? []);
}

function syncKey(p: Project): string {
    return JSON.stringify([syncOptions(p), p.sync.addedDrops, p.sync.removedDrops]);
}

export function syncOptions(p: Project): SyncOptions {
    return {
        ...DEFAULT_SYNC,
        sensitivity: p.sync.sensitivity,
        bpmOverride: p.sync.bpmOverride,
        beatOffsetMs: p.sync.beatOffsetMs,
    };
}

export function reactOptions(p: Project): ReactOptions {
    return {
        ...DEFAULT_REACT,
        kickDecay: p.sync.kickDecay,
        spectrumRelease: p.spectrum.release,
        spectrum: {
            bars: Math.max(8, Math.min(256, Math.round(p.spectrum.bars))),
            minHz: p.spectrum.minHz,
            maxHz: p.spectrum.maxHz,
            gainDb: p.spectrum.gainDb,
            rangeDb: Math.max(10, p.spectrum.rangeDb),
            tiltDb: p.spectrum.tiltDb,
        },
    };
}

/** Splits "Artist - Title.mp3" into its parts. */
export function parseTrackName(fileName: string): { artist: string; title: string } | null {
    const base = fileName
        .replace(/\.[a-z0-9]{2,5}$/i, '')
        .replace(/_/g, ' ')
        .replace(/^\s*\d{1,3}\s*[.)\-–]\s*/, '')
        .trim();
    const m = /^(.+?)\s+[-–—]\s+(.+)$/.exec(base);
    if (m) return { artist: m[1].trim(), title: m[2].trim() };
    return base ? { artist: '', title: base } : null;
}

export async function loadAudio(blob: Blob, name: string, opts: { isDemo?: boolean; persist?: boolean; autoMeta?: boolean } = {}): Promise<void> {
    const token = ++loadToken;
    stopLive(false);
    if (blob.size > 250 * 1024 * 1024) toast('Very large file: long DJ mixes can run out of browser memory. Tracks under ~20 minutes work best.');
    player.pause();
    appStore.update((s) => {
        s.stage = 'decoding';
        s.progress = 0;
        s.message = `Decoding ${name}…`;
        s.playing = false;
    }, false);
    try {
        const buf = await decodeAudioFile(blob);
        if (token !== loadToken) return;
        appStore.update((s) => {
            s.stage = 'analyzing';
            s.message = 'Analysing kicks, tempo and drops…';
        }, false);
        const env = await analyzeInWorker(buf, (p) => {
            if (token === loadToken) appStore.update((s) => void (s.progress = p), false);
        });
        if (token !== loadToken) return;
        buffer = buf;
        channels = Array.from({ length: buf.numberOfChannels }, (_, i) => buf.getChannelData(i));
        extractor = new FeatureExtractor({ channels, sampleRate: buf.sampleRate, duration: buf.duration });
        const interp = interpretFor(env, projectStore.get());
        extractor.setAnalysis(env, interp);
        player.load(buf);
        lastSyncKey = syncKey(projectStore.get());
        appStore.update((s) => {
            s.track = { name, duration: buf.duration, sampleRate: buf.sampleRate, channels: buf.numberOfChannels, isDemo: !!opts.isDemo };
            s.stage = 'ready';
            s.progress = 1;
            s.message = '';
            s.env = env;
            s.interp = interp;
        }, false);
        if (opts.autoMeta) {
            const parsed = parseTrackName(name);
            if (parsed) {
                projectStore.update((p) => {
                    if (parsed.artist) p.meta.artist = parsed.artist;
                    p.meta.title = parsed.title;
                    p.export.rangeStart = null;
                    p.export.rangeEnd = null;
                    p.sync.addedDrops = [];
                    p.sync.removedDrops = [];
                    p.lyrics.cues = [];
                });
            }
        }
        if (opts.persist && blob.size < 80 * 1024 * 1024) {
            void idbPut('kv', 'lastAudio', { blob, name }).catch(() => undefined);
        }
    } catch (err) {
        console.error(err);
        if (token !== loadToken) return;
        appStore.update((s) => {
            s.stage = 'error';
            s.message = `Could not load "${name}": ${err instanceof Error ? err.message : String(err)}`;
        }, false);
        toast(`Could not decode ${name}. Try MP3, WAV, FLAC, OGG or M4A.`, 'error');
    }
}

export interface SampleTrack {
    id: string;
    name: string;
    label: string;
    url: string;
    tip?: string;
    /** Set for tracks by other artists: shown in the app and put into the artist/title text. */
    credit?: { artist: string; title: string; source: string; sourceUrl: string; license: string; licenseUrl: string };
}

const MACLEOD = (title: string, page: string) => ({
    artist: 'Kevin MacLeod',
    title,
    source: 'incompetech.com',
    sourceUrl: `https://incompetech.com/music/royalty-free/index.html?isrc=${page}`,
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
});

/**
 * Sample tracks for trying the app: 70 s excerpts of Creative Commons tracks
 * (scripts/fetch-cc-samples.py), each with its credit. The hardstyle demo is still
 * the original one made by scripts/make-demo.py.
 */
export const SAMPLES: SampleTrack[] = [
    { id: 'hardstyle', name: 'Canvasbeats demo (150 BPM)', label: 'Hardstyle · 150 BPM', url: demoUrl },
    { id: 'lofi', name: 'Kevin MacLeod - Study And Relax', label: 'Lo-fi', url: ccLofiUrl, tip: 'It goes well with the Lo-fi Room look.', credit: MACLEOD('Study And Relax', 'USUAN1900030') },
    { id: 'house', name: 'Kevin MacLeod - Brain Dance', label: 'House', url: ccHouseUrl, tip: 'Try the Deep House Lounge look.', credit: MACLEOD('Brain Dance', 'USUAN2300006') },
    { id: 'rock', name: 'Kevin MacLeod - Exhilarate', label: 'Rock', url: ccRockUrl, tip: 'Try the Rock Stage look.', credit: MACLEOD('Exhilarate', 'USUAN1300028') },
    { id: 'metal', name: 'Kevin MacLeod - Metalmania', label: 'Metal', url: ccMetalUrl, tip: 'Try the Metal Storm look.', credit: MACLEOD('Metalmania', 'USUAN1700023') },
    { id: 'funk', name: 'Kevin MacLeod - Funky Chunk', label: 'Funk', url: ccFunkUrl, tip: 'Try the Pop Party look.', credit: MACLEOD('Funky Chunk', 'USUAN1500054') },
    { id: 'synthwave', name: 'Kevin MacLeod - Newer Wave', label: 'Synthwave', url: ccSynthwaveUrl, tip: 'Try the Synthwave look.', credit: MACLEOD('Newer Wave', 'USUAN2000024') },
    { id: 'hiphop', name: 'Kevin MacLeod - Vicious', label: 'Hip-hop', url: ccHiphopUrl, tip: 'Try the Night City look.', credit: MACLEOD('Vicious', 'USUAN1600026') },
    { id: 'jazz', name: 'Kevin MacLeod - Deuces', label: 'Jazz', url: ccJazzUrl, tip: 'Try the Jazz Lounge look.', credit: MACLEOD('Deuces', 'USUAN1700075') },
    { id: 'piano', name: 'Kevin MacLeod - Facile', label: 'Piano', url: ccPianoUrl, tip: 'There is no kick drum, so the visuals follow the notes. Try the Classical Gold look.', credit: MACLEOD('Facile', 'USUAN1100858') },
    { id: 'ambient', name: 'Kevin MacLeod - Orion 300XB', label: 'Ambient', url: ccAmbientUrl, tip: 'Try the Liquid Nebula look.', credit: MACLEOD('Orion 300XB', 'USUAN1100697') },
];

/** Credit text to paste into a video description. */
export function creditLine(c: NonNullable<SampleTrack['credit']>): string {
    // the attribution wording incompetech.com asks for
    return `"${c.title}" ${c.artist} (${c.source})\nLicensed under Creative Commons: By Attribution 4.0 License\n${c.licenseUrl}`;
}

export async function loadSample(id: string): Promise<void> {
    const s = SAMPLES.find((x) => x.id === id) ?? SAMPLES[0];
    const res = await fetch(s.url);
    const blob = await res.blob();
    // credited tracks fill in the artist and title, so a video made from them shows the credit
    await loadAudio(blob, s.name, { isDemo: true, autoMeta: !!s.credit });
    if (s.tip && appStore.get().track?.name === s.name) toast(`Loaded “${s.credit ? s.credit.title : s.name}”. ${s.tip}`);
}

export async function loadDemo(): Promise<void> {
    await loadSample('hardstyle');
}

// Re-run the (cheap) interpretation when sync settings change.
let lastSyncKey = '';
projectStore.subscribe(() => {
    const st = appStore.get();
    if (!st.env) return;
    const key = syncKey(projectStore.get());
    if (key === lastSyncKey) return;
    lastSyncKey = key;
    const interp = interpretFor(st.env, projectStore.get());
    extractor?.setAnalysis(st.env, interp);
    appStore.update((s) => void (s.interp = interp), false);
});

export async function togglePlay(): Promise<void> {
    // playing the track ends live mode
    if (appStore.get().live) stopLive(false);
    if (!player.hasAudio) return;
    if (player.playing) {
        player.pause();
        appStore.update((s) => void (s.playing = false), false);
    } else {
        await player.play();
        appStore.update((s) => void (s.playing = true), false);
    }
}

export function seek(t: number): void {
    player.seek(t);
    extractor?.reset();
}

// ---------------------------------------------------------------------------
// Autosave / restore
// ---------------------------------------------------------------------------

const LS_KEY = 'canvasbeats.project.v2';
let saveTimer: number | undefined;
let autosaveOn = false;
let restoreStarted = false;

export function startAutosave(): void {
    if (autosaveOn) return;
    autosaveOn = true;
    projectStore.subscribe(() => {
        window.clearTimeout(saveTimer);
        saveTimer = window.setTimeout(() => {
            try {
                localStorage.setItem(LS_KEY, JSON.stringify(projectStore.get()));
            } catch {
                /* quota or private mode */
            }
        }, 400);
    });
}

export async function restoreSession(): Promise<void> {
    if (restoreStarted) return;
    restoreStarted = true;
    let restored: Project | null = null;
    try {
        const raw = localStorage.getItem(LS_KEY);
        if (raw) restored = normalizeProject(JSON.parse(raw));
    } catch {
        restored = null;
    }
    if (restored) {
        await assets.restore([restored.background.imageId, restored.center.imageId, restored.watermark.imageId, restored.text.font.startsWith('Custom ') ? restored.text.font.slice(7) : null]);
        projectStore.set(restored, false);
    } else {
        // first visit: start from the showcase preset
        projectStore.set(applyPreset(createDefaultProject(), PRESETS[0]), false);
    }
    const last = await idbGet<{ blob: Blob; name: string }>('kv', 'lastAudio').catch(() => undefined);
    if (last?.blob) await loadAudio(last.blob, last.name, { persist: false });
    else await loadDemo();
}

export async function loadLyricsFile(f: File): Promise<void> {
    const cues = parseLyrics(f.name, await f.text());
    if (!cues.length) {
        toast(`No timed lines found in ${f.name}.`, 'error');
        return;
    }
    setProject('lyrics.cues', cues);
    toast(`Loaded ${cues.length} lyric lines.`);
}

/** Adds a drop at the nearest bar start, or removes the drop near t. */
export function toggleDropAt(t: number): void {
    const st = appStore.get();
    if (!st.interp) return;
    const it = st.interp;
    const bar = (60 / it.bpm) * 4;
    const existing = Array.from(it.drops).find((d) => Math.abs(d - t) < bar * 0.5);
    projectStore.update((p) => {
        const added = p.sync.addedDrops ?? [];
        const removed = p.sync.removedDrops ?? [];
        if (existing !== undefined) {
            const manualIdx = added.findIndex((a) => Math.abs(a - existing) < bar * 0.5);
            if (manualIdx >= 0) added.splice(manualIdx, 1);
            else removed.push(existing);
        } else {
            let snapped = t;
            let best = Infinity;
            for (let b = it.downbeat; b < it.beats.length; b += 4) {
                const d = Math.abs(it.beats[b] - t);
                if (d < best) {
                    best = d;
                    snapped = it.beats[b];
                }
            }
            const wasRemoved = removed.findIndex((r) => Math.abs(r - snapped) < bar * 0.5);
            if (wasRemoved >= 0) removed.splice(wasRemoved, 1);
            else added.push(snapped);
        }
        p.sync.addedDrops = added;
        p.sync.removedDrops = removed;
    });
}

// ---------------------------------------------------------------------------
// Live mode: react to the computer's sound (screen / tab sharing) or the microphone
// ---------------------------------------------------------------------------

let liveInput: LiveInput | null = null;
let liveFeatures: LiveFeatures | null = null;
/** audio clock (AudioContext.currentTime) when live mode started, and at the last frame */
let liveStart = 0;
let liveLast = 0;

/** Starts live mode. Call it straight from a click: the browser asks for the source. */
export async function startLive(kind: LiveSource): Promise<void> {
    stopLive(false);
    if (player.playing) {
        player.pause();
        appStore.update((s) => void (s.playing = false), false);
    }
    // ~1/3 s of audio per read, so even slow frames do not drop any sound between them
    const input = new LiveInput((sr) => (sr > 60000 ? 32768 : 16384));
    liveInput = input;
    try {
        await input.open(kind);
    } catch (e) {
        input.close();
        if (liveInput === input) liveInput = null;
        const name = (e as { name?: string } | null)?.name;
        if (e instanceof NoAudioSharedError) {
            toast('No sound was shared. Choose "Entire screen" and tick "Share system audio", or a tab with "Share tab audio" on.', 'error');
        } else if (name === 'NotAllowedError' || name === 'AbortError') {
            toast(kind === 'mic' ? 'Microphone access was not allowed.' : 'Sharing was cancelled.', kind === 'mic' ? 'error' : 'info');
        } else if (name === 'NotFoundError') {
            toast('No microphone was found.', 'error');
        } else if (name === 'NotSupportedError' || name === 'TypeError') {
            toast(kind === 'mic' ? 'This browser cannot use the microphone here.' : 'This browser cannot share its sound. Try Chrome or Edge on a computer, or the microphone.', 'error');
        } else {
            toast(`Live mode could not start: ${e instanceof Error ? e.message : String(e)}`, 'error');
        }
        return;
    }
    if (liveInput !== input) {
        input.close();
        return;
    }
    liveFeatures = new LiveFeatures(input.sampleRate);
    liveStart = input.ctx.currentTime;
    liveLast = liveStart;
    input.onEnded = () => stopLive();
    appStore.update((s) => void (s.live = { source: kind }), false);
    toast(kind === 'mic' ? 'Live: reacting to the microphone.' : 'Live: reacting to the shared sound.');
}

export function stopLive(notify = true): void {
    const was = !!liveInput;
    liveInput?.close();
    liveInput = null;
    liveFeatures = null;
    if (appStore.get().live) appStore.update((s) => void (s.live = null), false);
    if (was && notify) toast('Live mode stopped.');
}

/** This frame's features from the live input, or null when live mode is off. */
export function liveFrame(dt: number, p: Project): Features | null {
    if (!liveInput || !liveFeatures || !appStore.get().live) return null;
    liveInput.read();
    // every sample that arrived since the last frame is analysed, however slow the frames are
    const now = liveInput.ctx.currentTime;
    const fresh = Math.round((now - liveLast) * liveInput.sampleRate);
    liveLast = now;
    return liveFeatures.compute(liveInput.left, liveInput.right, now - liveStart, dt, reactOptions(p), p.sync.sensitivity, fresh);
}

/** Live tempo (0 while it is still locking on) and whether the pulses follow note onsets. */
export function liveStatus(): { bpm: number; onsets: boolean } | null {
    return liveFeatures ? { bpm: liveFeatures.tempo, onsets: liveFeatures.pulseSourceInfo.onsets } : null;
}
