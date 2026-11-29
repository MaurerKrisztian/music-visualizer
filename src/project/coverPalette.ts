// Picks three vivid colours from a picture (usually the cover art) for the
// palette: the most dominant colourful hue first, then distinct hues. Colours
// are pushed bright enough to glow on the dark scenes.

import { rgbToHex, type RGB } from '../engine/color';

function rgbToHsv(r: number, g: number, b: number): [number, number, number] {
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    if (d > 1e-6) {
        if (max === r) h = ((g - b) / d + 6) % 6;
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
    }
    return [h, max > 0 ? d / max : 0, max];
}

function hsvToRgb(h: number, s: number, v: number): RGB {
    const i = Math.floor(h * 6);
    const f = h * 6 - i;
    const p = v * (1 - s);
    const q = v * (1 - f * s);
    const t = v * (1 - (1 - f) * s);
    switch (((i % 6) + 6) % 6) {
        case 0:
            return [v, t, p];
        case 1:
            return [q, v, p];
        case 2:
            return [p, v, t];
        case 3:
            return [p, q, v];
        case 4:
            return [t, p, v];
        default:
            return [v, p, q];
    }
}

const BUCKETS = 24;

function hueGap(a: number, b: number): number {
    const d = Math.abs(a - b) % BUCKETS;
    return Math.min(d, BUCKETS - d);
}

/** Primary, secondary and accent colours from RGBA pixel data. */
export function paletteFromPixels(data: ArrayLike<number>): [string, string, string] {
    const wSum = new Float64Array(BUCKETS);
    const rSum = new Float64Array(BUCKETS);
    const gSum = new Float64Array(BUCKETS);
    const bSum = new Float64Array(BUCKETS);
    for (let i = 0; i + 3 < data.length; i += 4) {
        if (data[i + 3] < 128) continue;
        const r = data[i] / 255;
        const g = data[i + 1] / 255;
        const b = data[i + 2] / 255;
        const [h, s, v] = rgbToHsv(r, g, b);
        // skip near-black and greyish pixels; vivid, bright pixels count most
        if (v < 0.12 || s < 0.2) continue;
        const w = Math.pow(s, 1.5) * (0.35 + v);
        const k = Math.floor(h * BUCKETS) % BUCKETS;
        wSum[k] += w;
        rSum[k] += r * w;
        gSum[k] += g * w;
        bSum[k] += b * w;
    }
    const order = Array.from({ length: BUCKETS }, (_, k) => k).sort((a, b) => wSum[b] - wSum[a]);
    const picked: number[] = [];
    for (const k of order) {
        if (wSum[k] <= 0 || wSum[k] < wSum[order[0]] * 0.03) break;
        if (picked.every((p) => hueGap(p, k) >= 3)) picked.push(k);
        if (picked.length === 3) break;
    }
    if (picked.length === 0) return ['#ffffff', '#9e9e9e', '#e3e3e3'];
    const cols: RGB[] = picked.map((k) => {
        const [h, s, v] = rgbToHsv(rSum[k] / wSum[k], gSum[k] / wSum[k], bSum[k] / wSum[k]);
        return hsvToRgb(h, Math.min(1, 0.2 + s * 0.9), Math.max(0.85, v));
    });
    // single-colour artwork: neighbours of the main hue
    const [h0, s0] = rgbToHsv(...cols[0]);
    if (cols.length < 2) cols.push(hsvToRgb((h0 + 0.94) % 1, Math.min(1, s0 * 1.05), 0.7));
    if (cols.length < 3) cols.push(hsvToRgb((h0 + 0.07) % 1, s0 * 0.35, 1));
    return [rgbToHex(cols[0]), rgbToHex(cols[1]), rgbToHex(cols[2])];
}

/** Palette from an image (ImageBitmap, image element or canvas), or null without a 2D canvas. */
export function paletteFromImage(img: CanvasImageSource): [string, string, string] | null {
    const S = 56;
    const c = document.createElement('canvas');
    c.width = S;
    c.height = S;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (!g) return null;
    g.drawImage(img, 0, 0, S, S);
    return paletteFromPixels(g.getImageData(0, 0, S, S).data);
}
