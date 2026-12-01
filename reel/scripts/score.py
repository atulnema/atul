"""
Original score + sound design for the reel, synthesised from scratch with numpy.

120 BPM (one beat = 15 frames at 30 fps), A minor pentatonic. Every pop, click,
whoosh and drop is placed on the exact frame of the matching animation, so the
music "plays" the edit the way hand-scored motion reels do.

    python3 scripts/score.py            # writes public/audio/score.wav

If you change scene lengths in src/, update SECTIONS below to match.
"""

import os
import wave

import numpy as np

SR = 44100
FPS = 30
BEAT = 15  # frames per beat at 120 BPM
rng = np.random.default_rng(7)

# start frame of each scene (must match src/Reel.tsx)
SECTIONS = {
    "hook": 0,
    "intro": 120,
    "ident": 195,
    "web": 405,
    "camp": 585,
    "ideas": 750,
    "count": 915,
    "outro": 1005,
    "end": 1185,
}
TOTAL = SECTIONS["end"]
LOGOS = 5  # number of logos in src/content.ts
N = int(TOTAL / FPS * SR)

# ---------------------------------------------------------------- notes
A1, C2, D2, E2, F1, G1 = 55.0, 65.41, 73.42, 82.41, 43.65, 49.0
A2 = 110.0
PENTA = [220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.26, 783.99, 880.0, 1046.5, 1174.66, 1318.5, 1568.0, 1760.0]
A3, C4, D4, E4, G4, A4, C5, D5, E5, G5, A5, C6, D6, E6, G6, A6 = PENTA
F4, B4, F3 = 349.23, 493.88, 174.61
CHORDS = [  # Am, F, C, G  (bass, tones)
    (A1, [A3, C4, E4, A4, C5, E5]),
    (F1, [F3, A3, C4, F4, A4, C5]),
    (C2, [C4, E4, G4, C5, E5, G5]),
    (G1, [196.0, B4 / 2, D4, G4, B4, D5]),
]

# ---------------------------------------------------------------- buses
bus = {k: np.zeros((N, 2)) for k in ("kick", "drums", "bass", "music", "pad", "sfx", "send")}


def fr(frame):
    return int(round(frame / FPS * SR))


def t_of(n):
    return np.arange(n) / SR


def place(name, frame, sig, gain=1.0, pan=0.0, send=0.0):
    """Mix a mono signal into a stereo bus at a frame, with constant-power pan."""
    s = fr(frame)
    if s >= N or s + len(sig) <= 0:
        return
    if s < 0:
        sig = sig[-s:]
        s = 0
    sig = sig[: N - s] * gain
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    bus[name][s : s + len(sig), 0] += sig * l * 1.414
    bus[name][s : s + len(sig), 1] += sig * r * 1.414
    if send:
        bus["send"][s : s + len(sig), 0] += sig * l * send
        bus["send"][s : s + len(sig), 1] += sig * r * send


def fade_edges(sig, a=0.002, r=0.01):
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    sig[:na] *= np.linspace(0, 1, na)
    sig[-nr:] *= np.linspace(1, 0, nr)
    return sig


def fft_band(sig, lo=20.0, hi=20000.0):
    X = np.fft.rfft(sig)
    f = np.fft.rfftfreq(len(sig), 1 / SR)
    m = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(sig))


def sweep_filter(sig, lo_fn, hi_fn):
    """Time-varying band-pass via STFT overlap-add. lo_fn/hi_fn map 0..1 → Hz."""
    n, hop = 1024, 256
    win = np.hanning(n)
    out = np.zeros(len(sig) + n)
    f = np.fft.rfftfreq(n, 1 / SR)
    pad = np.concatenate([sig, np.zeros(n)])
    for i in range(0, len(sig), hop):
        p = i / max(1, len(sig))
        lo, hi = lo_fn(p), hi_fn(p)
        m = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
        out[i : i + n] += np.fft.irfft(np.fft.rfft(pad[i : i + n] * win) * m, n) * win
    return out[: len(sig)] / 1.5


