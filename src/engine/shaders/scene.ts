import type { BackgroundMode } from '../../project/types';
import { HEADER } from './common';

const BG_UNIFORMS = `
uniform float uBgSpeed;
uniform float uBgScale;
uniform float uBgDetail;
uniform float uBgTwist;
uniform float uBgBright;
uniform float uBgReact;
uniform sampler2D uImage;
uniform vec2 uImageSize;
uniform float uHasImage;
uniform float uImgBlur;
uniform float uImgDim;
uniform float uImgZoom;
uniform float uImgRot;
uniform float uImgKaleido;
uniform vec2 uImgShift;
`;

// Shared effect functions (used by background modes and the overlay pass).
const FX_FUNCS = `
vec3 lasers(vec2 p, float count, float spread, float amount) {
    vec2 hs = halfSize();
    vec3 col = vec3(0.0);
    float haze = 0.55 + 0.45 * fbm3(p * 2.5 + vec2(uTime * 0.07, -uTime * 0.03));
    int n = int(count);
    for (int i = 0; i < 16; i++) {
        if (i >= n) break;
        float fi = float(i);
        float side = (fi + 0.5) / count;
        vec2 o = vec2((side - 0.5) * hs.x * 1.7, -hs.y - 0.04);
        float ph = hash11(fi * 3.17 + 1.0) * TAU;
        float sweep = (side - 0.5) * spread + sin(uBar * TAU + ph) * 0.32 * spread * (0.4 + 0.6 * uIntensity);
        vec2 dir = vec2(sin(sweep), cos(sweep));
        vec2 d = p - o;
        float along = dot(d, dir);
        if (along < 0.0) continue;
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float w = 0.0016 + along * 0.0035;
        float core = exp(-perp * perp / (w * w));
        float glow = exp(-perp / (w * 7.0)) * 0.22;
        float fade = exp(-along * 0.45);
        float pattern = step(0.3, hash11(floor(uBeatN) * 1.7 + fi * 7.1));
        float gate = mix(1.0, pattern, 0.65) * (0.3 + 0.7 * max(uBeatPulse, uKick));
        vec3 c = pal(side * 0.55 + uTime * 0.03);
        col += c * (core + glow) * fade * gate * haze;
    }
    return col * amount;
}

vec3 fireRamp(float t) {
    t = clamp(t, 0.0, 1.0);
    vec3 c = mix(vec3(0.0), vec3(0.75, 0.04, 0.0), smoothstep(0.0, 0.35, t));
    c = mix(c, vec3(1.0, 0.42, 0.02), smoothstep(0.3, 0.65, t));
    c = mix(c, vec3(1.0, 0.88, 0.55), smoothstep(0.65, 1.0, t));
    return c;
}

vec3 fire(vec2 p, float height, float amount) {
    vec2 hs = halfSize();
    float y = p.y + hs.y;
    float H = height * (0.5 + 0.35 * uBass + 0.55 * uKick + 0.7 * uDrop + 0.4 * uBuild);
    float tongue = fbm3(vec2(p.x * 4.5, uTime * 0.7));
    float Hx = H * (0.45 + 1.1 * tongue);
    vec2 q = vec2(p.x * 4.0, y * 3.0 - uTime * 2.2);
    float n = fbm(q + vec2(0.0, fbm3(q * 0.7 + uTime * 0.3) * 1.5));
    float n2 = fbm(q * 2.3 + vec2(3.1, -uTime * 1.3));
    float shape = (Hx - y) / max(Hx, 1e-3) + (n - 0.5) * 1.2 + (n2 - 0.5) * 0.5;
    float flame = smoothstep(0.0, 1.0, shape);
    float jets = 0.0;
    for (int i = 0; i < 4; i++) {
        float fi = float(i);
        float xi = (fi - 1.5) / 1.5 * hs.x * 0.72;
        float act = mod(floor(uBeatN) + fi, 2.0) < 1.0 ? 1.0 : 0.45;
        float jh = uKick * act * (0.5 + 0.5 * uDrop) * (0.2 + height) * 1.6;
        float jx = (p.x - xi) / (0.035 + y * 0.12);
        float wx = exp(-jx * jx);
        float jn = fbm3(vec2((p.x - xi) * 8.0, y * 4.0 - uTime * 6.0));
        jets += wx * smoothstep(jh, 0.0, y - (jn - 0.5) * 0.18) * step(0.002, jh);
    }
    float t = clamp(flame + jets, 0.0, 1.5);
    return fireRamp(t) * t * amount * 1.3;
}

vec3 smoke(vec2 p, float amount) {
    vec2 hs = halfSize();
    vec2 q = p * 1.5 + vec2(uTime * 0.05, -uTime * 0.01);
    float n = fbm(q + vec2(fbm3(q + uTime * 0.04), 0.0));
    float low = smoothstep(0.8, -0.6, p.y / hs.y);
    float dens = smoothstep(0.38, 0.95, n) * (0.35 + 0.65 * low);
    vec3 tint = mix(uColB, uColA, n) * 0.45 + 0.12;
    return tint * dens * amount * (0.35 + 0.45 * uKick + 0.35 * uEnergy);
}
`;

