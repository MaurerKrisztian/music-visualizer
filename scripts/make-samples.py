"""Synthesises the extra sample tracks (original, procedurally generated, free to
ship with the app):

  lofi   82 BPM lo-fi beat: e-piano chords, swung dusty drums, soft bass,
         vinyl crackle and tape wobble; intro, beat, a calmer part, beat, outro.
  house  122 BPM house track: four-on-the-floor, chord stabs, off-beat bass,
         breakdown, build-up with a snare roll and riser, drop.

Usage: python3 scripts/make-samples.py lofi|house out.mp3
(needs numpy and ffmpeg with libmp3lame)
"""
import os
import subprocess
import sys
import tempfile
import wave

import numpy as np

sr = 44100
rng = np.random.default_rng(11)


# ---------------------------------------------------------------- helpers

def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, fc, order=4):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    X *= 1 / np.sqrt(1 + (f / fc) ** order)
    return np.fft.irfft(X, len(x))


def hp(x, fc, order=4):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    X *= 1 / np.sqrt(1 + (fc / np.maximum(f, 1e-3)) ** order)
    return np.fft.irfft(X, len(x))


def bp(x, lo, hi):
    return hp(lp(x, hi), lo)


def env_ar(n, att, rel_start, rel):
    t = np.arange(n) / sr
    a = np.minimum(1.0, t / max(att, 1e-4))
    r = np.where(t > rel_start, np.exp(-(t - rel_start) / rel), 1.0)
    return a * r


def reverb(x, seconds=2.0, damp=5000, seed=1):
    """Convolution with decaying, filtered noise (a small room / plate)."""
    r = np.random.default_rng(seed)
    n = int(seconds * sr)
    t = np.arange(n) / sr
    ir = r.standard_normal(n) * np.exp(-t / (seconds / 6.9))
    ir = lp(ir, damp)
    ir[: int(0.012 * sr)] *= np.linspace(0, 1, int(0.012 * sr))
    ir /= np.sqrt(np.sum(ir ** 2))
    m = len(x) + n - 1
    nfft = 1 << (m - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(ir, nfft), nfft)[: len(x)]
    return y


class Bus:
    """A stereo track with sample-accurate placement."""

    def __init__(self, n):
        self.L = np.zeros(n)
        self.R = np.zeros(n)

    def add(self, sig, t0, gain=1.0, pan=0.0):
        self.add_st(sig, sig, t0, gain, pan)

    def add_st(self, l, r, t0, gain=1.0, pan=0.0):
        i = int(round(t0 * sr))
        N = len(self.L)
        if i >= N:
            return
        n = min(len(l), N - i)
        a = (pan + 1) * np.pi / 4
        self.L[i:i + n] += l[:n] * gain * np.cos(a) * 1.4142
        self.R[i:i + n] += r[:n] * gain * np.sin(a) * 1.4142


def sidechain(n, hits, depth, release):
    g = np.ones(n)
    for tk, s in hits:
        i = int(tk * sr)
        k = min(int(0.6 * sr), n - i)
        if k <= 0:
            continue
        seg = np.arange(k) / sr
        g[i:i + k] = np.minimum(g[i:i + k], 1 - depth * s * np.exp(-seg / release))
    return g


def master(L, R, drive=1.2, peak=0.8):
    L = lp(hp(L, 28), 16500)
    R = lp(hp(R, 28), 16500)
    m = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9)
    L = np.tanh(L / m * drive) / np.tanh(drive)
    R = np.tanh(R / m * drive) / np.tanh(drive)
    m = max(np.max(np.abs(L)), np.max(np.abs(R)), 1e-9)
    return L / m * peak, R / m * peak


def encode(path, L, R, kbps):
    tmp = tempfile.NamedTemporaryFile(suffix=".wav", delete=False)
    tmp.close()
    data = np.stack([L, R], axis=1)
    pcm = (np.clip(data, -1, 1) * 32767).astype("<i2")
    with wave.open(tmp.name, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(sr)
        w.writeframes(pcm.tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp.name, "-codec:a", "libmp3lame", "-b:a", f"{kbps}k", path], check=True)
    os.unlink(tmp.name)