# ---------------------------------------------------------------- instruments
def marimba(f, dur=0.9):
    t = t_of(int(dur * SR))
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 6)
    s += 0.35 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 30)
    s += 0.18 * np.sin(2 * np.pi * f * 2 * t) * np.exp(-t * 12)
    s += 0.25 * rng.standard_normal(len(t)) * np.exp(-t * 900)
    return fade_edges(s)


def pluck(f, dur=0.5, bright=1.0):
    t = t_of(int(dur * SR))
    s = sum(np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (5 + 4 * k / bright)) for k in range(1, 9) if f * k < 16000)
    return fade_edges(s * 0.8)


def bell(f, dur=1.6):
    t = t_of(int(dur * SR))
    s = np.sin(2 * np.pi * f * t + 2.2 * np.exp(-t * 4) * np.sin(2 * np.pi * f * 3.5 * t)) * np.exp(-t * 2.6)
    return fade_edges(s)


def kick(power=1.0):
    t = t_of(int(0.42 * SR))
    fq = 44 + 120 * np.exp(-t * 32)
    s = np.sin(2 * np.pi * np.cumsum(fq) / SR) * np.exp(-t * 6.5)
    s += 0.4 * fft_band(rng.standard_normal(len(t)), 1500, 9000) * np.exp(-t * 500)
    return fade_edges(np.tanh(1.6 * power * s))


def sub(f, dur=0.45, glide=1.4):
    t = t_of(int(dur * SR))
    fq = f * (1 + glide * np.exp(-t * 30))
    s = np.sin(2 * np.pi * np.cumsum(fq) / SR)
    env = np.minimum(1, t / 0.004) * np.exp(-t * 1.8)
    return fade_edges(np.tanh(2.2 * s * env) * 0.7, r=0.05)


def hat(dur=0.06, tone=1.0):
    t = t_of(int(dur * SR))
    s = fft_band(rng.standard_normal(len(t)), 6500 * tone, 16000) * np.exp(-t * 75 / dur * 0.06)
    return fade_edges(s)


def clap():
    t = t_of(int(0.35 * SR))
    nz = fft_band(rng.standard_normal(len(t)), 900, 5000)
    env = sum(np.where(t >= o, np.exp(-(t - o) * 140), 0) for o in (0, 0.011, 0.022)) + 0.45 * np.where(t >= 0.03, np.exp(-(t - 0.03) * 16), 0)
    return fade_edges(nz * env)


def tick(f=3200, dur=0.03):
    t = t_of(int(dur * SR))
    return fade_edges((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t * 220))


def pop(f0=520, dur=0.12):
    t = t_of(int(dur * SR))
    fq = f0 * (1 + 1.6 * (1 - np.exp(-t * 55)))
    return fade_edges(np.sin(2 * np.pi * np.cumsum(fq) / SR) * np.exp(-t * 38))


def mouse_click():
    s = np.zeros(int(0.08 * SR))
    for o, g in ((0, 1.0), (0.028, 0.6)):
        c = fft_band(rng.standard_normal(int(0.012 * SR)), 2000, 12000) * np.exp(-t_of(int(0.012 * SR)) * 600)
        i = int(o * SR)
        s[i : i + len(c)] += c * g
    return s


def whoosh(dur=0.45, lo=(300, 2500), hi=(1500, 9000), shape=0.5):
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    env = np.where(t < shape, t / shape, (1 - t) / (1 - shape)) ** 1.6
    s = sweep_filter(rng.standard_normal(n), lambda p: lo[0] + (lo[1] - lo[0]) * p, lambda p: hi[0] + (hi[1] - hi[0]) * p)
    return fade_edges(s * env * 2.2)


