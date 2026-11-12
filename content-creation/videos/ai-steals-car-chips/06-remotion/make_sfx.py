#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the ai-steals-car-chips video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 51.96s of mono 48kHz audio, placed at the word times in
03-assets/audio/timings.json (on-screen displays + transitions). SFX are
kept quiet (peak ~0.25) so the voiceover stays dominant; the final mix is
loudnormed to -14 LUFS in post. One sound per visible event, never layered.

Sounds (same palette as the Gemini build):
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  chime    brighter ding                         (number landing)
  brush    short filtered-noise swish            (marker-sweeps)
  whoosh   filtered noise sweep, rising          (slide transitions)
  thud     low sine, fast decay                  (stamps, pattern interrupt)
  tick     short high click                      (toggle flip)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
45.5 -> 47.5 s: NO music over the final line ("Wonder plans. Ember handles
the volume.", 48.18s). No section changes — one flat bed for the whole video.
"""

import os

import numpy as np
import soundfile as sf

SR = 48000
DUR = 70.92
OUT = "/home/hatch/workspace/content-creation/videos/ai-steals-car-chips/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/ai-steals-car-chips/06-remotion/out/bed.wav"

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


# (time_s, sound) — GLOBAL film times from 03-assets/audio/timings.json
# (whisper word starts). One sound per visible display/transition.
EVENTS = [
    # S01 hook: "YOUR NEXT CAR" (frame 1), pops on "expensive" / "harder"
    (0.00, pop()),
    (2.36, pop()),
    (3.60, pop()),
    # S02: "TWO CHIP BOSSES" pop, phrase card pop on "squeezing"
    (6.08, pop()),
    (9.10, pop()),
    # S03: tag on "Nexperia", brush on the "totally oversubscribed" highlight, pop on "Suppliers"
    (11.40, pop()),
    (18.52, brush()),
    (20.40, pop()),
    # S04: tag on "STMicroelectronics", pop on "shifting", brush on "many bottlenecks"
    (25.06, pop()),
    (32.06, pop()),
    (35.42, brush()),
    # S05: white-stage flip thud on "twist", pops on the car-card rows
    (36.68, thud()),
    (40.98, pop()),
    (42.78, pop()),
    (43.54, pop()),
    (44.40, pop()),
    # S06: tag on "factories", ding on "higher-margin", pop on "lagged"
    (46.94, pop()),
    (50.28, ding()),
    (53.92, pop()),
    # S07: ding on "suffering", pops on the guardrail pills, ding on "warning"
    (56.70, ding()),
    (58.90, pop()),
    (60.36, pop()),
    (62.60, ding()),
    # S08 close: whoosh on "reaching", ding on "driveway"
    (68.68, whoosh()),
    (69.14, ding()),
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
# fade in 0-0.5s; fade out 65.5-67.5s (no music over the final line at 68.42s)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(65.5 * SR), int(67.5 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