const BACKGROUNDS: Record<BackgroundMode, string> = {
    image: `
vec3 sampleImage(vec2 q) {
    vec2 hs = halfSize();
    float ia = uImageSize.x / max(uImageSize.y, 1.0);
    vec2 ih = vec2(ia, 1.0) * 0.5;
    float s = max(hs.x / ih.x, hs.y / ih.y);
    vec2 iuv = q / (ih * s) * 0.5 + 0.5;
    iuv.y = 1.0 - iuv.y;
    if (uImgBlur < 0.01) return texture(uImage, iuv).rgb;
    float lod = uImgBlur * 6.5;
    vec2 texel = exp2(lod) / uImageSize;
    vec3 c = vec3(0.0);
    for (int i = -1; i <= 1; i++)
        for (int j = -1; j <= 1; j++)
            c += textureLod(uImage, iuv + vec2(float(i), float(j)) * texel * 0.7, lod).rgb;
    return c / 9.0;
}
vec3 background(vec2 uv, vec2 p) {
    if (uHasImage < 0.5) {
        float r = length(p);
        return mix(uColB * 0.35, uColA * 0.03, smoothstep(0.0, 0.9, r)) * (0.8 + 0.4 * uBass);
    }
    vec2 q = rot(uImgRot) * p / uImgZoom + uImgShift;
    if (uImgKaleido > 1.5) {
        float a = atan(q.y, q.x) + uSpin * 0.2;
        float r = length(q);
        float seg = TAU / uImgKaleido;
        a = mod(a, seg);
        a = abs(a - seg * 0.5);
        q = vec2(cos(a), sin(a)) * r;
    }
    vec3 c = sampleImage(q);
    return c * (1.0 - uImgDim) * (1.0 + uKick * 0.22 * uBgReact) * uBgBright * 1.25;
}`,

    stage: `
float sdBox(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.04, vec3(0.004, 0.004, 0.008), smoothstep(-hs.y, hs.y, p.y));
    float haze = 0.4 + 0.6 * fbm3(p * 2.2 + vec2(uTime * 0.05, -uTime * 0.02));
    float aa = px() * 1.5;

    // LED wall behind the stage
    vec2 wallC = vec2(0.0, hs.y * 0.1);
    vec2 wallH = vec2(hs.x * 0.64, hs.y * 0.44);
    vec2 wq = p - wallC;
    float dWall = sdBox(wq, wallH);
    if (dWall < 0.0) {
        float cells = mix(36.0, 96.0, uBgScale);
        vec2 g = wq / (2.0 * wallH.y) * cells;
        vec2 cell = floor(g);
        vec2 fc = fract(g) - 0.5;
        vec2 cc = (cell + 0.5) / cells * 2.0 * wallH.y;
        float rr = length(cc);
        float rings = 0.0;
        for (int k = 0; k < 4; k++) {
            float age = uKickAge[k];
            float d = rr - age * 0.55;
            rings += uKickStr[k] * exp(-d * d * 140.0) * exp(-age * 1.4);
        }
        float stripes = 0.5 + 0.5 * sin((cc.x + cc.y) * 16.0 - uMove * 2.5);
        float rays = 0.5 + 0.5 * sin(atan(cc.y, cc.x) * 8.0 + uSpin * 2.0);
        float pattern = mix(stripes, rays, uBgDetail);
        pattern = smoothstep(0.35, 0.95, pattern);
        float content = pattern * (0.12 + 0.38 * uEnergy) * (1.0 + 0.8 * uDrop) + rings * 1.2;
        vec3 lc = pal(rr * 0.7 + uTime * 0.04 + content * 0.15);
        float led = smoothstep(0.5, 0.28, length(fc));
        col += lc * content * led * 0.6 + vec3(0.012, 0.013, 0.02) * led;
    }
    col += pal(0.15) * exp(-abs(dWall) / 0.004) * 0.12 * (0.5 + uKick);

    // stage deck and floor glow
    float deckY = -hs.y * 0.42;
    col = mix(col, vec3(0.006, 0.006, 0.01), smoothstep(deckY + aa, deckY - aa, p.y));
    col += pal(0.3) * exp(-abs(p.y - deckY) / 0.01) * 0.2 * (0.4 + uBass);

    // truss with moving heads
    float trussY = hs.y * 0.84;
    float tb = p.y - trussY;
    float chords = smoothstep(0.0035, 0.0, abs(abs(tb) - 0.022));
    float lattice = smoothstep(0.004, 0.0, abs(fract((p.x + tb) * 20.0) - 0.5) / 20.0) * step(abs(tb), 0.022);
    float trussM = max(chords, lattice);
    col = mix(col, vec3(0.05, 0.055, 0.07) + uColA * 0.03, trussM * 0.95);

    int n = int(mix(4.0, 10.0, uBgDetail));
    float fn = float(n);
    for (int i = 0; i < 10; i++) {
        if (i >= n) break;
        float fi = float(i);
        float side = (fi + 0.5) / fn;
        vec2 o = vec2((side - 0.5) * hs.x * 1.75, trussY - 0.035);
        float pan = (side - 0.5) * 0.7 + sin(uBar * TAU * 0.5 + fi * 1.3) * 0.5 * (0.35 + uBgTwist);
        vec2 dir = vec2(sin(pan), -cos(pan));
        vec2 d = p - o;
        float along = dot(d, dir);
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float w = 0.006 + max(along, 0.0) * 0.09;
        float beam = exp(-perp * perp / (w * w)) * smoothstep(0.0, 0.04, along) * exp(-max(along, 0.0) * 0.8);
        float gate = (0.2 + 0.8 * max(uBeatPulse, uKick)) * (mod(floor(uBeatN) + fi, 2.0) < 1.0 ? 1.0 : 0.5);
        vec3 bc = pal(side * 0.5 + uTime * 0.02);
        col += bc * beam * gate * haze * 0.55;
        col += mix(bc, vec3(1.0), 0.6) * exp(-length(d) / 0.006) * (0.4 + gate);
    }
    return col * uBgBright * 1.2;
}`,

    tunnel: `
vec3 background(vec2 uv, vec2 p) {
    p = rot(uSpin * 0.25) * p;
    p += vec2(sin(uTime * 0.37), cos(uTime * 0.29)) * 0.05 * uBgTwist;
    float sides = floor(mix(3.0, 9.0, uBgDetail));
    float a = atan(p.y, p.x);
    float r = length(p);
    float seg = TAU / sides;
    float pr = max(r * cos(mod(a, seg) - seg * 0.5), 1e-4);
    float sc = mix(1.2, 5.0, uBgScale);
    float z = 0.25 / pr;
    float depth = z + uMove;
    float u = a / seg + uBgTwist * z * 0.12;
    vec2 tc = vec2(u, depth * sc);
    vec2 cell = floor(tc);
    vec2 f = fract(tc);
    float dRing = min(f.y, 1.0 - f.y) / sc * pr * pr / 0.25;
    float dEdge = min(f.x, 1.0 - f.x) * seg * pr;
    float w = 0.0022;
    float ringI = exp(-dRing / w) + 0.3 * exp(-dRing / (w * 7.0));
    float edgeI = exp(-dEdge / w) * 0.7 + 0.15 * exp(-dEdge / (w * 8.0));
    vec3 rc = pal(cell.y * 0.13 + uTime * 0.02);
    float pulse = 0.35 + 0.6 * uEnergy + 1.5 * uKick * exp(-z * 0.1);
    float panel = step(0.86, hash21(cell + floor(uBeatN * 0.5))) * (0.3 + uHigh);
    float fog = smoothstep(0.0, 0.2, pr);
    float far = exp(-z * 0.035);
    float face = mod(cell.x, 2.0);
    vec3 wall = pal(cell.x / sides * 0.5 + 0.15) * (0.035 + 0.03 * face) * (0.6 + 0.6 * uBass);
    vec3 col = (wall + rc * ringI * pulse + uColB * edgeI * (0.35 + 0.8 * uMid)) * fog * far;
    col += pal(hash21(cell) + 0.3) * panel * 0.25 * fog * far;
    col += uColA * exp(-r * 11.0) * (0.12 + 0.3 * uBass + 0.45 * uKick);
    return col * uBgBright * 1.35;
}`,

    warp: `
vec3 background(vec2 uv, vec2 p) {
    p = rot(uSpin * 0.1) * p;
    float r = length(p);
    float a = atan(p.y, p.x);
    vec3 col = vec3(0.0);
    float density = mix(40.0, 170.0, uBgScale);
    for (int L = 0; L < 4; L++) {
        float fl = float(L);
        float n = floor(density * (0.6 + 0.3 * fl));
        float t = (a / TAU + 0.5) * n;
        float cell = floor(t);
        float fx = fract(t) - 0.5;
        float h = hash21(vec2(cell, fl * 13.0 + 1.0));
        float h2 = hash21(vec2(cell * 1.7, fl * 7.0 + 3.0));
        float spd = 0.2 + 0.4 * h2;
        float z = fract(h * 11.0 + uMove * spd * (0.6 + fl * 0.25));
        float sr = 0.02 + pow(z, 2.2) * 1.7;
        float len = (0.01 + 0.32 * pow(z, 2.0)) * (0.3 + 0.6 * uEnergy + 0.9 * uKick) * mix(0.5, 1.6, uBgDetail);
        float ad = abs(fx) * TAU / n * r;
        float w = 0.001 + 0.0032 * z;
        float tail = smoothstep(sr - len, sr, r) * (1.0 - smoothstep(sr, sr + 0.004, r));
        float star = exp(-ad * ad / (w * w)) * tail;
        float present = step(0.45, h2);
        col += mix(vec3(1.0), pal(h + fl * 0.25), 0.55) * star * present * (0.4 + z * 1.5);
    }
    col += mix(uColA, uColB, 0.5) * exp(-r * 4.0) * (0.12 + 0.45 * uBass);
    col += uColC * 0.07 * fbm3(p * 3.0 + uMove * 0.1);
    return col * uBgBright * 1.3;
}`,

    lasers: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.05, vec3(0.0), smoothstep(-hs.y, hs.y, p.y));
    col += lasers(p, floor(mix(4.0, 14.0, uBgDetail)), mix(0.6, 2.2, uBgScale), 1.0);
    // second fan from the top, mirrored and offset in time
    vec2 pt = vec2(p.x, -p.y);
    col += lasers(rot(0.0) * pt + vec2(0.0, 0.0), floor(mix(3.0, 8.0, uBgDetail)), mix(0.4, 1.4, uBgScale), 0.45 * uBgTwist);
    col += smoke(p, 0.35);
    return col * uBgBright * 1.2;
}`,

    hex: `
