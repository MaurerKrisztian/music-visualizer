// CPU particle simulation, uploaded as instanced quads. Seeded RNG and fixed
// time steps keep exports deterministic.
//
// Instance layout (8 floats): x, y, size, alpha, dirX, dirY, stretch, colour.
// The colour value also carries the shape: colour + 10 * shape
// (0 = soft dot / streak, 1 = confetti rectangle, 2 = bubble, 3 = snowflake,
// 4 = heart, 5 = petal, 6 = music note).

import type { Features } from '../audio/features';
import { mulberry32 } from '../audio/dsp';
import type { Project } from '../project/types';

export const MAX_PARTICLES = 4000;
export const PARTICLE_STRIDE = 8;

const KIND_MODE = 0;
const KIND_SPARK = 1;

export class ParticleSystem {
    readonly data = new Float32Array(MAX_PARTICLES * PARTICLE_STRIDE);
    count = 0;
    private readonly x = new Float32Array(MAX_PARTICLES);
    private readonly y = new Float32Array(MAX_PARTICLES);
    private readonly vx = new Float32Array(MAX_PARTICLES);
    private readonly vy = new Float32Array(MAX_PARTICLES);
    private readonly life = new Float32Array(MAX_PARTICLES);
    private readonly maxLife = new Float32Array(MAX_PARTICLES);
    private readonly size = new Float32Array(MAX_PARTICLES);
    private readonly seed = new Float32Array(MAX_PARTICLES);
    private readonly colT = new Float32Array(MAX_PARTICLES);
    private readonly rot = new Float32Array(MAX_PARTICLES);
    private readonly spinV = new Float32Array(MAX_PARTICLES);
    private readonly kind = new Uint8Array(MAX_PARTICLES);
    /** per-mode extra value (depth for snow / rain / bubbles, blink rate for fireflies) */
    private readonly aux = new Float32Array(MAX_PARTICLES);
    private alive = 0;
    private rng = mulberry32(1);
    private mode = 'none';
    private spawnAcc = 0;
    private time = 0;
    private sphereRot = 0;
    /** rising / falling modes start with a field already spread over the frame */
    private prefilled = false;

    reset(seed = 1): void {
        this.rng = mulberry32(seed);
        this.alive = 0;
        this.spawnAcc = 0;
        this.time = 0;
        this.sphereRot = 0;
        this.prefilled = false;
        this.count = 0;
    }

    private spawn(kind = KIND_MODE): number {
        if (this.alive >= MAX_PARTICLES) return -1;
        const i = this.alive++;
        this.seed[i] = this.rng();
        this.colT[i] = this.rng();
        this.life[i] = 0;
        this.kind[i] = kind;
        this.rot[i] = 0;
        this.spinV[i] = 0;
        this.aux[i] = 0;
        return i;
    }

    private kill(i: number): void {
        const last = --this.alive;
        if (i === last) return;
        this.x[i] = this.x[last];
        this.y[i] = this.y[last];
        this.vx[i] = this.vx[last];
        this.vy[i] = this.vy[last];
        this.life[i] = this.life[last];
        this.maxLife[i] = this.maxLife[last];
        this.size[i] = this.size[last];
        this.seed[i] = this.seed[last];
        this.colT[i] = this.colT[last];
        this.rot[i] = this.rot[last];
        this.spinV[i] = this.spinV[last];
        this.kind[i] = this.kind[last];
        this.aux[i] = this.aux[last];
    }

    /** How many particles to spread over the frame on the first frame of a mode (0 afterwards). */
    private prefill(target: number): number {
        if (this.prefilled) return 0;
        this.prefilled = true;
        return Math.round(target * 0.45);
    }

    private modeCount(): number {
        let n = 0;
        for (let i = 0; i < this.alive; i++) if (this.kind[i] === KIND_MODE) n++;
        return n;
    }

    private spark(cx: number, cy: number, ringR: number, speed: number, life: number): void {
        const i = this.spawn(KIND_SPARK);
        if (i < 0) return;
        const rnd = this.rng;
        const a = rnd() * Math.PI * 2;
        this.x[i] = cx + Math.cos(a) * ringR;
        this.y[i] = cy + Math.sin(a) * ringR;
        const v = speed * (0.35 + rnd() * 0.9);
        this.vx[i] = Math.cos(a) * v;
        this.vy[i] = Math.sin(a) * v;
        this.size[i] = 0.0012 + rnd() * 0.0022;
        this.maxLife[i] = life * (0.6 + rnd() * 0.8);
    }