def decoded_peak(path):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", path, "-f", "f32le", "-"], check=True, capture_output=True).stdout
    return float(np.max(np.abs(np.frombuffer(raw, dtype="<f4"))))


def write_mp3(path, L, R, kbps=128):
    # MP3 can overshoot the original peaks: re-encode quieter until it stays below -1 dBFS
    for _ in range(4):
        encode(path, L, R, kbps)
        p = decoded_peak(path)
        if p <= 0.9:
            break
        L = L * 0.88 / p
        R = R * 0.88 / p


# ---------------------------------------------------------------- instruments

def epiano(freq, dur, vel=0.8):
    """FM electric piano: a bell-like attack that mellows, with autopan tremolo."""
    n = int((dur + 1.0) * sr)
    t = np.arange(n) / sr
    index = 1.6 * vel * np.exp(-t / 0.3) + 0.22
    car = np.sin(2 * np.pi * freq * t + index * np.sin(2 * np.pi * freq * t))
    tine = np.sin(2 * np.pi * freq * 13.9 * t) * np.exp(-t / 0.018) * 0.07 * vel
    amp = np.exp(-t / 1.7) * (1 - np.exp(-t / 0.002))
    rel = np.where(t > dur, np.exp(-(t - dur) / 0.16), 1.0)
    x = (car * amp + tine) * rel * 0.22 * vel
    ph = 2 * np.pi * 4.2 * t
    return x * (1 + 0.16 * np.sin(ph)), x * (1 + 0.16 * np.sin(ph + np.pi))


def soft_bass(freq, dur, gain=0.55):
    n = int((dur + 0.08) * sr)
    t = np.arange(n) / sr
    x = np.sin(2 * np.pi * freq * t) + 0.22 * np.sin(4 * np.pi * freq * t)
    e = (1 - np.exp(-t / 0.008)) * np.exp(-t / 1.4) * np.where(t > dur, np.exp(-(t - dur) / 0.03), 1.0)
    return np.tanh(x * e * 1.3) * gain


def lofi_kick():
    n = int(0.42 * sr)
    t = np.arange(n) / sr
    f = 47 + 85 * np.exp(-t / 0.035)
    x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t / 0.25) * (1 - np.exp(-t / 0.0015))
    x += lp(rng.standard_normal(n), 2500) * np.exp(-t / 0.004) * 0.12
    return np.tanh(x * 1.7) * 0.85


def lofi_snare():
    n = int(0.38 * sr)
    t = np.arange(n) / sr
    body = np.sin(2 * np.pi * 180 * t) * np.exp(-t / 0.045) * 0.45
    nz = bp(rng.standard_normal(n), 1200, 5500) * np.exp(-t / 0.1)
    return (body + nz * 0.6) * 0.75


def hat(open_=False, gain=0.2):
    n = int((0.3 if open_ else 0.08) * sr)
    t = np.arange(n) / sr
    return hp(rng.standard_normal(n), 7500) * np.exp(-t / (0.12 if open_ else 0.018)) * gain


def house_kick():
    n = int(0.4 * sr)
    t = np.arange(n) / sr
    f = 48 + 120 * np.exp(-t / 0.028) + 500 * np.exp(-t / 0.0025)
    x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t / 0.3)
    x = np.tanh(x * 2.2) * 0.95
    x += rng.standard_normal(n) * np.exp(-t / 0.0015) * 0.25
    k = int(0.01 * sr)
    x[-k:] *= np.linspace(1, 0, k)
    return x


def clap():
    n = int(0.3 * sr)
    t = np.arange(n) / sr
    e = np.zeros(n)
    for d in (0.0, 0.009, 0.018):
        e += np.where(t >= d, np.exp(-(t - d) / 0.011), 0)
    e += np.exp(-t / 0.09) * 0.45
    return bp(rng.standard_normal(n), 900, 4000) * e * 0.38


def snare_hit(gain):
    n = int(0.16 * sr)
    t = np.arange(n) / sr
    body = np.sin(2 * np.pi * 200 * t) * np.exp(-t / 0.035)
    nz = hp(rng.standard_normal(n), 1500) * np.exp(-t / 0.05)
    return (body * 0.45 + nz * 0.6) * gain