vec4 hexCoord(vec2 p) {
    const vec2 s = vec2(1.0, 1.7320508);
    vec4 hC = floor(vec4(p, p - vec2(0.5, 1.0)) / s.xyxy) + 0.5;
    vec4 h = vec4(p - hC.xy * s, p - (hC.zw + 0.5) * s);
    return dot(h.xy, h.xy) < dot(h.zw, h.zw) ? vec4(h.xy, hC.xy) : vec4(h.zw, hC.zw + 0.5);
}
float hexEdge(vec2 p) { p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x); }
vec3 background(vec2 uv, vec2 p) {
    float sc = mix(5.0, 18.0, uBgScale);
    vec2 pp = rot(uSpin * 0.05) * p;
    // slight perspective tilt
    pp.y *= 1.0 + uBgTwist * 0.6 * pp.y;
    vec2 q = pp * sc;
    vec4 h = hexCoord(q);
    float e = hexEdge(h.xy);
    vec2 cc = h.zw * vec2(1.0, 1.7320508) / sc;
    float cellR = length(cc);
    float rnd = hash21(h.zw);
    float wave = 0.0;
    for (int k = 0; k < 4; k++) {
        float age = uKickAge[k];
        float rr = age * mix(0.7, 2.2, uBgSpeed);
        float d = cellR - rr;
        wave += uKickStr[k] * exp(-d * d * 30.0) * exp(-age * 1.3);
    }
    float sparkle = step(0.97 - uHigh * 0.06, hash21(h.zw + floor(uTime * 6.0)));
    float dE = (0.5 - e) / sc;
    float edge = exp(-dE / 0.0022) * 0.85 + exp(-dE / 0.012) * 0.2;
    float fill = smoothstep(0.5, 0.25, e);
    vec3 c = pal(rnd * 0.25 + cellR * 0.4 - uTime * 0.03);
    vec3 col = c * edge * (0.12 + 0.45 * uEnergy + 0.7 * wave) + c * fill * (wave * 0.7 + sparkle * 0.5 * uBgDetail);
    col *= smoothstep(1.8, 0.1, cellR) + 0.12;
    return col * uBgBright * 1.3;
}`,

    grid: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float horizon = 0.04;
    vec3 col = mix(uColB * 0.3, uColA * 0.02, smoothstep(horizon, hs.y, p.y));
    vec2 sp = p - vec2(0.0, horizon + 0.17);
    float sr = 0.21 * (1.0 + 0.05 * uKick);
    float aa = px() * 1.5;
    float sun = smoothstep(sr + aa, sr - aa, length(sp));
    float stripes = step(0.45, fract(sp.y * 26.0 + uTime * 0.5));
    sun *= mix(1.0, stripes, smoothstep(0.06, -0.16, sp.y));
    col = mix(col, mix(uColC, uColA, smoothstep(-0.2, 0.22, sp.y)) * (0.9 + 0.4 * uBass), sun * step(horizon, p.y));
    col += uColC * exp(-length(sp) * 5.0) * 0.22 * step(horizon, p.y);
    float d = horizon - p.y;
    float ceilY = horizon + 0.42;
    bool isFloor = d > 0.0;
    bool isCeil = uBgDetail > 0.5 && p.y > ceilY;
    if (isFloor || isCeil) {
        float dd = isFloor ? d : (p.y - ceilY);
        float z = 0.16 / dd;
        float sc = mix(1.5, 5.0, uBgScale);
        vec2 g = vec2(p.x * z * sc + sin(uTime * 0.3) * uBgTwist * z * 0.3, z * sc + uMove * 2.0);
        vec2 f = abs(fract(g) - 0.5);
        vec2 fw = fwidth(g) + 1e-5;
        vec2 dl = (0.5 - f) / fw * px();
        float line = exp(-dl.x / 0.0016) + exp(-dl.y / 0.0016) + 0.25 * (exp(-dl.x / 0.008) + exp(-dl.y / 0.008));
        float fog = exp(-z * 0.1);
        vec3 gc = mix(uColA, uColC, 0.5 + 0.5 * sin(floor(g.y) * 0.7));
        col += gc * line * fog * (0.45 + 0.9 * uKick + 0.4 * uEnergy);
    }
    col += uColC * exp(-abs(p.y - horizon) * 28.0) * (0.35 + uBass * 0.6);
    return col * uBgBright;
}`,

    nebula: `
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.05) * p * mix(1.0, 3.2, uBgScale);
    float t = uMove * 0.15;
    vec2 w = vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3 - t)));
    vec2 w2 = vec2(fbm(q + 3.5 * w + vec2(1.7, 9.2) + t * 0.5), fbm(q + 3.5 * w + vec2(8.3, 2.8)));
    float n = fbm(q + 3.5 * w2);
    vec3 col = mix(uColA * 0.06, uColB, smoothstep(0.25, 0.95, n));
    col = mix(col, uColC, smoothstep(0.55, 1.1, length(w2)) * 0.55);
    col *= 0.3 + 1.1 * n * n * (0.6 + uBass * 0.7 + uKick * 0.5);
    float st = pow(hash21(floor(uv * uRes / 2.0)), 400.0) * (0.5 + uHigh);
    col += vec3(st) * mix(0.3, 1.0, uBgDetail);
    return col * uBgBright * 1.2;
}`,

    plasma: `
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.08) * p * mix(1.5, 5.0, uBgScale);
    float t = uMove * 0.5;
    q += vec2(fbm3(q + t * 0.2), fbm3(q - t * 0.2)) * uBgTwist * 1.5;
    float v = sin(q.x * 1.3 + t) + sin(q.y * 1.7 - t * 1.2) + sin((q.x + q.y) * 0.9 + t * 0.7) + sin(length(q) * 2.5 - t * 1.5 + uBass * 2.0);
    v *= 0.25;
    float bands = 0.5 + 0.5 * sin(v * PI * mix(1.0, 5.0, uBgDetail) + uKick);
    vec3 col = pal(v * 0.5 + 0.5 + uTime * 0.02) * (0.25 + 0.75 * bands);
    return col * (0.35 + uEnergy * 0.45 + uKick * 0.35) * uBgBright * 1.2;
}`,

    kaleido: `
vec3 background(vec2 uv, vec2 p) {
    vec2 q = rot(uSpin * 0.12) * p;
    float segs = floor(mix(4.0, 14.0, uBgDetail));
    float a = atan(q.y, q.x);
    float r = length(q);
    float s = TAU / segs;
    a = abs(mod(a, s) - s * 0.5);
    q = vec2(cos(a), sin(a)) * r;
    vec2 z = q * mix(1.2, 3.5, uBgScale);
    vec3 col = vec3(0.0);
    vec2 c = vec2(0.92 + 0.08 * sin(uMove * 0.3), 0.62 + 0.08 * cos(uMove * 0.21)) * (1.0 + 0.04 * uBass + 0.03 * uKick);
    for (int i = 0; i < 9; i++) {
        z = abs(z) / max(dot(z, z), 1e-3) - c;
        col += pal(float(i) * 0.09 + uTime * 0.04 + r) * exp(-length(z) * mix(2.6, 1.6, uBgTwist)) * 0.3;
    }
    col = col * col * 1.8;
    return col * (0.55 + 0.9 * uKick + 0.35 * uEnergy) * uBgBright;
}`,

    matrix: `
// One layer of falling glyph columns. Glyphs are random 5x7 dot patterns.
vec3 glyphRain(vec2 p, float cols, float seed, float speedMul) {
    vec2 hs = halfSize();
    float ch = 2.0 * hs.y / cols;
    vec2 g = vec2(p.x / (ch * 0.66), p.y / ch) + vec2(seed * 31.0, 0.0);
    vec2 id = floor(g);
    vec2 f = fract(g);
    float cs = hash11(id.x * 1.37 + seed * 3.1);
    float trail = mix(7.0, 26.0, uBgDetail) * (0.6 + 0.8 * hash11(id.x * 7.7 + seed));
    float span = trail + cols * (0.5 + cs);
    float head = uMove * (5.0 + 9.0 * cs) * speedMul + cs * 500.0;
    float d = mod(head + id.y, span);
    if (d > trail) return vec3(0.0);
    float lum = pow(1.0 - d / trail, 2.0);
    float isHead = 1.0 - smoothstep(0.0, 1.2, d);
    vec2 gq = floor(f * vec2(5.0, 7.0));
    gq.x = min(gq.x, 4.0 - gq.x);
    float change = floor(uTime * (1.0 + 5.0 * hash21(id + seed)) + hash21(id + 4.0) * 10.0);
    float on = step(0.52, hash21(gq + id * 13.7 + change * 1.31 + seed));
    vec2 inner = abs(fract(f * vec2(5.0, 7.0)) - 0.5);
    float pix = smoothstep(0.5, 0.25, max(inner.x, inner.y));
    float margin = step(0.1, f.x) * step(f.x, 0.9) * step(0.08, f.y) * step(f.y, 0.92);
    vec3 c = mix(uColA, vec3(0.85, 1.0, 0.9), isHead * 0.75);
    return c * lum * on * pix * margin * (1.0 + isHead);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.035, vec3(0.0), smoothstep(-hs.y, hs.y, p.y));
    float cols = floor(mix(26.0, 80.0, uBgScale));
    col += glyphRain(p, cols * 1.9, 7.0, 0.6) * 0.28;
    col += glyphRain(p, cols, 0.0, 1.0) * (0.75 + 0.5 * uBgReact * uKick + 0.3 * uEnergy);
    return col * uBgBright;
}`,

    sunburst: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(mix(8.0, 32.0, uBgDetail));
    float swirl = uBgTwist * 2.5 * log(r + 0.08);
    float s = sin((a + uSpin * 0.3 + swirl) * n);
    float fw = fwidth(s) * 1.5 + 1e-4;
    float ray = smoothstep(-fw, fw, s - 0.15 * uBgReact * uKick);
    ray = mix(0.5, ray, smoothstep(0.0, 0.06, r));
    vec3 col = mix(uColB * 0.22, uColA * 0.42, ray);
    col *= 0.3 + 0.7 * exp(-r * mix(0.4, 1.8, uBgScale));
    col += uColC * exp(-r * 5.0) * (0.35 + 0.5 * uBgReact * uBass);
    // soft rings that run outward on each kick
    for (int k = 0; k < 2; k++) {
        float d = r - uKickAge[k] * 0.9;
        col += uColC * exp(-d * d * 220.0) * uKickStr[k] * exp(-uKickAge[k] * 2.5) * 0.25 * uBgReact;
    }
    return col * uBgBright;
}`,

    city: `