    private confetti(x: number, y: number, vx: number, vy: number): void {
        const i = this.spawn();
        if (i < 0) return;
        const rnd = this.rng;
        this.x[i] = x;
        this.y[i] = y;
        this.vx[i] = vx;
        this.vy[i] = vy;
        this.size[i] = 0.0065 + rnd() * 0.006;
        this.maxLife[i] = 5 + rnd() * 4;
        this.rot[i] = rnd() * Math.PI * 2;
        this.spinV[i] = (rnd() - 0.5) * 14;
    }

    /** 3D point sphere: each point's radius follows the spectrum band of its latitude. */
    private sphere(d: Float32Array, n: number, s: Project['particles'], f: Features, dt: number, cx: number, cy: number, ringR: number, kick: number, sizeMul: number): number {
        this.sphereRot += dt * (0.12 + 0.5 * s.speed) * (1 + kick * 2.5);
        const yaw = this.sphereRot;
        const pitch = 0.45 + 0.2 * Math.sin(this.time * 0.17);
        const cyw = Math.cos(yaw);
        const syw = Math.sin(yaw);
        const cp = Math.cos(pitch);
        const sp = Math.sin(pitch);
        const spec = f.spectrum;
        const bands = spec.length;
        const R = ringR * 1.6 * (1 + 0.1 * kick);
        const golden = Math.PI * (3 - Math.sqrt(5));
        const D = 3.2;
        for (let k = 0; k < n; k++) {
            const y0 = 1 - (2 * (k + 0.5)) / n;
            const rr = Math.sqrt(Math.max(0, 1 - y0 * y0));
            const th = k * golden;
            const lat = Math.abs(y0);
            const v = bands ? spec[Math.min(bands - 1, Math.floor(lat * (bands - 1)))] : 0;
            const disp = 1 + 0.55 * Math.pow(v, 1.4) + 0.03 * Math.sin(th * 3 + this.time * 2);
            const x = Math.cos(th) * rr * disp;
            const y = y0 * disp;
            const z = Math.sin(th) * rr * disp;
            // yaw around the vertical axis, then tilt towards the viewer
            const x1 = x * cyw + z * syw;
            const z1 = -x * syw + z * cyw;
            const y2 = y * cp - z1 * sp;
            const z2 = y * sp + z1 * cp;
            const persp = D / (D + z2);
            const front = Math.min(1, Math.max(0.08, 0.5 - z2 * 0.35));
            const o = k * 8;
            d[o] = cx + x1 * R * persp;
            d[o + 1] = cy + y2 * R * persp;
            d[o + 2] = (0.0016 + 0.0035 * v) * sizeMul * persp;
            d[o + 3] = s.opacity * front * (0.55 + 0.45 * v + 0.3 * kick);
            d[o + 4] = 1;
            d[o + 5] = 0;
            d[o + 6] = 0;
            d[o + 7] = lat;
        }
        return n;
    }

