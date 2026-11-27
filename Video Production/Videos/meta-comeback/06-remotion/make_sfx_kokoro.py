#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the Muse Ember launch video.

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
DUR = 70.16
OUT = "/home/hatch/workspace/content-creation/videos/meta-comeback/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/meta-comeback/06-remotion/out/bed.wav"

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
    # S01 hook: "?" + kinetic words (fallen/behind/in/AI) + "A DIFFERENT GAME"
    (0.00, pop()),
    (1.14, pop()),
    (1.46, pop()),
    (1.90, pop()),
    (2.20, pop()),
    (4.46, pop()),
    # S02 setback: LLAMA 4 tag + "frontier moved on" line
    (6.92, pop()),
    (10.56, pop()),
    # S03 assets: four diagram chips + DAP count-up + monetization
    (13.32, pop()),
    (13.90, pop()),
    (14.42, pop()),
    (15.52, chime()),
    (18.88, pop()),
    # S04 shift: "IT REBUILT." + Meta mark reveal + Ohio chip
    (20.76, whoosh()),
    (24.08, ding()),
    (26.64, pop()),
    # S05 economics: revenue count-up + UP 26% + AD PRICE +14% + ads line
    (28.36, chime()),
    (30.86, ding()),
    (32.02, ding()),
    (34.54, pop()),
    # S06 spending: capex bar + cash-in bar + FCF negative
    (38.04, whoosh()),
    (42.22, pop()),
    (44.12, thud()),
    # S07 legal (white stage): card + charge highlight + $22.88B lands
    (45.56, thud()),
    (48.84, brush()),
    (54.04, chime()),
    # S08 question: kinetic question + underline + "whether" line
    (55.48, pop()),
    (60.00, brush()),
    (60.90, pop()),
    # S09 closer: Meta mark + "OWN WHERE AI GETS USED."
    (64.26, ding()),
    (67.16, whoosh()),
    (68.42, ding()),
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
# fade in 0-0.5s; fade out 62-64s (no music over the final line at 64.26s)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(62.0 * SR), int(64.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
