#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the Midterms x AI race video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 68.79s of mono 48kHz audio, placed at the times in
05-storyboard/storyboard.json (on-screen displays + transitions). SFX are
kept quiet (peak ~0.25) so the voiceover stays dominant; the final mix is
loudnormed to -14 LUFS in post.

Sounds:
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  whoosh   filtered noise sweep, rising          (stage flips / whips / bends)
  tick     very short high click                 (count-ups / seat flips)
  thud     low sine, fast decay                  (hits: stamp / backfire / gap)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
64.0 -> 66.24 s: NO music over the final line ("Singapore. Follow for what
happens next."). No section changes — one flat bed for the whole video.

Transition sounds follow the varied transitions: whoosh on the stage flips
(2.88, 10.92, 16.08, 26.80, 50.54, 54.66) and the whips (19.56, 45.98);
NO whoosh on hard cuts, and none at the S10 pattern interrupt (the hit at
35.62 covers it).
"""

import numpy as np
import soundfile as sf

SR = 48000
DUR = 68.79
OUT = "/home/hatch/workspace/content-creation/videos/midterms-ai-race/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/midterms-ai-race/06-remotion/out/bed.wav"

rng = np.random.default_rng(7)


def _fade_out(x, frac=0.15):
    n = max(1, int(len(x) * frac))
    ramp = np.linspace(1.0, 0.0, n)
    x[-n:] *= ramp
    return x


def pop(freq=800.0, dur=0.09, amp=0.30):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 55.0)
    return (amp * np.sin(2 * np.pi * freq * t) * env).astype(np.float32)


def ding():
    dur = 0.65
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 5.0)
    sig = 0.26 * np.sin(2 * np.pi * 1174.7 * t) + 0.12 * np.sin(2 * np.pi * 2349.3 * t)
    return (sig * env).astype(np.float32)


def whoosh(dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    out = np.zeros(n, dtype=np.float32)
    y = 0.0
    for i in range(n):
        frac = i / n
        alpha = 0.02 + 0.33 * np.sin(np.pi * frac)
        y += alpha * (noise[i] - y)
        out[i] = y
    env = np.sin(np.pi * (t / dur)) ** 1.5
    return (0.9 * out * env).astype(np.float32)


def tick(freq=2200.0, dur=0.025, amp=0.22):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 220.0)
    return (amp * np.sin(2 * np.pi * freq * t) * env).astype(np.float32)


def thud():
    dur = 0.28
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 22.0)
    return (0.5 * np.sin(2 * np.pi * 78 * t) * env).astype(np.float32)


# (time_s, sound) — film times from 05-storyboard/storyboard.json.
EVENTS = [
    # S01 hook
    (0.26, pop()),
    (1.84, ding()),
    # S02 stake: stage flip + NOV 3 + NEW REFEREE
    (2.88, whoosh()),
    (3.02, pop()),
    (6.18, ding()),
    # S03 count-up 228 (9.84-10.74): 6 ticks, ding on land
    *[(9.84 + i * 0.15, tick()) for i in range(6)],
    (9.84, ding()),
    # S04: stage flip; count-up 54 (12.20-13.10): 6 ticks, ding on land;
    # 7 seat flips 13.14-14.72, one tick per seat
    (10.92, whoosh()),
    *[(12.20 + i * 0.15, tick()) for i in range(6)],
    (12.20, ding()),
    *[(13.14 + i * 0.26, tick(freq=1800.0)) for i in range(7)],
    # S05: stage flip; grievance chips
    (16.08, whoosh()),
    (17.22, pop()),
    (17.96, pop()),
    (18.62, pop()),
    # S06: whip in; IRAN WAR chip; ballot tick
    (19.56, whoosh()),
    (20.10, pop()),
    (21.22, ding()),
    # S07: 2022 + BANNED stamp slam
    (23.16, pop()),
    (25.24, thud()),
    # S08: stage flip; the bend
    (26.80, whoosh()),
    (27.84, whoosh(dur=0.6)),
    # S09a: nodes light up
    (30.28, ding()),
    (31.08, ding()),
    (31.90, ding()),
    # S09b: NO US RULES HERE
    (32.46, pop()),
    # S10 pattern interrupt: hit on "backfired"; $4.5B count-up
    # (38.94-39.94): 5 ticks, ding on land
    (35.62, thud()),
    *[(38.94 + i * 0.2, tick()) for i in range(5)],
    (38.94, ding()),
    # S11: 600,000 count-up (41.76-42.96): 10 ticks, ding on land;
    # UNSOLD. stamp slam
    *[(41.76 + i * 0.12, tick(freq=1600.0 + i * 80.0)) for i in range(10)],
    (41.76, ding()),
    (45.48, thud()),
    # S12: whip in; 812,000 count-up (47.16-48.16): 6 ticks, ding on land
    (45.98, whoosh()),
    *[(47.16 + i * 0.17, tick()) for i in range(6)],
    (47.16, ding()),
    # S13: stage flip; bill cards slide in; BIPARTISAN
    (50.54, whoosh()),
    (53.12, whoosh()),
    (54.20, pop()),
    # S14: stage flip; chips appear + converge + bars
    (54.66, whoosh()),
    (55.38, ding()),
    (56.32, ding()),
    (56.68, pop()),
    (58.40, ding()),
    # S15 payoff: gap opens (hit) + gold fills (whoosh)
    (62.98, thud()),
    (64.58, whoosh(dur=0.6)),
    # S16 loop
    (66.24, pop()),
]

track = np.zeros(int(DUR * SR), dtype=np.float32)
for t0, sig in EVENTS:
    start = int(round(t0 * SR))
    end = min(len(track), start + len(sig))
    track[start:end] += sig[: end - start]

peak = np.max(np.abs(track))
print(f"events: {len(EVENTS)}  peak before limit: {peak:.3f}")
if peak > 0.7:
    track = track * (0.7 / peak)

sf.write(OUT, track, SR)
print(f"wrote {OUT}  ({DUR}s, {SR} Hz, mono)")

# --- Ambient bed: one flat low pad, fades out before the final line ---
n = int(DUR * SR)
t = np.arange(n) / SR
lfo = 1.0 + 0.25 * np.sin(2 * np.pi * 0.08 * t)
bed = (
    0.02 * np.sin(2 * np.pi * 55.0 * t)
    + 0.02 * np.sin(2 * np.pi * 82.41 * t)
    + 0.014 * np.sin(2 * np.pi * 110.0 * t)
) * lfo
# fade in 0-0.5s; fade out 64.0-66.24s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(64.0 * SR), int(66.24 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
