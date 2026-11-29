// The user's own looks: the visual settings of a project saved in this browser
// (localStorage) with a small rendered thumbnail. They show up as "My looks"
// at the top of the preset gallery and apply like presets: the track, text,
// images, sync and export settings stay as they are.

import type { DeepPartial, Preset } from './presets';
import type { Project } from './types';

export interface SavedLook {
    id: string;
    name: string;
    created: number;
    /** JPEG data URL, or null when no track was loaded to render one */
    thumb: string | null;
    look: DeepPartial<Project>;
}

const KEY = 'canvasbeats.looks.v1';
const listeners = new Set<() => void>();
let cache: SavedLook[] | null = null;

function isLook(x: unknown): x is SavedLook {
    const l = x as SavedLook;
    return !!l && typeof l.id === 'string' && typeof l.name === 'string' && !!l.look && typeof l.look === 'object';
}

/** Saved looks, newest first (the same array until something changes). */
export function listLooks(): SavedLook[] {
    if (!cache) {
        try {
            const raw = localStorage.getItem(KEY);
            const parsed: unknown = raw ? JSON.parse(raw) : [];
            cache = Array.isArray(parsed) ? parsed.filter(isLook) : [];
        } catch {
            cache = [];
        }
    }
    return cache;
}

export function subscribeLooks(fn: () => void): () => void {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

/** Replaces the list; returns false when the browser would not store it (it is still kept for this visit). */
function persist(list: SavedLook[]): boolean {
    cache = list;
    listeners.forEach((l) => l());
    try {
        localStorage.setItem(KEY, JSON.stringify(list));
        return true;
    } catch {
        return false;
    }
}

/** The visual part of a project (no track text, images, lyrics, sync or export settings). */
export function lookOf(p: Project): DeepPartial<Project> {
    const c = JSON.parse(JSON.stringify(p)) as Project;
    return {
        palette: c.palette,
        background: { ...c.background, imageId: null },
        overlays: c.overlays,
        spectrum: c.spectrum,
        center: { ...c.center, imageId: null },
        particles: c.particles,
        text: c.text,
        lyrics: { y: c.lyrics.y, size: c.lyrics.size, color: c.lyrics.color, glow: c.lyrics.glow, uppercase: c.lyrics.uppercase },
        fx: c.fx,
        progress: c.progress,
    };
}

export function addLook(p: Project, thumb: string | null): { look: SavedLook; stored: boolean } {
    const list = listLooks();
    let n = list.length + 1;
    while (list.some((l) => l.name === `My look ${n}`)) n++;
    const look: SavedLook = { id: `look-${Date.now().toString(36)}`, name: `My look ${n}`, created: Date.now(), thumb, look: lookOf(p) };
    let stored = persist([look, ...list]);
    if (!stored && thumb) {
        // storage full: keep the look without its picture
        look.thumb = null;
        stored = persist([look, ...list]);
    }
    return { look, stored };
}

export function removeLook(id: string): void {
    persist(listLooks().filter((l) => l.id !== id));
}

/** A saved look as a gallery preset (for the card, hover preview and applying it). */
export function lookPreset(l: SavedLook): Preset {
    const pal = l.look.palette;
    let date = '';
    try {
        date = new Date(l.created).toLocaleDateString();
    } catch {
        /* ignore */
    }
    return {
        id: l.id,
        name: l.name,
        tags: date ? `saved · ${date}` : 'saved',
        group: 'mine',
        swatch: [pal?.a ?? '#888888', pal?.b ?? '#444444', pal?.c ?? '#ffffff'],
        patch: l.look,
    };
}
