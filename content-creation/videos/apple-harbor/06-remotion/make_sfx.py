#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the apple-harbor video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 71.7s of mono 48kHz audio, placed at the display times in
05-storyboard/storyboard.json (DRAFT timings at 3.0 wps — regenerate
from 03-assets/audio/timings.json after the VO lands, using the
lock_timings.py pop times). SFX are kept quiet (peak ~0.25) so the
voiceover stays dominant; the final mix is loudnormed to -14 LUFS in
post. One sound per visible event, never layered.

Sounds (same palette as the car-chips build):
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  chime    brighter ding                         (number landing)
  brush    short filtered-noise swish            (marker-sweeps)
  whoosh   filtered noise sweep, rising          (slide transitions)
  thud     low sine, fast decay                  (stamps, pattern interrupt)
  tick     short high click                      (toggle flip)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
66.0 -> 68.0 s: NO music over the final line ("It's whether Apple will let
you have it.", ~67.6s). No section changes — one flat bed for the whole video.
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
DUR = 71.7
OUT = "/home/hatch/workspace/content-creation/videos/apple-harbor/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/apple-harbor/06-remotion/out/bed.wav"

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


def tick():
    dur = 0.05
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 90.0)
    return (0.35 * np.sin(2 * np.pi * 2000 * t) * env).astype(np.float32)


# (time_s, sound) — GLOBAL film times, DRAFT (3.0 wps storyboard).
# Regenerate from timings.json after the VO lands.
EVENTS = [
    # S01 hook: text on "Your" (0.00), source pill on "AI" (2.50),
    # second line on "And" (3.00)
    (0.00, pop()),
    (2.50, tick()),
    (3.00, pop()),
    # S02 reveal: HARBOR on "Harbor" (5.37), LEAKED THIS WEEK on "leaked" (6.03)
    (5.37, pop()),
    (6.03, pop()),
    # S03 privacy: title (11.00), YOUR HARDWARE (12.33), cloud + NOTHING (13.00)
    (11.00, pop()),
    (12.33, pop()),
    (13.00, pop()),
    # S04 clustering: Mac A (15.30), Mac B (17.30), cable + 80 Gbps (18.30),
    # pooled bar (19.30)
    (15.30, pop()),
    (17.30, pop()),
    (18.30, ding()),
    (19.30, pop()),
    # S05 unified memory: title (21.30), PC card (24.97), Mac card (28.97)
    (21.30, pop()),
    (24.97, pop()),
    (28.97, pop()),
    # S06 bandwidth: white-stage flip thud (30.60), 512 GB (31.93),
    # 1.2 TB/s (38.60), token diagram (39.27)
    (30.60, thud()),
    (31.93, ding()),
    (38.60, chime()),
    (39.27, pop()),
    # S07 already exists: title (43.30), FREE (46.97), Exo (48.30),
    # Ollama (49.63), LM Studio (50.97), NO COMMAND LINE (53.97)
    (43.30, pop()),
    (46.97, ding()),
    (48.30, pop()),
    (49.63, pop()),
    (50.97, pop()),
    (53.97, pop()),
    # S08 Claris: APPLE ANNOUNCED (56.93), NOTHING (57.60), LEAK (58.60),
    # Claris card (59.93), MAY NEVER REACH YOU (61.93)
    (56.93, pop()),
    (57.60, ding()),
    (58.60, pop()),
    (59.93, pop()),
    (61.93, pop()),
    # S09 closer: WILL APPLE LET YOU (68.30), HAVE IT? (69.63)
    (68.30, whoosh()),
    (69.63, ding()),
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
# fade in 0-0.5s; fade out 66.0-68.0s (no music over the final line at ~67.6s)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(66.0 * SR), int(68.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
