#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the harness explainer video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 65.50s of mono 48kHz audio, placed at the word times in
03-assets/audio/words.json (on-screen displays + transitions). SFX are
kept quiet (peak ~0.25) so the voiceover stays dominant; the final mix is
loudnormed to -14 LUFS in post. One sound per visible event, never layered.

Sounds:
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  chime    brighter ding                         (pixelfx bursts)
  brush    short filtered-noise swish            (marker-sweeps)
  whoosh   filtered noise sweep, rising          (slide transitions)
  thud     low sine, fast decay                  (stamps, pattern interrupt)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
70.3 -> 73.46 s: NO music over the final line ("What if the best AI alive
ran on your phone?"). No section changes — one flat bed for the whole video.
"""

import os

import numpy as np
import soundfile as sf

SR = 48000
DUR = 65.50
OUT = "/home/hatch/workspace/content-creation/videos/coding-agent-harnesses/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/coding-agent-harnesses/06-remotion/out/bed.wav"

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


def ding(freq=1174.7, dur=0.65, amp=0.26):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 5.0)
    sig = amp * np.sin(2 * np.pi * freq * t) + 0.12 * np.sin(2 * np.pi * freq * 2 * t)
    return (sig * env).astype(np.float32)


def chime():
    return ding(freq=1568.0, dur=0.8, amp=0.22)


def brush(dur=0.35, amp=0.20):
    n = int(dur * SR)
    noise = rng.standard_normal(n).astype(np.float32)
    out = np.zeros(n, dtype=np.float32)
    y = 0.0
    for i in range(n):
        y += 0.25 * (noise[i] - y)
        out[i] = y
    env = np.sin(np.pi * (np.arange(n) / n)) ** 1.5
    return (amp * out * env).astype(np.float32)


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


def thud():
    dur = 0.28
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 22.0)
    return (0.5 * np.sin(2 * np.pi * 78 * t) * env).astype(np.float32)


# (time_s, sound) — film times from 03-assets/audio/wordtimes.json.
EVENTS = [
    # S01 hook: FAILED stamp thud + chip pop + PLAYABLE stamp thud
    (1.88, thud()),
    (5.94, pop()),
    (7.10, thud()),
    # S02 definition: slide whoosh + node pop + 4 chip pops
    (8.86, whoosh()),
    (9.70, pop()),
    (10.72, pop()),
    (12.66, pop()),
    (14.46, pop()),
    (16.14, pop()),
    (17.78, pop()),
    # S03 game experiment: whip + card pops + number dings + stamp thuds
    (19.84, whoosh()),
    (24.28, pop()),
    (25.12, ding()),
    (26.26, thud()),
    (27.18, pop()),
    (28.24, ding()),
    (30.26, thud()),
    (31.16, thud()),
    # S04 LangChain: black-cut thud + count-up chime (pixelfx burst) + TOP 5 pop
    (32.82, thud()),
    (37.40, chime()),
    (38.46, pop()),
    # S05 lineup: slide whoosh + 5 row pops + phone pop
    (40.56, whoosh()),
    (43.62, pop()),
    (45.38, pop()),
    (47.16, pop()),
    (49.44, pop()),
    (51.40, pop()),
    (53.32, pop()),
    # S06 payoff: punch + FREE stamp thud + repo card pop + stats dings
    (54.06, pop()),
    (58.08, thud()),
    (59.78, pop()),
    (61.54, ding()),
    (62.58, ding()),
    (64.50, pop()),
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

os.makedirs(os.path.dirname(OUT), exist_ok=True)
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
# fade in 0-0.5s; fade out 60.5-63.0s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(60.5 * SR), int(63.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