def saws(freq, dur, voices=3, detune=0.12):
    n = int(dur * sr)
    t = np.arange(n) / sr
    l = np.zeros(n)
    r = np.zeros(n)
    for v in range(voices):
        k = (v - (voices - 1) / 2) / max(1, (voices - 1) / 2)
        f = freq * 2 ** (detune * k / 12)
        s = 2 * ((t * f + rng.random()) % 1.0) - 1
        l += s * (0.6 - 0.35 * k)
        r += s * (0.6 + 0.35 * k)
    return l / voices, r / voices


def stab(chord, dur, cutoff):
    n = int((dur + 0.25) * sr)
    l = np.zeros(n)
    r = np.zeros(n)
    for m in chord:
        a, b = saws(hz(m), dur + 0.25, 2, 0.1)
        l += a
        r += b
    t = np.arange(n) / sr
    e = (1 - np.exp(-t / 0.003)) * np.exp(-t / 0.22)
    return lp(l * e, cutoff) * 0.22, lp(r * e, cutoff) * 0.22


def pad(chord, dur, cutoff, att=0.4):
    n = int((dur + 0.8) * sr)
    l = np.zeros(n)
    r = np.zeros(n)
    for m in chord:
        a, b = saws(hz(m), dur + 0.8, 3, 0.16)
        l += a
        r += b
    e = env_ar(n, att, dur, 0.5)
    return lp(l * e, cutoff) * 0.12, lp(r * e, cutoff) * 0.12


def house_bass(freq, dur):
    n = int(dur * sr)
    t = np.arange(n) / sr
    s = 2 * ((t * freq) % 1.0) - 1
    e = (1 - np.exp(-t / 0.004)) * np.exp(-t / 0.18)
    x = lp(s * e, 380) * 0.8 + np.sin(2 * np.pi * freq * t) * e * 0.5
    k = int(0.006 * sr)
    x[-k:] *= np.linspace(1, 0, k)
    return np.tanh(x * 1.4) * 0.55


def pluck(freq, dur):
    n = int((dur + 0.3) * sr)
    t = np.arange(n) / sr
    a, b = saws(freq, dur + 0.3, 2, 0.08)
    e = (1 - np.exp(-t / 0.002)) * np.exp(-t / 0.16)
    return lp(a * e, 3200) * 0.3, lp(b * e, 3200) * 0.3


# ---------------------------------------------------------------- lo-fi