def riser(dur=1.0, top=9000):
    n = int(dur * SR)
    t = np.linspace(0, 1, n)
    nz = sweep_filter(rng.standard_normal(n), lambda p: 200 + 1800 * p ** 2, lambda p: 600 + top * p ** 2)
    tone = np.sin(2 * np.pi * np.cumsum(180 * 2 ** (3 * t)) / SR) * 0.18
    return fade_edges((nz * 1.6 + tone) * t ** 2.2, r=0.004)


def reverse_swell(dur=0.8):
    s = whoosh(dur, lo=(200, 1200), hi=(1200, 7000), shape=0.97)
    return s


def boom(f=A1, size=1.0):
    k = kick(1.3)
    s = sub(f, 1.9, glide=2.5) * 1.3
    out = np.zeros(max(len(k), len(s)))
    out[: len(k)] += k
    out[: len(s)] += s
    imp = fft_band(rng.standard_normal(int(0.6 * SR)), 60, 2200) * np.exp(-t_of(int(0.6 * SR)) * 9) * 0.5 * size
    out[: len(imp)] += imp
    return out


def pad(freqs, dur, cutoff=1400):
    t = t_of(int(dur * SR))
    s = np.zeros(len(t))
    for f in freqs:
        for d in (-0.08, 0.0, 0.07):
            ff = f * 2 ** (d / 12)
            s += sum(np.sin(2 * np.pi * ff * k * t + rng.uniform(0, 6.28)) / k for k in range(1, 14) if ff * k < 12000)
    s = fft_band(s, 90, cutoff)
    env = np.minimum(1, t / 0.6) * np.minimum(1, (dur - t) / 0.8)
    return s * env / (len(freqs) * 3)


