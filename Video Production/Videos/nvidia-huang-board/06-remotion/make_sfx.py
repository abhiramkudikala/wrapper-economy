#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the nvidia-huang-board video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 66.30s of mono 48kHz audio, placed at the REAL display times from
lock_timings.py (Kokoro af_heart VO, Whisper word timings, 2026-11-12).
SFX are kept quiet (peak ~0.25) so the voiceover stays dominant; the final
mix is loudnormed to -14 LUFS in post. One sound per visible event, never
layered.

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
59.0 -> 61.0 s: NO music over the final line ("And it now has to build a
plan for a world without Jensen Huang.", ~61.4s). No section changes — one
flat bed for the whole video.
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
DUR = 66.30
BASE = "/home/hatch/workspace/content-creation/videos/nvidia-huang-board/06-remotion"
OUT = f"{BASE}/out/sfx.wav"
BED_OUT = f"{BASE}/out/bed.wav"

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


# (time_s, sound) — GLOBAL film times, REAL Kokoro VO timings.
# Shot starts: S01 0.00, S02 2.08, S03 9.46, S04 12.88, S05 22.28,
# S06 31.24, S07 34.42, S08 41.40, S09 48.14, S10 57.14.
EVENTS = [
    # S01 hook: hook text on "The" (0.00), "IS GONE" on "is" (1.48)
    (0.00, pop()),
    (1.48, pop()),
    # S02 announcement: source pill on "Nvidia" (2.64), card on "announced"
    # (2.86), marker sweep on "resigned" (4.92)
    (2.64, tick()),
    (2.86, pop()),
    (4.92, brush()),
    # S03 meeting: "MET LAST NIGHT" on "met" (10.42), "HUANG WAS OUT"
    # on "Huang" (11.92)
    (10.42, pop()),
    (11.92, pop()),
    # S04 tenure: source pill on "founded" (13.54), photo on "Nvidia"
    # (13.88), "FOUNDED 1993" on "1993" (15.02), "33" count-up on "33" (17.30)
    (13.54, tick()),
    (13.88, pop()),
    (15.02, pop()),
    (17.30, chime()),
    # S05 Kress: name on "Colette" (22.70), source pill on "Kress" (22.98),
    # photo on "Nvidia's" (23.82), "CFO SINCE 2013" on "2013" (26.00),
    # "INTERIM CEO" on "interim" (27.84)
    (22.70, pop()),
    (22.98, tick()),
    (23.82, pop()),
    (26.00, pop()),
    (27.84, ding()),
    # S06 succession: "DOES NOT BELIEVE IN SUCCESSION PLANNING" on "does" (32.50)
    (32.50, pop()),
    # S07 proxy: card on "Nvidia's" (34.96), marker sweep on "highly" (38.26)
    (34.96, pop()),
    (38.26, brush()),
    # S08 market: white-stage flip thud (41.40), chart on "The" (41.70),
    # source pill on "Shares" (44.02), "-8.6%" count-down on "8" (44.80),
    # "FELL FURTHER" on "fell" (46.68)
    (41.40, thud()),
    (41.70, pop()),
    (44.02, tick()),
    (44.80, chime()),
    (46.68, pop()),
    # S09 face: "NOT A NORMAL CEO EXIT" on "This" (48.74), "THE FACE OF"
    # on "face" (53.76), "THE AI BOOM" on "AI" (54.42), "THE MAN WHO SAW IT"
    # on "saw" (56.00)
    (48.74, pop()),
    (53.76, pop()),
    (54.42, pop()),
    (56.00, pop()),
    # S10 close: "MOST VALUABLE COMPANY" on "most" (58.54), "BUILD A PLAN"
    # on "build" (62.22), "WITHOUT JENSEN HUANG" + logo on "without" (63.60)
    (58.54, pop()),
    (62.22, pop()),
    (63.60, ding()),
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
# fade in 0-0.5s; fade out 59.0-61.0s (no music over the final line at ~61.4s)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(59.0 * SR), int(61.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