def make_lofi():
    bpm = 82.0
    beat = 60 / bpm
    bar = beat * 4
    six = beat / 4
    sections = [("intro", 4), ("beat", 8), ("calm", 4), ("beat2", 6), ("outro", 2)]
    total = sum(b for _, b in sections)
    N = int((total * bar + 2.5) * sr)
    drums = Bus(N)
    keys = Bus(N)
    bass = Bus(N)
    # Dm9 - G13 - Cmaj9 - Am9 (rootless voicings) over D G C A
    chords = [[53, 57, 60, 64], [53, 59, 64, 69], [52, 55, 59, 62], [55, 60, 64, 71]]
    roots = [38, 43, 36, 45]
    melody = [(0, 76, 1.5), (1.5, 74, 0.5), (2, 72, 1), (3, 69, 1), (4.5, 72, 0.5), (5, 74, 1), (6, 76, 0.75), (6.75, 79, 1.25)]
    K = lofi_kick()
    S = lofi_snare()
    kicks = []
    t_bar = 0.0
    swing = 0.07 * beat  # late off-beat eighths

    def st(s):  # 16th step to seconds, with a lazy 8th swing
        return s * six + (swing if s % 4 == 2 else 0.0)

    for name, bars in sections:
        for b in range(bars):
            t0 = t_bar + b * bar
            ci = b % 4
            ch = chords[ci]
            # e-piano comping: a long chord on 1, a lighter one on the "and" of 3
            soft = name in ("intro", "outro")
            for m in ch:
                vel = 0.55 if soft else 0.7
                l, r = epiano(hz(m), beat * 2.4, vel * (0.85 + 0.15 * rng.random()))
                keys.add_st(l, r, t0 + rng.random() * 0.012)
                l, r = epiano(hz(m), beat * 1.2, vel * 0.55)
                keys.add_st(l, r, t0 + st(10) + rng.random() * 0.012)
            if name in ("beat", "calm", "beat2"):
                bass.add(soft_bass(hz(roots[ci]), beat * 2.6), t0)
                bass.add(soft_bass(hz(roots[ci] + (7 if b % 2 else 12)), beat * 0.9, 0.4), t0 + st(10))
            if name in ("calm", "beat2") or (name == "beat" and b >= 4):
                half = b % 2
                for (o, m, ln) in melody:
                    if (o < 4) == (half == 0):
                        oo = o if half == 0 else o - 4
                        l, r = epiano(hz(m), ln * beat * 0.9, 0.5)
                        keys.add_st(l, r, t0 + oo * beat, 0.8)
            if name in ("beat", "beat2"):
                for s in (0, 7, 10):
                    if s == 7 and b % 2 == 0:
                        continue
                    drums.add(K, t0 + st(s), 1.0 if s == 0 else 0.8)
                    kicks.append((t0 + st(s), 1.0))
                for s in (4, 12):
                    drums.add(S, t0 + st(s) + 0.012, 0.9, 0.05)
                if b % 4 == 3:
                    drums.add(S, t0 + st(15), 0.25, 0.05)
            if name in ("beat", "calm", "beat2"):
                for s in range(0, 16, 2):
                    drums.add(hat(gain=0.16 if s % 4 else 0.22), t0 + st(s), 1.0, 0.25)
        t_bar += bars * bar

    # keys: warm, a little ducked by the kick, filtered open during the intro
    duck = sidechain(N, kicks, 0.25, 0.15)
    t = np.arange(N) / sr
    intro_end = 4 * bar
    open_ = np.clip(t / intro_end, 0, 1)
    kl = lp(keys.L, 5000) * duck
    kr = lp(keys.R, 5000) * duck
    dark_l = lp(keys.L, 900) * duck
    dark_r = lp(keys.R, 900) * duck
    kl = dark_l * (1 - open_) + kl * open_
    kr = dark_r * (1 - open_) + kr * open_
    kl += reverb(kl, 1.8, 4000, 1) * 0.3
    kr += reverb(kr, 1.8, 4000, 2) * 0.3
    dl = lp(drums.L, 7000)
    dr = lp(drums.R, 7000)
    dl += reverb(dl, 0.9, 3000, 3) * 0.12
    dr += reverb(dr, 0.9, 3000, 4) * 0.12
    L = kl + dl + bass.L
    R = kr + dr + bass.R

    # tape wobble: a slow drift plus a little flutter
    warp = t + 0.0018 * np.sin(2 * np.pi * 0.45 * t) + 0.0004 * np.sin(2 * np.pi * 5.7 * t)
    L = np.interp(warp, t, L)
    R = np.interp(warp, t, R)

    # vinyl: hiss and crackle
    hiss = lp(rng.standard_normal(N), 6000) * 0.006
    crackle = np.zeros(N)
    pops = rng.random(N) < 14 / sr
    crackle[pops] = rng.standard_normal(int(pops.sum())) * 0.25
    crackle = hp(lp(crackle, 5000), 900)
    L += hiss + crackle
    R += hiss + np.roll(crackle, 37)

    # fade out at the end
    fade_start = (total - 2) * bar
    f = np.clip(1 - (t - fade_start) / (2 * bar + 1.5), 0, 1)
    L *= f
    R *= f
    return master(lp(L, 9000), lp(R, 9000), drive=1.9)


# ---------------------------------------------------------------- house