// One row of buildings. Returns coverage; light gets windows, signs and roof lights.
float skyline(vec2 p, float dens, float base, float hMax, float seed, float scroll, out vec3 light) {
    light = vec3(0.0);
    float x = p.x * dens + scroll + seed * 17.0;
    float id = floor(x);
    float f = fract(x);
    float h1 = hash11(id * 1.31 + seed);
    float h2 = hash11(id * 2.73 + seed * 3.0);
    float h3 = hash11(id * 0.57 + seed * 7.0);
    float w = 0.62 + 0.34 * h2;
    float x0 = (1.0 - w) * h3;
    float e = dens * px() * 0.8;
    float top = base + hMax * (0.2 + 0.8 * h1 * h1);
    float inX = smoothstep(x0 - e, x0 + e, f) * smoothstep(x0 + w + e, x0 + w - e, f);
    float body = inX * smoothstep(top + px(), top - px(), p.y);
    // antenna with a blinking red light on the tall ones
    if (h1 > 0.72) {
        float ax = x0 + w * 0.5;
        float ant = smoothstep(e * 1.5, 0.0, abs(f - ax)) * step(top, p.y) * step(p.y, top + 0.05 * hMax / 0.4);
        body = max(body, ant);
        vec2 tip = vec2((f - ax) / dens, p.y - top - 0.05 * hMax / 0.4);
        float blink = step(0.5, fract(uTime * 0.7 + h2));
        light += vec3(1.0, 0.08, 0.05) * exp(-dot(tip, tip) / 0.000012) * blink;
    }
    if (body < 0.01) return 0.0;
    float bx = (f - x0) / w;
    float colsN = floor(3.0 + h2 * 5.0);
    vec2 wg = vec2(bx * colsN, (top - p.y) * dens * 10.0 - 0.4);
    vec2 wid = floor(wg);
    vec2 wf = fract(wg);
    float win = smoothstep(0.18, 0.28, wf.x) * smoothstep(0.82, 0.72, wf.x) * smoothstep(0.25, 0.35, wf.y) * smoothstep(0.85, 0.75, wf.y) * step(0.0, wg.y);
    float litP = 0.22 + 0.3 * uBgDetail + 0.2 * uEnergy * uBgReact;
    float flick = floor(uTime * 0.12 + hash21(wid + id) * 9.0);
    float lit = step(1.0 - litP, hash21(wid + vec2(id * 7.0, seed) + flick * 0.37));
    vec3 wc = mix(vec3(1.0, 0.78, 0.45), pal(h1 + seed * 0.3), 0.35);
    light += wc * win * lit * (0.4 + 0.6 * hash21(wid + 3.0)) * (0.8 + 0.4 * uBass * uBgReact);
    // vertical neon sign on some buildings, flashing with the beat
    if (h3 > 0.72) {
        float sx = abs(bx - 0.5);
        float sy = (top - p.y) / max(top - base, 1e-3);
        float neon = smoothstep(0.08, 0.05, sx) * step(0.08, sy) * step(sy, 0.45);
        float on = 0.55 + 0.45 * max(uBeatPulse, uKick * uBgReact);
        light += pal(h2 * 2.0 + 0.5) * neon * on * 1.4;
    }
    return body;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uMove * 0.02;
    vec3 sky = mix(uColB * 0.32 + uColC * 0.05, vec3(0.004, 0.004, 0.012), smoothstep(-hs.y * 0.6, hs.y, p.y));
    // big soft moon
    vec2 mp = p - vec2(hs.x * 0.45, hs.y * 0.55);
    float mr = 0.09;
    sky = mix(sky, mix(uColC, vec3(1.0), 0.6) * 0.95, smoothstep(mr + px() * 1.5, mr - px() * 1.5, length(mp)));
    sky += uColC * exp(-length(mp) * 6.0) * 0.18;
    float st = pow(hash21(floor(uv * uRes / 2.5)), 500.0) * smoothstep(0.0, 0.6, p.y / hs.y);
    vec3 col = sky + vec3(st) * 0.6;
    float sc = mix(0.7, 1.4, uBgScale);
    vec3 light;
    float m = skyline(p, 9.0 / sc, -0.12 * hs.y, 0.38, 1.0, t * 0.5, light);
    vec3 fog = uColB * 0.16 + uColC * 0.03;
    col = mix(col, fog + light * 0.45, m);
    m = skyline(p, 6.0 / sc, -0.3 * hs.y, 0.48, 2.0, t, light);
    col = mix(col, fog * 0.45 + light * 0.75, m);
    m = skyline(p, 3.6 / sc, -0.5 * hs.y, 0.55, 3.0, t * 1.8, light);
    col = mix(col, vec3(0.006, 0.006, 0.012) + light, m);
    // glow over the street
    col += uColA * exp(-(p.y + hs.y) * 9.0) * (0.12 + 0.25 * uBass * uBgReact);
    return col * uBgBright;
}`,

    aurora: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.03 + 0.2 * uBgSpeed) + uMove * 0.01 * uBgReact;
    vec3 col = mix(uColB * 0.07 + vec3(0.002, 0.005, 0.014), vec3(0.0, 0.0, 0.004), smoothstep(-hs.y, hs.y, p.y));
    vec2 sg = floor(uv * uRes / 2.5);
    float st = pow(hash21(sg), 260.0) * (0.55 + 0.45 * sin(uTime * 2.0 + hash21(sg + 7.0) * 40.0));
    col += vec3(st) * 0.9 * smoothstep(-0.5, 0.4, p.y / hs.y);
    float sc = mix(0.5, 1.6, uBgScale);
    float lift = uBgReact * (0.5 * uEnergy + 0.35 * uKick);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float x = p.x * sc * (1.0 + fi * 0.35) + fi * 3.7;
        float yc = hs.y * (0.05 + 0.2 * fi - 0.05) + (fbm3(vec2(x * 0.7 + t * (0.6 + fi * 0.25), fi * 5.0 + t * 0.2)) - 0.5) * 0.6 * (0.5 + uBgTwist);
        float d = p.y - yc;
        float h = mix(0.18, 0.55, uBgDetail) * (1.0 + lift);
        float body = smoothstep(-0.025, 0.01, d) * exp(-max(d, 0.0) / h);
        float rays = 0.35 + 0.65 * fbm3(vec2(x * 16.0 + t * 3.0, fi * 9.0 + t * 0.5));
        float edge = exp(-abs(d) / 0.018);
        vec3 c = mix(uColA, uColC, smoothstep(0.0, h * 1.5, d));
        float amt = (0.4 + 0.45 * uBgReact * uMid + 0.3 * uBgReact * uBass) * (1.0 - fi * 0.25);
        col += c * (body * rays * 0.5 + edge * rays * 0.35) * amt;
    }
    // dark mountains along the bottom
    float ridge = -hs.y * 0.62 + (fbm3(vec2(p.x * 1.6 + 3.0, 1.0)) - 0.5) * 0.22 + (vnoise(vec2(p.x * 9.0, 2.0)) - 0.5) * 0.025;
    float mnt = smoothstep(ridge + px() * 1.5, ridge - px() * 1.5, p.y);
    col = mix(col, vec3(0.004, 0.006, 0.012) + uColA * 0.012, mnt);
    col += uColA * 0.05 * exp(-abs(p.y - ridge) * 40.0) * (1.0 - mnt);
    return col * uBgBright;
}`,

    stars: `
float starLayer(vec2 q, float cells, float seed) {
    vec2 g = q * cells;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float h = hash21(id + seed);
    if (h < 0.5) return 0.0;
    vec2 o = (hash22(id + seed * 1.7) - 0.5) * 0.6;
    float d = length(f - o);
    float size = 0.05 + 0.09 * pow(hash21(id + seed + 3.1), 4.0);
    float tw = 0.6 + 0.4 * sin(uTime * (1.0 + 3.0 * hash21(id + 9.0)) + h * 50.0);
    return exp(-d * d / (size * size)) * tw * pow((h - 0.5) * 2.0, 3.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.2, vec3(0.002, 0.003, 0.012), smoothstep(-hs.y, hs.y * 0.8, p.y));
    // the sky turns slowly around a pole above the frame
    vec2 q = rot(uTime * 0.004 * (0.3 + uBgSpeed)) * (p - vec2(0.0, hs.y * 1.6));
    float dens = mix(0.6, 1.6, uBgScale);
    float stars = starLayer(q, 18.0 * dens, 1.0) + starLayer(q, 34.0 * dens, 2.0) * 0.7 + starLayer(q, 60.0 * dens, 3.0) * 0.45;
    col += mix(vec3(0.75, 0.85, 1.0), uColC, 0.25) * stars * (0.9 + 0.4 * uHigh * uBgReact);
    // milky way band
    vec2 mq = rot(-0.5) * q;
    float band = exp(-mq.y * mq.y * 9.0);
    float n = fbm(mq * 3.0 + vec2(3.0, 1.0));
    col += mix(uColB, uColC, n) * band * smoothstep(0.35, 0.9, n) * 0.4 * uBgDetail;
    col += vec3(starLayer(mq, 120.0, 5.0)) * band * 0.5 * uBgDetail;
    // a shooting star every few seconds
    float slot = floor(uTime / 3.5);
    float age = uTime - slot * 3.5;
    float hs1 = hash11(slot * 1.37 + 0.5);
    if (hs1 < 0.35 + 0.5 * uIntensity && age < 0.9) {
        vec2 a = vec2((hash11(slot * 2.1) - 0.3) * hs.x * 1.6, hs.y * (0.3 + 0.6 * hash11(slot * 3.3)));
        vec2 dir = normalize(vec2(-0.8 - 0.4 * hash11(slot * 5.1), -0.45));
        vec2 head = a + dir * age * 0.9;
        vec2 d = p - head;
        float along = dot(d, -dir);
        float perp = abs(d.x * dir.y - d.y * dir.x);
        float tail = smoothstep(0.25, 0.0, along) * step(0.0, along);
        col += vec3(0.9, 0.95, 1.0) * exp(-perp / 0.0015) * tail * (1.0 - age / 0.9) * 1.5;
    }
    // faint horizon glow
    col += uColA * exp(-(p.y + hs.y) * 4.0) * (0.08 + 0.2 * uBass * uBgReact);
    return col * uBgBright;
}`,

    ocean: `
vec3 oceanSky(vec2 p, float hz, float sunR) {
    vec2 hs = halfSize();
    float h01 = clamp((p.y - hz) / (hs.y - hz), 0.0, 1.0);
    vec3 sky = mix(uColA * 0.85, uColB * 0.35, pow(h01, 0.55));
    sky = mix(sky, vec3(0.012, 0.01, 0.035), smoothstep(0.55, 1.0, h01) * 0.7);
    float cl = fbm(vec2(p.x * 1.2 + uTime * 0.01, p.y * 9.0));
    sky = mix(sky, mix(uColC, uColB, 0.5) * 0.55, smoothstep(0.55, 0.8, cl) * 0.5 * smoothstep(0.02, 0.2, h01) * uBgDetail);
    vec2 sp = p - vec2(0.0, hz + sunR * 0.8);
    float sun = smoothstep(sunR + px() * 1.5, sunR - px() * 1.5, length(sp));
    sky = mix(sky, mix(uColC, vec3(1.0, 0.95, 0.85), 0.5), sun);
    sky += uColC * exp(-length(sp) * 4.0) * 0.4;
    return sky;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float hz = -hs.y * 0.1;
    float sunR = 0.12 * (1.0 + 0.05 * uBgReact * uBass);
    if (p.y > hz) return oceanSky(p, hz, sunR) * uBgBright;
    float d = hz - p.y;
    float z = 0.08 / (d + 0.004);
    float t = uTime * (0.15 + 0.6 * uBgSpeed);
    float sc = mix(0.6, 1.8, uBgScale);
    vec2 sq = vec2(p.x * z * sc, z * sc * 0.35 - t * 0.3);
    float w = fbm3(sq * vec2(1.5, 4.0) + vec2(t * 0.15, 0.0));
    float w2 = vnoise(sq * vec2(4.0, 12.0) + vec2(0.0, -t));
    float wave = (w - 0.5) + (w2 - 0.5) * 0.4;
    // the reflection of the sky, broken up by the waves
    vec2 rp = vec2(p.x + wave * 0.03 * (1.0 + d * 4.0), hz + d * (1.0 + 0.6 * uBgTwist) + wave * 0.06 * d);
    vec3 refl = oceanSky(rp, hz, sunR);
    vec3 sea = uColB * 0.05 + vec3(0.0, 0.01, 0.025);
    float fres = 0.35 + 0.55 * exp(-d * 4.0);
    vec3 col = mix(sea, refl * 0.75, fres);
    // sun glitter column
    float glit = step(0.72 - 0.15 * uBgReact * uHigh, w2) * exp(-abs(p.x + wave * 0.02) / (0.03 + d * 0.5)) * exp(-d * 2.0);
    col += mix(uColC, vec3(1.0), 0.6) * glit * (0.7 + 0.5 * uBgReact * uKick);
    // a thin bright line at the horizon
    col += uColC * exp(-d * 120.0) * 0.25;
    return col * uBgBright;
}`,

    clouds: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.006 + 0.05 * uBgSpeed) + uMove * 0.004 * uBgReact;
    vec3 col = mix(uColA * 0.6, uColB * 0.42, smoothstep(-hs.y, hs.y * 0.8, p.y));
    vec2 sp = p - vec2(hs.x * 0.4, hs.y * 0.35);
    col += uColC * exp(-length(sp) * 2.6) * (0.3 + 0.25 * uBgReact * uBass);
    float sc = mix(0.7, 2.2, uBgScale);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 q = p * sc * (1.0 + fi * 0.55) * vec2(0.7, 1.4) + vec2(t * (1.0 + fi * 0.9) + fi * 13.0, fi * 4.0);
        float n = fbm(q + vec2(fbm3(q * 0.5 + t), 0.0) * 0.7);
        float cover = smoothstep(0.62 - 0.18 * uBgDetail, 0.9, n);
        float lit = fbm3(q - normalize(sp + 1e-4) * 0.25);
        vec3 shade = mix(uColB * 0.45, uColA * 0.35, 0.4) + 0.03;
        vec3 cc = mix(shade, mix(uColC, vec3(1.0, 0.94, 0.9), 0.45) * 0.8, smoothstep(0.35, 0.85, n - lit + 0.6));
        col = mix(col, cc * (0.72 + 0.12 * fi), cover * (0.6 + 0.15 * fi));
    }
    return col * uBgBright;
}`,

    rain: `
