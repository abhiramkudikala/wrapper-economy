#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the nvidia-future-after-huang video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 53.78s of mono 48kHz audio, placed at the REAL display times from
lock_timings.py (Kokoro af_heart VO, Whisper word timings, 2026-11-13).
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
48.0 -> 50.0 s: NO music over the final line ("No Jensen, no growth in
Nvidia.", ~50.2s). No section changes — one
flat bed for the whole video.
"""
import os

import numpy as np
import soundfile as sf

SR = 48000
DUR = 53.78
BASE = "/home/hatch/workspace/content-creation/videos/nvidia-future-after-huang/06-remotion"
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
# Shot starts: S01 0.00, S02 5.12, S03 10.20, S04 14.06, S05 23.24,
# S06 31.54, S07 37.96, S08 47.08.
EVENTS = [
    # S01 hook: source pill (0.00), "QUIT AS CEO" on "quit" (1.12),
    # "QUIT THE BOARD TOO" on "quit" (2.64), "HE DID NOT HAVE TO" on "He" (4.00)
    (0.00, tick()),
    (1.12, pop()),
    (2.64, pop()),
    (4.00, pop()),
    # S02 question: source pill + "HIS PERSONAL LIFE IS HIS OWN" on "His"
    # (5.52), "THE FUTURE / OF NVIDIA" on "future" (7.80), logo on "Nvidia" (8.32)
    (5.52, pop()),
    (7.80, pop()),
    (8.32, ding()),
    # S03 verdict: white-stage flip thud (10.20), chart on "I" (10.62),
    # "NOT FOR LONG" + "-8.6% AFTER HOURS" on "Not" (13.40)
    (10.20, thud()),
    (10.62, pop()),
    (13.40, ding()),
    # S04 chips: header on "Everyone" (14.52), Amazon (17.12), OpenAI (18.18),
    # Google TPU (19.40), Microsoft Maia (21.64)
    (14.52, pop()),
    (17.12, pop()),
    (18.18, pop()),
    (19.40, pop()),
    (21.64, pop()),
    # S05 window: "THEIR WINDOW" on "This" (23.50), AMD (24.74), Intel (25.80),
    # TeraFab (26.38), "SELLING IN PANIC" on "Shareholders" (27.44),
    # red arrow on "selling" (28.18)
    (23.50, pop()),
    (24.74, pop()),
    (25.80, pop()),
    (26.38, pop()),
    (27.44, pop()),
    (28.18, ding()),
    # S06 team-up: "TERAFAB + JENSEN?" on "And" (32.04), TeraFab image on
    # "friend" (33.82), Huang photo on "Jensen" (37.50)
    (32.04, pop()),
    (33.82, pop()),
    (37.50, pop()),
    # S07 Jobs: photo at shot start (38.29), "1985 KICKED OUT" on "kicked"
    # (40.78), "1997 BEGGED BACK" on "begs" (43.12), Apple logo on "Apple" (46.78)
    (38.29, pop()),
    (40.78, pop()),
    (43.12, pop()),
    (46.78, ding()),
    # S08 close: "NO JENSEN, NO GROWTH" + logo on "No" (50.18)
    (50.18, ding()),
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
# fade in 0-0.5s; fade out 48.0-50.0s (no music over the final line at ~50.2s)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(48.0 * SR), int(50.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