def make_house():
    bpm = 122.0
    beat = 60 / bpm
    bar = beat * 4
    sections = [("intro", 4), ("groove", 8), ("break", 4), ("build", 4), ("drop", 12), ("outro", 2)]
    total = sum(b for _, b in sections)
    N = int((total * bar + 2.0) * sr)
    drums = Bus(N)
    music = Bus(N)
    fx = Bus(N)
    chords = [[57, 60, 64, 67], [53, 57, 60, 64], [55, 60, 64, 67], [55, 59, 62, 67]]  # Am7 Fmaj7 C/G G
    roots = [45, 41, 48, 43]
    hook = [(0.5, 76), (1, 79), (1.5, 81), (2.5, 79), (3, 76), (3.5, 74), (4.5, 72), (5, 74), (5.5, 76), (6.5, 72), (7, 69)]
    K = house_kick()
    C = clap()
    kicks = []
    t_bar = 0.0
    for name, bars in sections:
        for b in range(bars):
            t0 = t_bar + b * bar
            ci = b % 4
            ch = chords[ci]
            prog = (b + 0.5) / bars
            four = name in ("intro", "groove", "drop", "outro")
            if four:
                for q in range(4):
                    drums.add(K, t0 + q * beat)
                    kicks.append((t0 + q * beat, 1.0))
            if name in ("groove", "drop") or (name == "intro" and b >= 2):
                for q in (1, 3):
                    drums.add(C, t0 + q * beat, 0.75, 0.08)
            if name != "break":
                for s in range(16):
                    if s % 4 == 2:
                        drums.add(hat(True, 0.085), t0 + s * beat / 4, 1.0, -0.2)
                    elif name in ("groove", "drop", "build"):
                        drums.add(hat(False, 0.045 + 0.03 * (s % 2 == 0)), t0 + s * beat / 4, 1.0, 0.3)
            if name in ("groove", "drop"):
                for e in range(4):
                    music.add(house_bass(hz(roots[ci]), beat * 0.42), t0 + (e + 0.5) * beat, 1.0)
                cut = 1800 if name == "groove" else 3200
                for o in (0.5, 1.75, 2.5):
                    l, r = stab(ch, beat * 0.4, cut)
                    music.add_st(l, r, t0 + o * beat)
            if name in ("break", "drop"):
                l, r = pad(ch, bar, 1400 if name == "break" else 2400, att=0.5 if name == "break" else 0.15)
                music.add_st(l, r, t0, 0.9 if name == "break" else 0.6)
            if name == "break":
                l, r = stab(ch, beat * 0.4, 700 + 500 * prog)
                for o in (0.5, 1.75, 2.5):
                    music.add_st(l, r, t0 + o * beat, 0.7)
            if name == "build":
                div = 2 if b < 2 else (4 if b == 2 else 8)
                for s in range(4 * div):
                    drums.add(snare_hit(0.25 + 0.55 * (b + s / (4 * div)) / bars), t0 + s * beat / div, 1.0, 0.05)
                l, r = pad(ch, bar, 900 + 2800 * prog, att=0.05)
                music.add_st(l, r, t0, 0.7)
                n = int(bar * sr)
                tr = np.arange(n) / sr
                ramp = ((b + tr / bar) / bars) ** 2
                riser = hp(rng.standard_normal(n), 1500 + 5000 * (b / bars)) * ramp * 0.14
                fx.add(riser, t0)
            if name == "drop" and b >= 4:
                half = b % 2
                for (o, m) in hook:
                    if (o < 4) == (half == 0):
                        l, r = pluck(hz(m), beat * 0.45)
                        music.add_st(l, r, t0 + (o if half == 0 else o - 4) * beat, 0.8)
        t_bar += bars * bar
    # the drop starts with a crash-like noise hit
    drop_t = sum(b for n_, b in sections[:4]) * bar
    n = int(2.5 * sr)
    tc = np.arange(n) / sr
    fx.add(hp(rng.standard_normal(n), 5000) * np.exp(-tc / 0.7) * 0.15, drop_t)

    pump = sidechain(N, kicks, 0.65, 0.12)
    ml = music.L * pump
    mr = music.R * pump
    ml += reverb(ml, 1.6, 6000, 5) * 0.22
    mr += reverb(mr, 1.6, 6000, 6) * 0.22
    fl = fx.L + reverb(fx.L, 2.5, 7000, 7) * 0.3
    fr = fx.R + reverb(fx.R, 2.5, 7000, 8) * 0.3
    L = drums.L + ml + fl
    R = drums.R + mr + fr
    t = np.arange(N) / sr
    fade_start = (total - 2) * bar
    f = np.clip(1 - (t - fade_start) / (2 * bar + 1.0), 0, 1)
    return master(L * f, R * f, drive=1.35)


if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "lofi"
    out = sys.argv[2] if len(sys.argv) > 2 else f"{which}.mp3"
    L, R = make_lofi() if which == "lofi" else make_house()
    write_mp3(out, L, R)
    print(f"{which}: {len(L) / sr:.1f} s -> {out} ({os.path.getsize(out) // 1024} KB)")