// Out-of-focus street lights behind the glass. blur 1 = soft, 0 = sharp.
vec3 glassLights(vec2 p, float blur) {
    vec2 hs = halfSize();
    float low = smoothstep(hs.y, -hs.y * 0.7, p.y);
    vec3 col = mix(uColB * 0.1 + 0.008, uColB * 0.2 + uColC * 0.06, low);
    float gy = (p.y + hs.y * 0.35) * 3.0;
    col += uColC * 0.06 * exp(-gy * gy);
    for (int L = 0; L < 3; L++) {
        float fl = float(L);
        float cells = 2.4 + fl * 2.0;
        vec2 q = p * cells + vec2(fl * 7.3 + uTime * 0.01 * (fl + 1.0), fl * 3.1);
        vec2 id = floor(q);
        vec2 f = fract(q) - 0.5;
        float h = hash21(id + fl * 11.0);
        if (h > 0.68) continue;
        vec2 o = (hash22(id + fl * 5.0) - 0.5) * 0.3;
        float r = 0.13 + 0.17 * hash21(id + fl * 2.0);
        float e = mix(0.02, 0.17, blur);
        float disc = smoothstep(r, r - e, length(f - o));
        vec3 c = mix(pal(h * 2.3 + fl * 0.3), vec3(1.0, 0.7, 0.4), 0.45 * step(0.4, hash21(id + 7.0)));
        float pulse = 0.65 + 0.35 * sin(uTime * (0.4 + h) + h * 30.0);
        float bright = (0.3 + 0.2 * pulse) * (1.0 + 0.6 * uBass * uBgReact) * (0.35 + 0.65 * low) * (1.0 - fl * 0.18);
        col += c * disc * bright;
    }
    return col;
}
// Droplets sitting on the glass. xy = position inside the drop (-1..1), z = coverage, w = radius.
vec4 sittingDrops(vec2 p, float t, float cells, float seed) {
    vec2 q = p * cells;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash21(id + seed);
    float life = fract(t * 0.04 + h * 3.7);
    float fade = smoothstep(0.0, 0.02, life) * smoothstep(1.0, 0.7, life);
    if (h < 0.35 || fade < 0.01) return vec4(0.0);
    vec2 o = (hash22(id * 1.7 + seed) - 0.5) * 0.62;
    float r = (0.07 + 0.15 * pow(hash21(id + 3.3 + seed), 2.0)) * (0.5 + 0.5 * fade);
    vec2 d = (f - o) / r * vec2(1.0, 1.12);
    float m = smoothstep(1.0, 0.82, length(d)) * fade;
    return vec4(d, m, r / cells);
}
// A drop sliding down each column, leaving a trail of tiny droplets.
vec4 slidingDrops(vec2 p, float t) {
    vec2 hs = halfSize();
    float cw = 0.1;
    float cx = floor(p.x / cw);
    float hc = hash11(cx * 3.13 + 0.7);
    if (hc < 0.25) return vec4(0.0);
    float period = 3.0 + 5.0 * hc;
    float cyc = t / period + hc * 7.0;
    float ph = fract(cyc);
    ph = ph + 0.035 * sin(ph * TAU * 5.0);
    float y0 = hs.y + 0.15 - ph * (2.0 * hs.y + 0.35);
    float lx = p.x - (cx + 0.5) * cw - (hc - 0.5) * cw * 0.5 - sin(p.y * 17.0 + hc * 20.0) * 0.007;
    float r = 0.013 + 0.01 * hc;
    vec2 d = vec2(lx, (p.y - y0) * 0.78) / r;
    vec4 res = vec4(d, smoothstep(1.0, 0.82, length(d)), r);
    float above = p.y - y0;
    if (res.z < 0.01 && above > 0.0 && above < 0.3) {
        float k = 1.0 - above / 0.3;
        float ty = above / 0.022;
        float th = hash21(vec2(cx, floor(ty) + floor(cyc) * 31.0));
        float tr = 0.0055 * k;
        vec2 td = vec2(lx - (th - 0.5) * 0.004, (fract(ty) - 0.5) * 0.022) / tr;
        if (th > 0.4 && tr > 0.0004) res = vec4(td, smoothstep(1.0, 0.75, length(td)), tr);
        // the wiped, clearer path the drop left behind
        res.z = max(res.z, smoothstep(0.006, 0.0, abs(lx)) * k * 0.25);
    }
    return res;
}
vec3 background(vec2 uv, vec2 p) {
    float t = uTime * (0.4 + 1.2 * uBgSpeed);
    float sc = mix(0.7, 1.5, uBgScale);
    vec4 dr = sittingDrops(p, t, 16.0 * sc, 0.0);
    vec4 d2 = sittingDrops(rot(0.5) * p, t * 1.3, 34.0 * sc, 5.0);
    if (d2.z > dr.z) dr = d2;
    vec4 d3 = slidingDrops(p / sc, t);
    d3.w *= sc;
    if (d3.z > dr.z * 0.8) dr = d3;
    float blur = mix(0.6, 1.0, uBgDetail);
    vec3 behind = glassLights(p, blur);
    // fogged glass outside the drops
    vec3 col = mix(behind, uColB * 0.16 + vec3(0.025), 0.22 * uBgDetail);
    if (dr.z > 0.01) {
        // each drop is a tiny lens: an inverted, wide view of the lights behind it
        vec3 thru = glassLights(p - dr.xy * dr.w * 3.5, blur * 0.15) * 1.35 + 0.01;
        float n2 = dot(dr.xy, dr.xy);
        float rim = smoothstep(0.35, 1.0, n2);
        vec2 hl = dr.xy - vec2(-0.32, 0.38);
        float spec = exp(-dot(hl, hl) * 14.0);
        vec3 drop = thru * (1.0 - 0.6 * rim) + vec3(0.85, 0.9, 1.0) * spec * 0.45;
        col = mix(col, drop, dr.z);
    }
    return col * uBgBright;
}`,

    bokeh: `