# ---------------------------------------------------------------- patterns
def groove(start, beats, style="light", bass=True, arp=True, hats=True, from_beat=0, chord_offset=0, gain=1.0):
    """A 4-on-the-floor bar pattern laid from `start` for `beats` beats."""
    for b in range(from_beat, beats):
        f0 = start + b * BEAT
        bar = (b // 4 + chord_offset) % 4
        root, tones = CHORDS[bar]
        place("kick", f0, kick(), 0.9 * gain)
        if style == "dark" and b % 2 == 1:
            place("drums", f0, clap(), 0.42 * gain, send=0.25)
        if hats:
            place("drums", f0 + BEAT / 2, hat(0.07), 0.22 * gain, pan=0.3)
            if style == "dark":
                place("drums", f0 + BEAT / 4, hat(0.03, 1.3), 0.09 * gain, pan=-0.3)
                place("drums", f0 + 3 * BEAT / 4, hat(0.03, 1.3), 0.09 * gain, pan=-0.3)
        if bass:
            if b % 4 == 0:
                place("bass", f0, sub(root, 0.9), 0.85 * gain)
            elif b % 4 == 2:
                place("bass", f0 + BEAT / 2, sub(root * (2 if style == "dark" else 1), 0.35), 0.6 * gain)
        if arp:
            seq = [0, 2, 4, 3, 5, 3, 4, 1] if style == "light" else [0, 3, 1, 4, 2, 3, 0, 4]
            for e in range(2):
                n = tones[seq[(b * 2 + e) % 8]]
                inst = marimba(n * (1 if style == "light" else 0.5)) if style == "light" else pluck(n, 0.35, 0.7)
                place("music", f0 + e * BEAT / 2, inst, 0.2 * gain, pan=(-0.35 if e else 0.35), send=0.12)


# ---------------------------------------------------------------- the score
S = SECTIONS

# HOOK — sparse, three notes for three lines, the dot falls and pops, riser into the flood
h = S["hook"]
for fr_, n in ((4, A4), (11, C5), (18, E5)):
    place("music", h + fr_, marimba(n), 0.42, pan=-0.2, send=0.3)
place("music", h, pad([A3, E4], 4.0, 900), 0.35, send=0.3)
fall_t = t_of(int(0.42 * SR))
fall = np.sin(2 * np.pi * np.cumsum(2200 * 2 ** (-2.1 * fall_t / 0.42)) / SR) * np.exp(-fall_t * 2) * 0.3
place("sfx", h + 25, fade_edges(fall), 0.5, pan=0.1, send=0.3)
place("sfx", h + 38, pop(480), 0.75, send=0.35)
place("music", h + 38, bell(A5), 0.32, send=0.4)
place("sfx", h + 44, pop(700, 0.07), 0.22)
place("sfx", h + 48, tick(2600), 0.25, pan=0.4)
for b in range(4, 6):
    place("drums", h + b * BEAT + BEAT / 2, hat(0.05), 0.12)
place("sfx", h + 120 - 33, riser(1.1), 0.75)
place("bass", h + 60, sub(A1, 1.2, glide=0.2), 0.0)  # keeps the bus alive

# INTRO — boom, "Hi, I'm", name, the full stop
i = S["intro"]
place("sfx", i, boom(A1), 0.95, send=0.25)
place("music", i, bell(A4), 0.3, send=0.4)
place("music", i + 14, marimba(C5), 0.4, pan=0.25, send=0.25)
place("music", i + 22, marimba(E5), 0.4, pan=-0.25, send=0.25)
place("music", i + 22, marimba(A4), 0.3, send=0.25)
place("sfx", i + 38, pop(560), 0.7, send=0.3)
place("music", i + 38, marimba(G5), 0.35, send=0.3)
for b in range(1, 5):
    place("drums", i + b * BEAT + BEAT / 2, hat(0.05), 0.14, pan=0.3)
place("sfx", i + 60, whoosh(0.5, shape=0.7), 0.45)

# IDENTITIES — light groove, one bell per logo, a pop as each accent dot lands
d = S["ident"]
groove(d, 14, "light", bass=True, arp=True, from_beat=0)
place("sfx", d + 28, whoosh(0.5, lo=(400, 1500), hi=(2500, 7000), shape=0.4), 0.35)
logo_notes = [A5, G5, E5, C6, A5, E6]
for k in range(LOGOS):
    lf = d + 45 + k * 30
    place("music", lf, bell(logo_notes[k % len(logo_notes)]), 0.28, pan=(-0.2 if k % 2 else 0.2), send=0.35)
    place("sfx", lf + 11, pop(460 + 40 * k), 0.55, send=0.2)
end_flood = d + 45 + LOGOS * 30
place("sfx", end_flood - 25, riser(0.85, 7000), 0.7)

# WEBSITES — boom into the dark half, heavier groove from when the phone lands
w = S["web"]
place("sfx", w, boom(A1, 1.2), 1.0, send=0.25)
place("music", w, pad([A2, E4, C5], 6.0, 1100), 0.3, send=0.2)
groove(w, 12, "dark", from_beat=3)
place("sfx", w + 36, whoosh(0.45, lo=(200, 900), hi=(1200, 5000), shape=0.8), 0.6)
place("sfx", w + 52, kick(0.8), 0.4)
for s_ in (58, 71, 84, 97):
    place("sfx", w + s_ - 2, whoosh(0.22, lo=(1500, 2500), hi=(6000, 11000), shape=0.3), 0.25, pan=0.3)
for k, s_ in enumerate((75, 82, 89)):
    place("sfx", w + s_, pop(620 + 90 * k, 0.09), 0.5, pan=(-0.4, 0.4, -0.3)[k])
place("sfx", w + 104, whoosh(0.6, lo=(300, 2000), hi=(2000, 10000), shape=0.6), 0.55)
place("sfx", w + 120, boom(E2, 0.6), 0.5, send=0.2)
place("drums", w + 128, clap(), 0.5, send=0.4)
place("music", w + 128, bell(E5), 0.3, send=0.4)
place("sfx", w + 165, reverse_swell(0.5), 0.4)

# CAMPAIGNS — each card thrown and slapped down, rising arpeggio with the chart
c = S["camp"]
place("sfx", c, boom(F1, 0.8), 0.8, send=0.2)
groove(c, 11, "dark", from_beat=2, chord_offset=1)
for k in range(4):
    cf = c + 45 + k * 15
    place("sfx", cf - 4, whoosh(0.28, lo=(500, 1500), hi=(4000, 9000), shape=0.6), 0.4, pan=(-0.5, 0.5, -0.4, 0.3)[k])
    slap = fft_band(rng.standard_normal(int(0.12 * SR)), 150, 3000) * np.exp(-t_of(int(0.12 * SR)) * 45)
    place("sfx", cf + 7, slap, 0.5, send=0.15)
for j, n in enumerate([A3, C4, D4, E4, G4, A4, C5, D5, E5, G5]):
    place("music", c + 112 + j * 3.6, pluck(n, 0.4, 1.4), 0.32, pan=-0.4 + 0.08 * j, send=0.2)
place("music", c + 148, bell(A5), 0.3, send=0.4)
place("sfx", c + 150, reverse_swell(0.5), 0.35)

# IDEAS — half-time, each word gets its own gag
ide = S["ideas"]
place("music", ide, pad([A3, E4, G4], 2.0, 1600), 0.25, send=0.3)
for b in range(0, 11):
    f0 = ide + b * BEAT
    if b % 2 == 1:
        place("kick", f0, kick(), 0.85)
        place("bass", f0, sub(A1 if b < 7 else C2, 0.5), 0.6)
    else:
        place("drums", f0, clap(), 0.32, send=0.3)
    place("drums", f0 + BEAT / 2, hat(0.05), 0.15, pan=0.3)
wd = [ide + 45 + k * 30 for k in range(4)]
# click
place("sfx", wd[0] + 4, whoosh(0.32, lo=(800, 2500), hi=(5000, 9000), shape=0.8), 0.3, pan=0.5)
place("sfx", wd[0] + 14, mouse_click(), 0.9)
place("sfx", wd[0] + 15, pop(900, 0.15), 0.5, send=0.4)
# rank — four steps up, then the dot drops on top
for j, n in enumerate((C5, D5, E5, G5)):
    place("music", wd[1] + 6 + j * 2, marimba(n), 0.42, pan=-0.3 + 0.2 * j, send=0.2)
place("sfx", wd[1] + 17, pop(520), 0.6)
place("music", wd[1] + 17, bell(A5), 0.25, send=0.4)
# grow — rising tones
for j, n in enumerate((A3, E4, A4, E5)):
    place("music", wd[2] + 4 + j * 5, pluck(n, 0.5, 1.2), 0.38, send=0.2)
gt = t_of(int(0.6 * SR))
place("sfx", wd[2] + 3, fade_edges(np.sin(2 * np.pi * np.cumsum(220 * 2 ** (2 * gt / 0.6)) / SR) * gt / 0.6 * 0.25), 0.6)
# viral — burst of tiny pops
for j in range(14):
    place("sfx", wd[3] + 6 + rng.uniform(0, 9), pop(rng.choice([700, 880, 1050, 1320]), 0.07), 0.28, pan=rng.uniform(-0.9, 0.9), send=0.2)
place("sfx", wd[3] + 6, whoosh(0.4, lo=(200, 600), hi=(3000, 1500), shape=0.15), 0.4)
place("sfx", ide + 150, riser(0.5, 6000), 0.45)

# COUNTER — ticking eighths and a chime on every stage, riser into the outro
cn = S["count"]
stage_notes = [E5, G5, A5, C6]
for k in range(4):
    sf = cn + k * 15
    place("kick", sf, kick(), 0.8)
    place("music", sf, bell(stage_notes[k]), 0.3, send=0.35)
    place("music", sf, marimba(stage_notes[k] / 2), 0.3)
    for e in range(8):
        place("sfx", sf + rng.uniform(1, 10), tick(rng.uniform(2500, 4200), 0.02), 0.06 * (k + 1), pan=rng.uniform(-0.8, 0.8))
for e in range(12):
    place("music", cn + e * BEAT / 2, pluck(G5, 0.18, 2.0), 0.16, pan=(0.3 if e % 2 else -0.3))
place("bass", cn, sub(A1, 1.6, 0.3), 0.6)
place("sfx", cn + 90 - 30, riser(1.0), 0.8)

# OUTRO — big drop, a groove under the halftone, then it all collapses into one dot
o = S["outro"]
place("sfx", o, boom(A1, 1.3), 1.0, send=0.3)
place("music", o, pad([A2, E4, B4, C5], 5.4, 1500), 0.4, send=0.3)
for j in range(16):
    place("music", o + 2 + j * 2.4, bell(rng.choice([A6, E6, G6, C6]) , 0.5), 0.06, pan=rng.uniform(-0.8, 0.8), send=0.5)
groove(o, 8, "dark", from_beat=1, arp=False)
place("music", o + 18, marimba(E5), 0.35, send=0.3)
for n in (A4, C5, E5):
    place("music", o + 30, marimba(n), 0.28, send=0.3)
place("sfx", o + 72, whoosh(0.45, shape=0.6), 0.4)
place("music", o + 84, bell(A5), 0.35, send=0.4)
place("music", o + 90, marimba(C5), 0.3, send=0.25)
place("music", o + 96, marimba(E5), 0.3, send=0.25)
place("sfx", o + 128, reverse_swell(0.75), 0.6)
place("sfx", o + 156, pop(600), 0.8, send=0.5)
place("music", o + 156, bell(A5, 2.5), 0.45, send=0.6)
place("bass", o + 156, sub(A1, 1.2, 0.5), 0.6)

# ---------------------------------------------------------------- mix
# sidechain: everything melodic ducks under the kick
ksum = np.abs(bus["kick"][:, 0])
duck = np.ones(N)
kick_starts = np.flatnonzero((ksum[1:] > 0.05) & (ksum[:-1] <= 0.05))
for s in kick_starts:
    n = min(N - s, int(0.3 * SR))
    duck[s : s + n] = np.minimum(duck[s : s + n], 1 - 0.55 * np.exp(-t_of(n) * 11))

mix = bus["kick"] + bus["drums"] * 0.9 + bus["sfx"]
mix += (bus["bass"] + bus["music"] + bus["pad"]) * duck[:, None]

# reverb: two decaying-noise impulse responses (one per side)
ir_len = int(2.4 * SR)
irt = t_of(ir_len)
for ch in (0, 1):
    ir = fft_band(rng.standard_normal(ir_len), 200, 6000) * np.exp(-irt * 2.8)
    ir[: int(0.012 * SR)] = 0
    L = len(bus["send"]) + ir_len
    nfft = 1 << (L - 1).bit_length()
    wet = np.fft.irfft(np.fft.rfft(bus["send"][:, ch], nfft) * np.fft.rfft(ir, nfft), nfft)[:N]
    mix[:, ch] += wet * 0.06

# gentle master: high-pass rumble, soft clip, short fade at the very end
for ch in (0, 1):
    mix[:, ch] = fft_band(mix[:, ch], 28, 18000)
mix /= np.max(np.abs(mix)) + 1e-9
mix = np.tanh(mix * 1.8) / np.tanh(1.8)
tail = int(0.25 * SR)
mix[-tail:] *= np.linspace(1, 0, tail)[:, None]

out_dir = os.path.join(os.path.dirname(__file__), "..", "public", "audio")
os.makedirs(out_dir, exist_ok=True)
path = os.path.join(out_dir, "score-raw.wav")
pcm = (np.clip(mix, -1, 1) * 32767 * 0.95).astype(np.int16)
with wave.open(path, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(pcm.tobytes())
print("wrote", path, f"{N / SR:.2f}s")