    update(
        dt: number,
        s: Project['particles'],
        f: Features,
        hsx: number,
        hsy: number,
        cx: number,
        cy: number,
        ringR: number,
        dyn: number,
    ): void {
        if (s.mode !== this.mode) {
            this.reset();
            this.mode = s.mode;
        }
        if (s.mode === 'none') {
            this.count = 0;
            return;
        }
        dt = Math.min(Math.max(dt, 0), 0.1);
        this.time += dt;
        const rnd = this.rng;
        const target = Math.min(MAX_PARTICLES - 400, Math.max(0, Math.round(s.count)));
        const speed = 0.25 + 1.5 * s.speed;
        const kick = f.kick * s.kickBoost * dyn;
        const sizeMul = 0.4 + 1.6 * s.size;

        // ---- spawning ------------------------------------------------------------------
        if (s.mode === 'warp' || s.mode === 'dust' || s.mode === 'orbit' || s.mode === 'snow' || s.mode === 'rain' || s.mode === 'fireflies') {
            const have = this.modeCount();
            let n = Math.min(target - have, Math.ceil(target * dt * 3) + 2);
            while (n-- > 0) {
                const i = this.spawn();
                if (i < 0) break;
                if (s.mode === 'warp') {
                    const a = rnd() * Math.PI * 2;
                    const r = 0.01 + rnd() * 0.12;
                    this.x[i] = cx + Math.cos(a) * r;
                    this.y[i] = cy + Math.sin(a) * r;
                    const v = 0.04 + rnd() * 0.08;
                    this.vx[i] = Math.cos(a) * v;
                    this.vy[i] = Math.sin(a) * v;
                    this.size[i] = 0.0012 + rnd() * 0.0025;
                    this.maxLife[i] = 1e9;
                } else if (s.mode === 'dust') {
                    this.x[i] = (rnd() * 2 - 1) * hsx;
                    this.y[i] = (rnd() * 2 - 1) * hsy;
                    const a = rnd() * Math.PI * 2;
                    const v = 0.004 + rnd() * 0.012;
                    this.vx[i] = Math.cos(a) * v;
                    this.vy[i] = Math.sin(a) * v;
                    this.size[i] = 0.002 + Math.pow(rnd(), 3) * 0.012;
                    this.maxLife[i] = 5 + rnd() * 8;
                } else if (s.mode === 'snow') {
                    // depth 0 = far (small, slow), 1 = near (big, fast)
                    const dep = rnd();
                    this.aux[i] = dep;
                    this.x[i] = (rnd() * 2 - 1) * hsx * 1.1;
                    this.y[i] = (rnd() * 2 - 1) * hsy * 1.1;
                    this.vx[i] = (rnd() - 0.5) * 0.01;
                    this.vy[i] = -(0.025 + 0.06 * dep);
                    this.size[i] = 0.0016 + dep * dep * 0.0045 + rnd() * 0.0008;
                    this.rot[i] = rnd() * Math.PI * 2;
                    this.spinV[i] = (rnd() - 0.5) * 0.8;
                    this.maxLife[i] = 1e9;
                } else if (s.mode === 'rain') {
                    const dep = rnd();
                    this.aux[i] = dep;
                    this.x[i] = (rnd() * 2 - 1) * hsx * 1.2;
                    this.y[i] = (rnd() * 2 - 1) * hsy * 1.1;
                    this.vy[i] = -(0.9 + 0.9 * dep);
                    this.vx[i] = this.vy[i] * 0.12;
                    this.size[i] = 0.0007 + 0.0009 * dep;
                    this.maxLife[i] = 1e9;
                } else if (s.mode === 'fireflies') {
                    this.aux[i] = rnd();
                    this.x[i] = (rnd() * 2 - 1) * hsx;
                    this.y[i] = (rnd() * 2 - 1) * hsy;
                    this.size[i] = 0.0016 + rnd() * 0.002;
                    this.maxLife[i] = 1e9;
                } else {
                    // orbit: vx = radius, vy = angle
                    this.vx[i] = ringR * (1.12 + Math.pow(rnd(), 1.5) * 1.9);
                    this.vy[i] = rnd() * Math.PI * 2;
                    this.spinV[i] = (0.25 + rnd() * 0.6) * (1.25 - (this.vx[i] / ringR - 1.12) * 0.3);
                    this.size[i] = 0.0012 + rnd() * 0.0026;
                    this.maxLife[i] = 1e9;
                }
            }
        } else if (s.mode === 'embers') {
            this.spawnAcc += (target / 4.5) * dt * (1 + kick * 1.5);
            while (this.spawnAcc >= 1) {
                this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                this.x[i] = (rnd() * 2 - 1) * hsx * 1.05;
                this.y[i] = -hsy - 0.02 - rnd() * 0.05;
                this.vx[i] = (rnd() - 0.5) * 0.03;
                this.vy[i] = 0.05 + rnd() * 0.12;
                this.size[i] = 0.0015 + rnd() * 0.0035;
                this.maxLife[i] = 3 + rnd() * 4;
            }
        } else if (s.mode === 'sparks') {
            this.spawnAcc += target * 0.15 * dt;
            let burst = f.kickHit > 0 ? Math.round(target * 0.22 * f.kickHit * (0.4 + 0.6 * s.kickBoost) * dyn) : 0;
            if (f.dropHit > 0) burst += Math.round(target * 0.6);
            while (this.spawnAcc >= 1 || burst > 0) {
                if (burst > 0) burst--;
                else this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                const a = rnd() * Math.PI * 2;
                this.x[i] = cx + Math.cos(a) * ringR;
                this.y[i] = cy + Math.sin(a) * ringR;
                const v = 0.15 + rnd() * 0.55;
                this.vx[i] = Math.cos(a) * v;
                this.vy[i] = Math.sin(a) * v;
                this.size[i] = 0.0012 + rnd() * 0.002;
                this.maxLife[i] = 0.5 + rnd() * 0.9;
            }
        } else if (s.mode === 'bubbles') {
            this.spawnAcc += (target / 7) * dt * (1 + kick);
            let fill = this.prefill(target);
            while (this.spawnAcc >= 1 || fill > 0) {
                const pre = fill > 0;
                if (pre) fill--;
                else this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                const dep = rnd();
                this.aux[i] = dep;
                this.x[i] = (rnd() * 2 - 1) * hsx;
                this.y[i] = pre ? (rnd() * 2 - 1) * hsy : -hsy - 0.03;
                this.vx[i] = 0;
                this.vy[i] = 0.03 + 0.06 * dep + rnd() * 0.02;
                this.size[i] = 0.004 + dep * dep * 0.011;
                this.maxLife[i] = 5 + rnd() * 9;
                if (pre) this.life[i] = rnd() * this.maxLife[i] * 0.6;
            }
        } else if (s.mode === 'petals') {
            this.spawnAcc += (target / 9) * dt;
            let fill = this.prefill(target);
            while (this.spawnAcc >= 1 || fill > 0) {
                const pre = fill > 0;
                if (pre) fill--;
                else this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                // mostly from the left half, the breeze carries them across
                this.x[i] = pre ? (rnd() * 2 - 1) * hsx * 1.1 : (rnd() * 2.4 - 1.4) * hsx;
                this.y[i] = pre ? (rnd() * 2 - 1) * hsy : hsy + 0.04;
                this.vx[i] = 0.03 + rnd() * 0.05;
                this.vy[i] = -0.03 - rnd() * 0.04;
                this.size[i] = 0.005 + rnd() * 0.005;
                this.maxLife[i] = 16;
                this.rot[i] = rnd() * Math.PI * 2;
                this.spinV[i] = (rnd() - 0.5) * 2.5;
            }
        } else if (s.mode === 'hearts') {
            this.spawnAcc += (target / 8) * dt * (1 + kick * 0.5);
            let fill = this.prefill(target);
            while (this.spawnAcc >= 1 || fill > 0) {
                const pre = fill > 0;
                if (pre) fill--;
                else this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                this.x[i] = (rnd() * 2 - 1) * hsx * 0.95;
                this.y[i] = pre ? (rnd() * 2 - 1) * hsy : -hsy - 0.03;
                this.vy[i] = 0.04 + rnd() * 0.05;
                this.size[i] = 0.006 + rnd() * 0.008;
                this.maxLife[i] = 8 + rnd() * 6;
                if (pre) this.life[i] = rnd() * this.maxLife[i] * 0.6;
            }
        } else if (s.mode === 'notes') {
            // a gentle trickle, plus a few notes popping off the ring on every kick
            this.spawnAcc += target * 0.06 * dt;
            let burst = f.kickHit > 0 ? Math.round(target * 0.04 * f.kickHit * (0.4 + 0.6 * s.kickBoost) * dyn) : 0;
            while (this.spawnAcc >= 1 || burst > 0) {
                if (burst > 0) burst--;
                else this.spawnAcc -= 1;
                const i = this.spawn();
                if (i < 0) break;
                const a = rnd() * Math.PI * 2;
                this.x[i] = cx + Math.cos(a) * ringR * 1.05;
                this.y[i] = cy + Math.sin(a) * ringR * 1.05;
                const v = 0.05 + rnd() * 0.08;
                this.vx[i] = Math.cos(a) * v;
                this.vy[i] = Math.sin(a) * v + 0.02;
                this.size[i] = 0.008 + rnd() * 0.007;
                this.maxLife[i] = 2.5 + rnd() * 2.5;
                this.rot[i] = (rnd() - 0.5) * 0.6;
                this.spinV[i] = (rnd() - 0.5) * 0.8;
            }
        } else if (s.mode === 'confetti') {
            // a light drizzle that grows with the intensity, cannons on every drop
            this.spawnAcc += target * 0.12 * dt * Math.pow(Math.max(0.1, f.intensity), 2);
            while (this.spawnAcc >= 1) {
                this.spawnAcc -= 1;
                this.confetti((rnd() * 2 - 1) * hsx, hsy + 0.03, (rnd() - 0.5) * 0.05, -0.04 - rnd() * 0.08);
            }
            if (f.dropHit > 0) {
                const n = Math.round(target * 0.9);
                for (let k = 0; k < n; k++) {
                    const side = k % 2 === 0 ? -1 : 1;
                    const sp = 0.9 + rnd() * 0.7;
                    const ang = Math.PI / 2 - side * (0.25 + rnd() * 0.35);
                    this.confetti(side * hsx * 0.92, -hsy - 0.02, Math.cos(ang) * sp, Math.sin(ang) * sp);
                }
            }
        }

        // drop burst for every mode
        if (s.dropBurst && f.dropHit > 0 && s.mode !== 'sparks') {
            const n = Math.round(120 + target * 0.25);
            for (let k = 0; k < n; k++) this.spark(cx, cy, ringR, 1.1, 1.2);
        }

        // ---- simulation + instance data ---------------------------------------------------
        const d = this.data;
        const t = this.time;
        let out = s.mode === 'sphere' ? this.sphere(d, Math.min(2500, Math.max(100, target)), s, f, dt, cx, cy, ringR, kick, sizeMul) : 0;
        for (let i = 0; i < this.alive; i++) {
            this.life[i] += dt;
            const life = this.life[i];
            if (life > this.maxLife[i]) {
                this.kill(i);
                i--;
                continue;
            }
            let alpha = s.opacity;
            let stretch = 0;
            let sz = this.size[i] * sizeMul;
            let dirX = this.vx[i];
            let dirY = this.vy[i];
            let shape = 0;
            const sd = this.seed[i];
            if (this.kind[i] === KIND_SPARK || s.mode === 'sparks') {
                const drag = Math.exp(-dt * 2.8);
                this.vx[i] *= drag;
                this.vy[i] = this.vy[i] * drag - 0.12 * dt;
                this.x[i] += this.vx[i] * dt * speed;
                this.y[i] += this.vy[i] * dt * speed;
                const k = life / this.maxLife[i];
                alpha *= 1 - k * k;
                stretch = Math.min(10, Math.hypot(this.vx[i], this.vy[i]) * speed * 14);
                dirX = this.vx[i];
                dirY = this.vy[i];
            } else if (s.mode === 'warp') {
                const dx = this.x[i] - cx;
                const dy = this.y[i] - cy;
                const r = Math.sqrt(dx * dx + dy * dy);
                const acc = 1 + dt * (0.9 + 2.5 * f.energy) * speed;
                this.vx[i] *= acc;
                this.vy[i] *= acc;
                const boost = 1 + kick * 3;
                this.x[i] += this.vx[i] * dt * speed * boost;
                this.y[i] += this.vy[i] * dt * speed * boost;
                const v = Math.hypot(this.vx[i], this.vy[i]);
                stretch = Math.min(14, v * speed * boost * 9);
                sz *= 1 + r * 2.5;
                alpha *= Math.min(1, Math.max(0, (r - 0.03) / 0.15));
                dirX = this.vx[i];
                dirY = this.vy[i];
                if (Math.abs(this.x[i]) > hsx + 0.1 || Math.abs(this.y[i]) > hsy + 0.1) {
                    this.kill(i);
                    i--;
                    continue;
                }
            } else if (s.mode === 'embers') {
                this.vx[i] += Math.sin(t * 1.3 + sd * 40) * 0.05 * dt;
                const boost = 1 + kick * 2;
                this.x[i] += this.vx[i] * dt * speed * boost;
                this.y[i] += this.vy[i] * dt * speed * boost;
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, life * 2) * (1 - k) * (0.65 + 0.35 * Math.sin(t * 18 + sd * 90));
                stretch = Math.min(3, this.vy[i] * boost * 6);
                dirX = this.vx[i];
                dirY = this.vy[i];
            } else if (s.mode === 'dust') {
                this.x[i] += this.vx[i] * dt * speed * (1 + kick);
                this.y[i] += this.vy[i] * dt * speed * (1 + kick);
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, life / 1.5) * Math.min(1, (1 - k) * 3) * (0.45 + 0.35 * f.energy + 0.6 * kick);
                if (this.x[i] > hsx + 0.05) this.x[i] = -hsx - 0.05;
                if (this.x[i] < -hsx - 0.05) this.x[i] = hsx + 0.05;
                if (this.y[i] > hsy + 0.05) this.y[i] = -hsy - 0.05;
                if (this.y[i] < -hsy - 0.05) this.y[i] = hsy + 0.05;
            } else if (s.mode === 'orbit') {
                const radius = this.vx[i];
                const w = this.spinV[i] * speed * (1 + kick * 3.5 + f.energy * 0.6);
                this.vy[i] += w * dt;
                const wob = 1 + 0.05 * Math.sin(t * 1.7 + sd * 30) + 0.06 * kick;
                const a = this.vy[i];
                this.x[i] = cx + Math.cos(a) * radius * wob;
                this.y[i] = cy + Math.sin(a) * radius * wob;
                dirX = -Math.sin(a);
                dirY = Math.cos(a);
                stretch = Math.min(9, w * radius * 26);
                alpha *= Math.min(1, life * 1.5) * (0.55 + 0.45 * Math.sin(t * 3 + sd * 50));
            } else if (s.mode === 'snow') {
                const dep = this.aux[i];
                const sway = Math.sin(t * (0.6 + sd) + sd * 40) * (0.012 + 0.02 * dep);
                const gust = 1 + kick * 0.8;
                this.x[i] += (this.vx[i] + sway) * dt * speed * gust;
                this.y[i] += this.vy[i] * dt * speed * gust;
                this.rot[i] += this.spinV[i] * dt;
                if (this.y[i] < -hsy - 0.05) {
                    this.y[i] = hsy + 0.05;
                    this.x[i] = (rnd() * 2 - 1) * hsx * 1.1;
                }
                if (this.x[i] > hsx + 0.06) this.x[i] = -hsx - 0.06;
                if (this.x[i] < -hsx - 0.06) this.x[i] = hsx + 0.06;
                alpha *= (0.35 + 0.65 * dep) * Math.min(1, life * 1.5);
                dirX = Math.cos(this.rot[i]);
                dirY = Math.sin(this.rot[i]);
                // near flakes are drawn as crystals, far ones as soft dots
                if (dep > 0.55) {
                    shape = 3;
                    sz *= 2.4;
                }
            } else if (s.mode === 'rain') {
                const dep = this.aux[i];
                this.x[i] += this.vx[i] * dt * speed;
                this.y[i] += this.vy[i] * dt * speed;
                if (this.y[i] < -hsy - 0.1) {
                    this.y[i] = hsy + 0.1 + rnd() * 0.1;
                    this.x[i] = (rnd() * 2 - 1) * hsx * 1.2 + 0.1;
                }
                if (this.x[i] < -hsx - 0.15) this.x[i] += 2 * hsx + 0.3;
                alpha *= 0.25 + 0.45 * dep;
                stretch = 8 + 10 * dep;
                dirX = this.vx[i];
                dirY = this.vy[i];
            } else if (s.mode === 'fireflies') {
                const a = sd * 40 + t * (0.25 + 0.3 * sd) + Math.sin(t * 0.7 + sd * 20) * 1.5;
                const v = (0.012 + 0.02 * sd) * dt * speed * (1 + kick);
                this.x[i] += Math.cos(a) * v;
                this.y[i] += Math.sin(a) * v + 0.003 * dt;
                if (this.x[i] > hsx + 0.05) this.x[i] = -hsx - 0.05;
                if (this.x[i] < -hsx - 0.05) this.x[i] = hsx + 0.05;
                if (this.y[i] > hsy + 0.05) this.y[i] = -hsy - 0.05;
                if (this.y[i] < -hsy - 0.05) this.y[i] = hsy + 0.05;
                const blink = Math.pow(0.5 + 0.5 * Math.sin(t * (0.8 + 1.6 * this.aux[i]) + sd * 60), 3);
                alpha *= Math.min(1, life) * (0.15 + 0.85 * blink) * (0.6 + 0.4 * f.energy + 0.6 * kick);
                sz *= 1 + 0.6 * blink;
            } else if (s.mode === 'bubbles') {
                this.x[i] += Math.sin(t * 1.8 + sd * 30) * 0.015 * dt * speed;
                this.y[i] += this.vy[i] * dt * speed * (1 + kick * 0.8);
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, life * 2) * (k > 0.92 ? (1 - k) / 0.08 : 1) * (0.5 + 0.5 * this.aux[i]);
                sz *= 1 + 0.08 * Math.sin(t * 5 + sd * 20) + 0.15 * kick;
                shape = 2;
                if (this.y[i] > hsy + 0.05) {
                    this.kill(i);
                    i--;
                    continue;
                }
            } else if (s.mode === 'petals') {
                const flutter = Math.sin(t * (1.2 + sd) + sd * 20);
                this.x[i] += (this.vx[i] + flutter * 0.02) * dt * speed * (1 + kick * 0.5);
                this.y[i] += (this.vy[i] + Math.cos(t * 1.7 + sd * 11) * 0.01) * dt * speed;
                this.rot[i] += this.spinV[i] * dt;
                alpha *= Math.min(1, life * 1.5);
                dirX = Math.cos(this.rot[i]);
                dirY = Math.sin(this.rot[i]);
                stretch = 0.35 + 0.65 * Math.abs(Math.cos(t * (1.5 + sd * 2) + sd * 10));
                shape = 5;
                if (this.y[i] < -hsy - 0.06 || this.x[i] > hsx + 0.06) {
                    this.kill(i);
                    i--;
                    continue;
                }
            } else if (s.mode === 'hearts') {
                const sway = Math.sin(t * 1.3 + sd * 25);
                this.x[i] += sway * 0.02 * dt * speed;
                this.y[i] += this.vy[i] * dt * speed;
                const tilt = sway * 0.35;
                dirX = Math.cos(tilt);
                dirY = Math.sin(tilt);
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, life * 1.5) * Math.min(1, (1 - k) * 4);
                sz *= 1 + 0.3 * kick + 0.06 * Math.sin(t * 6 + sd * 9);
                shape = 4;
                if (this.y[i] > hsy + 0.06) {
                    this.kill(i);
                    i--;
                    continue;
                }
            } else if (s.mode === 'notes') {
                const drag = Math.exp(-dt * 0.6);
                this.vx[i] *= drag;
                this.vy[i] = this.vy[i] * drag + 0.01 * dt;
                this.x[i] += this.vx[i] * dt * speed;
                this.y[i] += this.vy[i] * dt * speed;
                this.rot[i] += this.spinV[i] * dt * 0.5;
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, life * 3) * (1 - k * k);
                const ang = this.rot[i] + Math.sin(t * 2 + sd * 10) * 0.15;
                dirX = Math.cos(ang);
                dirY = Math.sin(ang);
                sz *= 1 + 0.2 * kick;
                shape = 6;
            } else if (s.mode === 'confetti') {
                const drag = Math.exp(-dt * 1.6);
                this.vx[i] = this.vx[i] * drag + Math.sin(t * 2.2 + sd * 20) * 0.06 * dt;
                this.vy[i] = this.vy[i] * drag - 0.55 * dt;
                // terminal velocity like real paper
                if (this.vy[i] < -0.16) this.vy[i] = -0.16 + (this.vy[i] + 0.16) * 0.8;
                this.x[i] += this.vx[i] * dt;
                this.y[i] += this.vy[i] * dt;
                this.rot[i] += this.spinV[i] * dt;
                const k = life / this.maxLife[i];
                alpha *= Math.min(1, (1 - k) * 4);
                dirX = Math.cos(this.rot[i]);
                dirY = Math.sin(this.rot[i]);
                stretch = Math.abs(Math.cos(t * (3 + sd * 5) + sd * 20));
                shape = 1;
                if (this.y[i] < -hsy - 0.1) {
                    this.kill(i);
                    i--;
                    continue;
                }
            }
            if (out >= MAX_PARTICLES) continue;
            const o = out * 8;
            d[o] = this.x[i];
            d[o + 1] = this.y[i];
            d[o + 2] = sz;
            d[o + 3] = alpha;
            d[o + 4] = dirX;
            d[o + 5] = dirY;
            d[o + 6] = stretch;
            d[o + 7] = this.colT[i] + shape * 10;
            out++;
        }
        this.count = out;
    }
}