vec3 bokehLayer(vec2 p, float cells, float seed, float blur, float bright) {
    vec2 q = p * cells + vec2(seed * 7.1, -uTime * (0.02 + 0.08 * uBgSpeed) * cells * 0.3 - uMove * 0.01 * uBgReact * cells);
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float h = hash21(id + seed);
    if (h > 0.6) return vec3(0.0);
    vec2 o = (hash22(id + seed + 4.0) - 0.5) * 0.25;
    o.x += 0.05 * sin(uTime * 0.3 + h * 30.0);
    float r = 0.16 + 0.17 * hash21(id + seed + 2.0);
    float d = length(f - o);
    float e = mix(0.015, 0.14, blur);
    float disc = smoothstep(r, r - e, d);
    float rim = smoothstep(r - e - 0.05, r - e * 0.5, d) * disc;
    float pulse = 0.65 + 0.35 * sin(uTime * (0.5 + h * 1.5) + h * 40.0);
    float kick = uBgReact * uKick * step(0.6, hash21(id + seed + 9.0));
    vec3 c = pal(h * 1.7 + seed * 0.13);
    return c * (disc * 0.32 + rim * 0.22) * (pulse + kick + 0.4 * uBgReact * uEnergy) * bright;
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.09, vec3(0.006, 0.005, 0.012), smoothstep(-hs.y, hs.y, p.y + p.x * 0.2));
    col += uColA * 0.05 * exp(-length(p) * 1.5);
    float sc = mix(0.6, 1.6, uBgScale);
    float b = 0.4 + 0.6 * uBgDetail;
    col += bokehLayer(p, 1.6 * sc, 1.0, b, 0.55);
    col += bokehLayer(p, 2.6 * sc, 2.0, b * 0.8, 0.75);
    col += bokehLayer(p, 4.2 * sc, 3.0, b * 0.55, 0.7);
    col += bokehLayer(p, 7.0 * sc, 4.0, b * 0.35, 0.55);
    return col * uBgBright;
}`,

    silk: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.06, vec3(0.004, 0.004, 0.01), smoothstep(-hs.y, hs.y, p.y));
    float t = uTime * (0.08 + 0.5 * uBgSpeed) + uMove * 0.03 * uBgReact;
    int n = int(mix(10.0, 40.0, uBgDetail));
    float amp = mix(0.06, 0.3, uBgScale) * (1.0 + uBgReact * (0.5 * uBass + 0.3 * uKick));
    float edge = smoothstep(hs.x * 1.05, hs.x * 0.2, abs(p.x));
    for (int i = 0; i < 40; i++) {
        if (i >= n) break;
        float fi = float(i) / float(n - 1);
        float ph = fi * (1.2 + 2.5 * uBgTwist);
        float y = (fi - 0.5) * 0.3
                + amp * (0.55 * sin(p.x * 2.1 + t + ph) + 0.3 * sin(p.x * 3.4 - t * 0.7 + ph * 1.3) + 0.35 * sin(p.x * 0.9 + t * 0.45 + ph * 0.6));
        float d = abs(p.y - y);
        float w = 0.0011;
        col += grad(fi) * (smoothstep(w + px(), 0.0, d) * 0.45 + exp(-d / 0.02) * 0.025) * (0.35 + 0.65 * edge);
    }
    return col * uBgBright;
}`,

    shapes: `
float sdTri(vec2 p, float r) {
    const float k = 1.7320508;
    p.x = abs(p.x) - r;
    p.y = p.y + r / k;
    if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
    p.x -= clamp(p.x, -2.0 * r, 0.0);
    return -length(p) * sign(p.y);
}
float sdRect(vec2 p, vec2 b) {
    vec2 d = abs(p) - b;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    vec3 col = mix(uColB * 0.2, uColB * 0.07, smoothstep(-hs.y, hs.y, p.y + p.x * 0.3));
    float t = uTime * (0.02 + 0.15 * uBgSpeed);
    for (int L = 0; L < 2; L++) {
        float fl = float(L);
        float cells = mix(2.2, 5.0, uBgScale) * (1.0 + fl * 0.8);
        vec2 q = p * cells + vec2(fl * 5.1, -t * (1.0 + fl * 0.6) * 2.0);
        vec2 id = floor(q);
        vec2 f = fract(q) - 0.5;
        float h = hash21(id + fl * 9.0);
        if (h > 0.5 + 0.3 * uBgDetail) continue;
        vec2 o = (hash22(id + 2.0 + fl) - 0.5) * 0.25;
        float pop = uBgReact * uKick * step(0.5, hash21(id + 9.0));
        float ang = uTime * (hash21(id + 7.0) - 0.5) * 0.9 + h * 20.0 + pop * 0.25;
        vec2 lq = rot(ang) * (f - o);
        float s = (0.1 + 0.08 * hash21(id + 5.0)) * (1.0 + 0.2 * pop);
        float kind = floor(hash21(id + 11.0) * 5.0);
        float d;
        if (kind < 1.0) d = length(lq) - s;
        else if (kind < 2.0) d = abs(length(lq) - s) - s * 0.2;
        else if (kind < 3.0) d = abs(sdTri(lq, s)) - s * 0.16;
        else if (kind < 4.0) d = sdRect(lq, vec2(s * 0.75));
        else d = abs(lq.y - sin(lq.x * 22.0 / max(s, 0.01) * 0.25) * s * 0.25) - s * 0.09 + max(abs(lq.x) - s * 1.4, 0.0);
        float aa = px() * cells * 1.5;
        float m = smoothstep(aa, -aa, d);
        vec3 c = pal(h * 3.1 + fl * 0.4) * (0.6 - fl * 0.22);
        col = mix(col, c, m * (0.9 - fl * 0.3));
    }
    return col * uBgBright;
}`,

    lofi: `
// A cozy lo-fi room at night, drawn on a 16:9 stage that covers the frame.
float lfRBox(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + r;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}
float lfSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h);
}
float lfEll(vec2 p, vec2 r) {
    return (length(p / r) - 1.0) * min(r.x, r.y);
}
float lfWire(float x) {
    float u = x / 0.9;
    return 0.43 - 0.06 * (1.0 - u * u);
}

// The night outside: sky, moon, two rows of buildings, rain on the glass.
vec3 lfOutside(vec2 lq, vec2 wh, float t, float aa) {
    vec3 sky = mix(uColA * 0.2 + vec3(0.05, 0.03, 0.08), uColB * 0.22 + vec3(0.01, 0.01, 0.035), smoothstep(-wh.y, wh.y, lq.y));
    vec2 sg = floor(lq * 150.0);
    sky += vec3(pow(hash21(sg), 70.0)) * 0.7 * smoothstep(-0.02, wh.y, lq.y);
    vec2 mp = lq - vec2(wh.x * 0.42, wh.y * 0.52);
    float md = length(mp);
    sky = mix(sky, vec3(1.0, 0.95, 0.86), smoothstep(0.04 + aa, 0.04 - aa, md));
    sky += vec3(1.0, 0.88, 0.72) * exp(-md * 13.0) * 0.2 * (1.0 + 0.4 * uBass * uBgReact);
    for (int L = 0; L < 2; L++) {
        float fl = float(L);
        float dens = 13.0 + fl * 8.0;
        float x = lq.x * dens + fl * 7.3;
        float id = floor(x);
        float top = -wh.y + (0.1 + 0.2 * hash11(id * 1.7 + fl * 3.0)) * (1.0 - fl * 0.3) + fl * 0.015;
        float inX = smoothstep(0.06, 0.1, fract(x)) * smoothstep(0.94, 0.9, fract(x));
        float b = inX * smoothstep(top + aa, top - aa, lq.y);
        vec2 wg = vec2(fract(x) * 4.0, (lq.y + wh.y) * dens * 2.4);
        vec2 wid = floor(wg) + vec2(id * 5.0, fl * 50.0);
        float win = step(0.3, fract(wg.x)) * step(fract(wg.x), 0.7) * step(0.35, fract(wg.y)) * step(fract(wg.y), 0.75) * step(lq.y, top - 0.01);
        float lit = step(0.7, hash21(wid + floor(t * 0.08 + hash21(wid) * 5.0)));
        vec3 bc = uColB * (0.1 + 0.08 * fl) + vec3(0.01);
        sky = mix(sky, bc + vec3(1.0, 0.75, 0.42) * win * lit * 0.55, b);
    }
    // rain streaks, heavier when the music is louder
    float rainAmt = uBgDetail * (0.55 + 0.7 * uEnergy * uBgReact);
    vec2 rq = rot(0.12) * lq;
    float cx = floor(rq.x * 70.0);
    float hr = hash11(cx * 3.7);
    float y = fract(rq.y * 2.2 + t * (1.1 + hr) + hr * 9.0);
    float streak = smoothstep(0.35, 0.0, abs(fract(rq.x * 70.0) - 0.5)) * smoothstep(0.0, 0.04, y) * smoothstep(0.28, 0.04, y) * step(0.5, hr);
    sky += vec3(0.6, 0.7, 0.95) * streak * 0.3 * rainAmt;
    // a soft reflection on the glass
    sky += vec3(0.07, 0.06, 0.09) * smoothstep(0.035, 0.0, abs(lq.x + lq.y * 0.6 - 0.06));
    return sky;
}

vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float S = max(hs.x / 0.8889, hs.y / 0.5) * (1.0 + 0.3 * uBgScale);
    vec2 q = p / S;
    float aa = px() / S * 1.5;
    float t = uTime * (0.4 + 1.2 * uBgSpeed);
    float react = uBgReact;
    float deskY = -0.19;
    vec2 bulb = vec2(0.375, 0.068);
    float lampGlow = 0.85 + 0.35 * uBass * react;

    // ---- wall: faint striped wallpaper, warm light around the lamp
    vec3 col = mix(uColB * 0.42 + vec3(0.03, 0.02, 0.03), uColB * 0.24 + vec3(0.01), smoothstep(-0.2, 0.5, q.y));
    col *= 1.0 - 0.05 * (0.5 + 0.5 * sin(q.x * 140.0));
    vec2 lw = q - bulb;
    col += uColC * 0.3 * exp(-dot(lw, lw) * 8.0) * lampGlow;

    // ---- fairy lights across the top: they twinkle, and flash on the beats
    col = mix(col, vec3(0.015), smoothstep(0.0022 + aa, 0.0022 - aa, abs(q.y - lfWire(q.x))) * 0.85);
    float i0 = floor(q.x / 0.075 + 0.5);
    for (int k = -1; k <= 1; k++) {
        float i = i0 + float(k);
        float bx = i * 0.075;
        vec2 bp = vec2(bx, lfWire(bx) - 0.016);
        float d = length((q - bp) * vec2(1.0, 0.8));
        float beat = mod(i, 2.0) < 0.5 ? uBeatPulse : uKick;
        float on = (0.5 + 0.5 * sin(t * 1.3 + i * 1.7)) * (0.55 + 0.7 * beat * react);
        vec3 bc = pal(i * 0.37);
        col = mix(col, bc * (0.55 + on), smoothstep(0.009 + aa, 0.009 - aa, d));
        col += bc * exp(-d * 60.0) * 0.4 * on;
    }

    // ---- window with its frame and sill
    vec2 W = vec2(-0.27, 0.1);
    vec2 wh = vec2(0.255, 0.245);
    vec2 lq = q - W;
    float dGlass = lfRBox(lq, wh, 0.006);
    float dOuter = lfRBox(lq, wh + 0.022, 0.012);
    if (dGlass < 0.01) col = mix(col, lfOutside(lq, wh, t, aa), smoothstep(aa, -aa, dGlass));
    vec3 wood = vec3(0.13, 0.075, 0.05) + uColC * 0.04;
    float mull = min(abs(lq.x), abs(lq.y - 0.03)) - 0.0055;
    float frameM = max(smoothstep(aa, -aa, dOuter) - smoothstep(aa, -aa, dGlass), smoothstep(aa, -aa, mull) * smoothstep(aa, -aa, dGlass));
    col = mix(col, wood * (0.75 + 0.45 * smoothstep(-0.3, 0.3, lq.x)), frameM);
    float sill = lfRBox(q - vec2(W.x, W.y - wh.y - 0.034), vec2(wh.x + 0.045, 0.011), 0.003);
    col = mix(col, wood * 1.25 + uColC * 0.04, smoothstep(aa, -aa, sill));

    // ---- desk with wood grain and a pool of lamp light
    if (q.y < deskY) {
        float grain = 0.5 + 0.5 * sin(q.x * 26.0 + fbm3(q * vec2(2.0, 30.0)) * 6.0);
        vec3 dk = (vec3(0.2, 0.115, 0.07) + uColC * 0.02) * (0.86 + 0.14 * grain);
        dk *= 0.55 + 0.45 * smoothstep(-0.5, deskY, q.y);
        vec2 pool = (q - vec2(0.27, -0.25)) * vec2(1.0, 2.4);
        dk += uColC * 0.32 * exp(-dot(pool, pool) * 16.0) * lampGlow;
        col = dk;
    }
    col += vec3(0.3, 0.2, 0.13) * smoothstep(0.0035, 0.0, abs(q.y - deskY)) * 0.45;

    // ---- stereo: speakers pump on the kicks, a 5-band equaliser in the middle
    {
        vec2 sq = q - vec2(-0.6, deskY + 0.058);
        float m = smoothstep(aa, -aa, lfRBox(sq, vec2(0.12, 0.058), 0.012));
        col = mix(col, mix(vec3(0.07, 0.06, 0.08), uColA * 0.22, 0.25), m);
        col = mix(col, vec3(0.1), smoothstep(0.0025 + aa, 0.0025 - aa, lfSeg(q, vec2(-0.54, deskY + 0.11), vec2(-0.49, deskY + 0.19))));
        for (int s = 0; s < 2; s++) {
            vec2 sp = sq - vec2(s == 0 ? -0.077 : 0.077, -0.004);
            float r = 0.037 * (1.0 + 0.09 * uKick * react);
            float d = length(sp);
            col = mix(col, vec3(0.025), smoothstep(r + aa, r - aa, d) * m);
            col = mix(col, vec3(0.13), smoothstep(0.003 + aa, 0.003 - aa, abs(d - r * 0.62)) * m);
            col = mix(col, vec3(0.22), smoothstep(r * 0.22 + aa, r * 0.22 - aa, d) * m);
        }
        vec2 eq = sq + vec2(0.028, 0.034);
        if (eq.x > 0.0 && eq.x < 0.056 && eq.y > 0.0 && eq.y < 0.068) {
            float bi = floor(eq.x / 0.0112);
            float lv = bi < 0.5 ? uSub : bi < 1.5 ? uBass : bi < 2.5 ? uLowMid : bi < 3.5 ? uMid : uHigh;
            float fx = fract(eq.x / 0.0112);
            float bar = step(0.18, fx) * step(fx, 0.82) * step(eq.y, 0.006 + 0.058 * clamp(lv * react * 1.1, 0.0, 1.0));
            col = mix(vec3(0.02, 0.025, 0.03), pal(bi * 0.2) * 1.1, bar);
        }
    }

    // ---- a stack of books
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        vec2 bq = q - vec2(-0.39 + (hash11(fi * 4.1) - 0.5) * 0.02, deskY + 0.012 + fi * 0.024);
        float w = 0.075 - fi * 0.009;
        col = mix(col, mix(pal(fi * 0.31 + 0.1) * 0.45, vec3(0.08), 0.35), smoothstep(aa, -aa, lfRBox(bq, vec2(w, 0.011), 0.003)));
        col = mix(col, vec3(0.62, 0.57, 0.5), smoothstep(aa, -aa, lfRBox(bq - vec2(w - 0.009, 0.0), vec2(0.007, 0.008), 0.002)));
    }

    // ---- the cat by the window: tail sways with the beat, ears twitch on kicks
    {
        vec2 cq = q - vec2(-0.05, deskY);
        float body = lfEll(cq - vec2(0.0, 0.06), vec2(0.05, 0.062));
        float haunch = lfEll(cq - vec2(0.02, 0.034), vec2(0.046, 0.036));
        float head = length(cq - vec2(-0.012, 0.133)) - 0.034;
        vec2 e1 = rot(0.38 + uKick * react * 0.2) * (cq - vec2(-0.034, 0.15));
        float ear1 = max((abs(e1.x) * 1.3 + e1.y - 0.032) * 0.6, -e1.y - 0.004);
        vec2 e2 = rot(-0.34) * (cq - vec2(0.011, 0.153));
        float ear2 = max((abs(e2.x) * 1.3 + e2.y - 0.032) * 0.6, -e2.y - 0.004);
        float sway = 0.45 * sin(t * 1.2) + 0.3 * sin(uBeat * TAU) * react;
        vec2 t0 = vec2(0.045, 0.01);
        vec2 t1 = t0 + vec2(0.05, 0.008);
        vec2 t2 = t1 + rot(sway * 0.6) * vec2(0.022, 0.045);
        vec2 t3 = t2 + rot(sway) * vec2(-0.012, 0.04);
        float tail = min(min(lfSeg(cq, t0, t1), lfSeg(cq, t1, t2)), lfSeg(cq, t2, t3)) - 0.0085;
        float d = min(min(min(body, haunch), head), min(min(ear1, ear2), tail));
        float m = smoothstep(aa, -aa, d);
        col = mix(col, vec3(0.022, 0.018, 0.028), m);
        // moonlight rim on the window side
        col += mix(uColA, vec3(0.8, 0.85, 1.0), 0.5) * 0.3 * smoothstep(-0.007, 0.0, d) * m * smoothstep(0.03, -0.04, cq.x);
    }

    // ---- coffee mug with rising steam
    {
        vec2 mq = q - vec2(0.16, deskY + 0.042);
        float handle = max(abs(length(mq - vec2(0.034, 0.004)) - 0.018) - 0.006, 0.034 - mq.x);
        float d = min(lfRBox(mq, vec2(0.032, 0.042), 0.008), handle);
        vec3 mc = mix(uColA, vec3(0.92), 0.4) * 0.55;
        col = mix(col, mc * (0.65 + 0.55 * smoothstep(-0.03, 0.04, mq.x)), smoothstep(aa, -aa, d));
        col = mix(col, vec3(0.11, 0.065, 0.04), smoothstep(aa, -aa, lfEll(mq - vec2(0.0, 0.037), vec2(0.026, 0.0055))));
        vec2 sp = q - vec2(0.16, deskY + 0.085);
        if (sp.y > 0.0 && sp.y < 0.22 && abs(sp.x) < 0.08) {
            float stm = 0.0;
            for (int k = 0; k < 2; k++) {
                float fk = float(k);
                float x0 = (fk - 0.5) * 0.018 + sin(sp.y * 28.0 - t * 2.0 + fk * 2.0) * 0.012 * (0.3 + sp.y * 5.0);
                float w = 0.006 + sp.y * 0.05;
                float g = (sp.x - x0) / w;
                stm += exp(-g * g) * fbm3(vec2(sp.x * 30.0, sp.y * 12.0 - t * 1.4 + fk * 3.0));
            }
            col += vec3(0.95, 0.9, 0.85) * stm * 0.22 * smoothstep(0.0, 0.03, sp.y) * smoothstep(0.22, 0.05, sp.y);
        }
    }

    // ---- an open notebook and a pencil lying on the desk
    {
        vec2 nq = q - vec2(0.02, -0.33);
        nq.x *= 1.0 + nq.y * 1.6;
        float page = lfRBox(nq, vec2(0.13, 0.05), 0.006);
        float m = smoothstep(aa, -aa, page);
        vec3 paper = vec3(0.62, 0.57, 0.5) * (0.5 + 0.5 * exp(-dot(q - vec2(0.27, -0.27), q - vec2(0.27, -0.27)) * 6.0) * lampGlow);
        float lines = smoothstep(0.0012 + aa, 0.0, abs(fract((nq.y + 0.05) / 0.0125) - 0.5) * 0.0125 - 0.0) * step(0.008, abs(nq.x)) * step(abs(nq.y), 0.042);
        col = mix(col, paper * (1.0 - 0.18 * lines), m);
        col = mix(col, paper * 0.6, smoothstep(0.002 + aa, 0.002 - aa, abs(nq.x)) * m);
        vec2 pc = rot(-0.42) * (q - vec2(0.12, -0.36));
        col = mix(col, vec3(0.85, 0.6, 0.15) * (0.6 + 0.3 * lampGlow), smoothstep(aa, -aa, lfRBox(pc, vec2(0.065, 0.0045), 0.002)));
        col = mix(col, vec3(0.85, 0.45, 0.5), smoothstep(aa, -aa, lfRBox(pc - vec2(0.06, 0.0), vec2(0.008, 0.0045), 0.002)));
        col = mix(col, vec3(0.1), smoothstep(aa, -aa, length(pc + vec2(0.068, 0.0)) - 0.003));
    }

    // ---- desk lamp, its light cone and dust floating in it
    {
        vec2 base = vec2(0.5, deskY + 0.008);
        vec2 j1 = vec2(0.535, deskY + 0.17);
        vec2 j2 = vec2(0.43, 0.112);
        float arm = min(lfSeg(q, base + vec2(0.0, 0.008), j1), lfSeg(q, j1, j2)) - 0.0062;
        float head = lfRBox(rot(-0.55) * (q - vec2(0.4, 0.094)), vec2(0.05, 0.025), 0.012);
        float d = min(min(lfEll(q - base, vec2(0.065, 0.013)), arm), head);
        col = mix(col, mix(uColA, vec3(0.12), 0.62) * 0.65, smoothstep(aa, -aa, d));
        col += vec3(1.0, 0.75, 0.45) * smoothstep(0.004, 0.0, abs(length(q - j1) - 0.006)) * 0.3;
        vec2 dv = q - bulb;
        float cone = smoothstep(0.8, 0.97, dot(normalize(dv + 1e-5), normalize(vec2(-0.35, -1.0)))) * exp(-length(dv) * 2.2) * step(deskY, q.y);
        vec2 dg = q * 90.0 + vec2(t * 0.5, t * 0.2);
        vec2 did = floor(dg);
        float dust = step(0.9, hash21(did)) * smoothstep(0.22, 0.0, length(fract(dg) - 0.5 - (hash22(did) - 0.5) * 0.5)) * (0.5 + 0.5 * sin(t * 2.0 + hash21(did + 3.0) * 30.0));
        col += uColC * cone * (0.13 + dust * 0.9 * uBgDetail) * lampGlow;
        float bd = length(q - bulb);
        col += uColC * exp(-bd * 60.0) * 1.1 * lampGlow + vec3(1.0, 0.96, 0.88) * smoothstep(0.011, 0.0, bd) * 0.9;
    }

    // ---- a plant swaying a little
    {
        vec2 pq = q - vec2(0.72, deskY);
        float pot = max(abs(pq.x) - (0.03 + pq.y * 0.18), max(-pq.y, pq.y - 0.065));
        col = mix(col, vec3(0.32, 0.15, 0.09) * (0.7 + 0.5 * smoothstep(0.03, -0.03, pq.x)), smoothstep(aa, -aa, pot));
        vec2 top = vec2(0.0, 0.065);
        for (int i = 0; i < 6; i++) {
            float fi = float(i);
            float a = -0.95 + fi * 0.38 + sin(t * 0.8 + fi * 1.3) * 0.05 + uBass * react * 0.03 * sin(fi * 2.0);
            vec2 dir = vec2(sin(a), cos(a));
            vec2 lq2 = pq - top - dir * (0.05 + 0.012 * mod(fi, 2.0));
            vec2 rq2 = vec2(dot(lq2, vec2(dir.y, -dir.x)), dot(lq2, dir));
            float leaf = lfEll(rq2, vec2(0.016, 0.055 + 0.01 * mod(fi, 3.0)));
            vec3 lc = mix(vec3(0.1, 0.3, 0.16), uColA * 0.3, 0.15) * (0.75 + 0.35 * fract(fi * 0.37));
            col = mix(col, lc, smoothstep(aa, -aa, leaf));
        }
    }

    // ---- soft corners
    vec2 vq = q * vec2(0.85, 1.3);
    col *= 1.0 - 0.32 * smoothstep(0.45, 1.05, length(vq));
    return max(col, 0.0) * uBgBright;
}`,

    gradient: `
vec3 background(vec2 uv, vec2 p) {
    vec2 hs = halfSize();
    float t = uTime * (0.03 + 0.22 * uBgSpeed);
    float sc = mix(0.55, 1.5, uBgScale);
    vec2 c1 = vec2(sin(t * 0.7) * 0.55, cos(t * 0.45) * 0.35) * hs * sc;
    vec2 c2 = vec2(cos(t * 0.55 + 2.0) * 0.6, sin(t * 0.8 + 1.0) * 0.4) * hs * sc;
    float g1 = exp(-dot(p - c1, p - c1) * 2.2 / (sc * sc));
    float g2 = exp(-dot(p - c2, p - c2) * 2.2 / (sc * sc));
    vec3 col = mix(uColB * 0.05, uColB * 0.16, smoothstep(-hs.y, hs.y, p.y + p.x * 0.25));
    col += uColA * g1 * 0.3 + uColC * g2 * 0.26;
    col += (fbm3(p * 1.5 + vec2(t * 0.3, -t * 0.2)) - 0.5) * 0.08 * uBgDetail * (uColA + uColC) * 0.5;
    col *= 1.0 + uBgReact * (0.3 * uKick + 0.15 * uBass);
    col += (hash21(uv * uRes + fract(uTime * 7.0) * 61.0) - 0.5) / 160.0;
    return max(col, 0.0) * uBgBright;
}`,

    void: `
vec3 background(vec2 uv, vec2 p) {
    float r = length(p);
    vec3 col = mix(uColB * 0.22, vec3(0.0), smoothstep(0.0, 1.0, r));
    col += uColA * exp(-r * 5.0) * (0.08 + 0.35 * uBass + 0.25 * uKick);
    col += (fbm3(p * 4.0 + uMove * 0.05) - 0.5) * 0.04 * uBgDetail;
    return max(col, 0.0) * uBgBright;
}`,
};

