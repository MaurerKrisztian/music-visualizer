import { describe, expect, it } from 'vitest';
import { hexToRgb } from '../engine/color';
import { paletteFromPixels } from './coverPalette';

/** RGBA pixels: `count` copies of each [r, g, b]. */
function pixels(parts: [number, number, number, number][]): Uint8Array {
    const total = parts.reduce((a, p) => a + p[3], 0);
    const out = new Uint8Array(total * 4);
    let o = 0;
    for (const [r, g, b, count] of parts) {
        for (let i = 0; i < count; i++) {
            out[o++] = r;
            out[o++] = g;
            out[o++] = b;
            out[o++] = 255;
        }
    }
    return out;
}

const hue = (hex: string) => {
    const [r, g, b] = hexToRgb(hex);
    const max = Math.max(r, g, b);
    const d = max - Math.min(r, g, b);
    if (d < 1e-6) return -1;
    let h = max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
    return h;
};

describe('cover palette', () => {
    it('puts the dominant vivid colour first and keeps hues distinct', () => {
        const pal = paletteFromPixels(pixels([
            [220, 30, 40, 500], // red, dominant
            [30, 60, 220, 250], // blue
            [240, 200, 20, 120], // yellow
            [10, 10, 12, 900], // near-black background is ignored
            [128, 128, 128, 400], // grey is ignored
        ]));
        const hues = pal.map(hue);
        expect(hues[0] < 20 || hues[0] > 340).toBe(true);
        expect(hues[1]).toBeGreaterThan(200);
        expect(hues[1]).toBeLessThan(250);
        expect(hues[2]).toBeGreaterThan(35);
        expect(hues[2]).toBeLessThan(65);
    });

    it('brightens dark artwork so it glows', () => {
        const pal = paletteFromPixels(pixels([[90, 20, 110, 300]]));
        expect(Math.max(...hexToRgb(pal[0]))).toBeGreaterThan(0.8);
        expect(new Set(pal).size).toBe(3);
    });

    it('falls back to a mono palette for black-and-white covers', () => {
        expect(paletteFromPixels(pixels([[250, 250, 250, 200], [20, 20, 20, 200]]))[0]).toBe('#ffffff');
    });
});