export function backgroundShader(mode: BackgroundMode): string {
    return `${HEADER}${BG_UNIFORMS}${FX_FUNCS}${BACKGROUNDS[mode]}
void main() {
    vec2 p = centered(vUv);
    outColor = vec4(max(background(vUv, p), 0.0), 1.0);
}`;
}

export const OVERLAY_SHADER = `${HEADER}${BG_UNIFORMS}${FX_FUNCS}
uniform float uFireAmt;
uniform float uFireH;
uniform float uLaserAmt;
uniform float uSmokeAmt;
uniform float uRaysAmt;
uniform vec2 uRaysCenter;
uniform float uBoltAmt;
uniform float uBoltAge;
uniform float uBoltSeed;
uniform float uLeakAmt;

// Warm film light leaks that drift in from the edges and flare up on drops.
vec3 lightLeaks(vec2 p) {
    vec2 hs = halfSize();
    vec3 col = vec3(0.0);
    for (int i = 0; i < 3; i++) {
        float fi = float(i);
        float tt = uTime * (0.045 + 0.025 * fi) + fi * 2.1;
        vec2 c = vec2(sin(tt * 1.3 + fi * 1.7) * hs.x * 1.05, cos(tt * 0.9 + fi * 2.3) * hs.y * 1.1);
        vec2 d = (p - c) * vec2(0.55, 1.0);
        float g = exp(-dot(d, d) * 3.2);
        vec3 lc = mix(vec3(1.0, 0.42, 0.12), vec3(1.0, 0.18, 0.32), 0.5 + 0.5 * sin(fi * 2.3 + tt * 1.7));
        col += lc * g * (0.32 + 0.18 * sin(tt * 2.7 + fi));
    }
    return col * (1.0 + 0.7 * uDrop + 0.25 * uKick);
}

vec3 godRays(vec2 p) {
    vec2 d = p - uRaysCenter;
    float r = length(d);
    float a = atan(d.y, d.x);
    float rays = pow(0.5 + 0.5 * sin(a * 14.0 + uSpin * 0.5), 7.0) * 0.7
               + pow(0.5 + 0.5 * sin(a * 23.0 - uSpin * 0.35 + 1.7), 12.0) * 0.6;
    float haze = 0.55 + 0.45 * fbm3(vec2(a * 2.5, r * 3.0 - uTime * 0.4));
    float fall = exp(-r * 1.5) * smoothstep(0.03, 0.2, r);
    vec3 c = mix(pal(a / TAU + uTime * 0.02), vec3(1.0), 0.25);
    return c * rays * haze * fall * (0.3 + 0.7 * uKick + 0.4 * uDrop + 0.3 * uBuild);
}

float boltDist(vec2 p, float seed, float x0, float x1, float yTop, float yBot) {
    float t = clamp((yTop - p.y) / max(yTop - yBot, 1e-3), 0.0, 1.0);
    float xm = mix(x0, x1, t)
             + (fbm3(vec2(t * 6.0, seed * 7.13)) - 0.5) * 0.3
             + (vnoise(vec2(t * 48.0, seed * 3.1)) - 0.5) * 0.035;
    float inside = step(yBot, p.y) * step(p.y, yTop);
    return mix(1e3, abs(p.x - xm), inside);
}

vec3 lightning(vec2 p) {
    if (uBoltAge > 0.3) return vec3(0.0);
    vec2 hs = halfSize();
    float s = uBoltSeed;
    float x0 = (hash11(s) - 0.5) * hs.x * 1.5;
    float x1 = x0 + (hash11(s + 1.3) - 0.5) * hs.x * 0.9;
    float d = boltDist(p, s, x0, x1, hs.y + 0.05, -hs.y * 0.35);
    // a branch splitting off half way down
    float bx0 = mix(x0, x1, 0.45);
    float d2 = boltDist(p, s + 9.1, bx0, bx0 + (hash11(s + 4.2) - 0.5) * 0.7, hs.y * 0.1, -hs.y * 0.6);
    float core = exp(-d / 0.002) + 0.6 * exp(-d2 / 0.0015);
    float glow = exp(-d / 0.03) * 0.35 + exp(-d2 / 0.025) * 0.2;
    // always lit for the first frames of a strike, then it flickers
    float flick = uBoltAge < 0.05 ? 1.0 : step(0.3, hash11(floor(uBoltAge * 50.0) + s * 3.0));
    float fade = exp(-uBoltAge / 0.09);
    vec3 c = mix(vec3(0.75, 0.85, 1.0), uColA, 0.25);
    return c * ((core + glow) * flick + 0.06) * fade;
}

void main() {
    vec2 p = centered(vUv);
    vec3 col = vec3(0.0);
    if (uSmokeAmt > 0.001) col += smoke(p, uSmokeAmt);
    if (uRaysAmt > 0.001) col += godRays(p) * uRaysAmt;
    if (uLaserAmt > 0.001) col += lasers(p, 8.0, 1.3, uLaserAmt);
    if (uFireAmt > 0.001) col += fire(p, uFireH, uFireAmt);
    if (uBoltAmt > 0.001) col += lightning(p) * uBoltAmt;
    if (uLeakAmt > 0.001) col += lightLeaks(p) * uLeakAmt;
    outColor = vec4(col, 0.0);
}`;
