#!/usr/bin/env python3
"""Synthesize the SFX track for the DeepSeek architecture explainer.

All sounds are generated locally with numpy (no downloads). The track is
83.72s of mono 48kHz audio, placed at the times in
05-storyboard/storyboard.json ("moves" + "sfx"). SFX are kept quiet
(peak ~0.25) so the voiceover stays dominant; the final mix is loudnormed
to -14 LUFS in post.

Sounds:
  pop      short sine burst, fast decay          (entrances)
  soft pop quieter, lower pop                    (dots / Zzz)
  chime    two-note sine (880 + 1320 Hz)         (lights / wordmark)
  ding     sine + harmonic, longer decay         (671B lands / right 51)
  buzz     low square wave                       (wrong 49)
  whoosh   filtered noise sweep, rising          (wipes / splits / shrinks)
  tick     very short high click                 (count-up / counter)
  typing   short click                           (sum types on)
  thud     low sine, fast decay                  (effort bar full)
"""

import numpy as np
import soundfile as sf

SR = 48000
DUR = 83.72
OUT = "/home/hatch/workspace/content-creation/videos/deepseek-architecture/06-remotion/out/sfx-v2.wav"

rng = np.random.default_rng(7)


def _fade_out(x, frac=0.15):
    """Short fade-out at the tail to avoid clicks."""
    n = max(1, int(len(x) * frac))
    ramp = np.linspace(1.0, 0.0, n)
    x[-n:] *= ramp
    return x


def pop(freq=800.0, dur=0.09, amp=0.30):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 55.0)
    return (amp * np.sin(2 * np.pi * freq * t) * env).astype(np.float32)


def soft_pop():
    return pop(freq=620.0, dur=0.07, amp=0.16)


def chime():
    dur = 0.55
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 6.0)
    sig = 0.22 * np.sin(2 * np.pi * 880 * t) + 0.14 * np.sin(2 * np.pi * 1318.5 * t)
    return (sig * env).astype(np.float32)


def ding():
    dur = 0.65
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 5.0)
    sig = 0.26 * np.sin(2 * np.pi * 1174.7 * t) + 0.12 * np.sin(2 * np.pi * 2349.3 * t)
    return (sig * env).astype(np.float32)


def buzz():
    dur = 0.32
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 9.0)
    sq = np.sign(np.sin(2 * np.pi * 110 * t))
    return (0.22 * sq * env).astype(np.float32)


def whoosh(dur=0.45):
    n = int(dur * SR)
    t = np.arange(n) / SR
    noise = rng.standard_normal(n).astype(np.float32)
    # Rising band-pass: convolve with a short window whose centre frequency
    # rises over the duration (cheap sweep via a moving-average kernel
    # whose length shrinks = higher cutoff). Simpler: amplitude envelope
    # shaped like a swell + a slow low-pass via cumulative smoothing.
    # Use a one-pole low-pass with a time-varying coefficient.
    out = np.zeros(n, dtype=np.float32)
    y = 0.0
    for i in range(n):
        frac = i / n
        # alpha rises 0.02 -> 0.35 (cutoff rises) then falls
        alpha = 0.02 + 0.33 * np.sin(np.pi * frac)
        y += alpha * (noise[i] - y)
        out[i] = y
    env = np.sin(np.pi * (t / dur)) ** 1.5
    return (0.9 * out * env).astype(np.float32)


def tick(freq=2200.0, dur=0.025, amp=0.22):
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 220.0)
    return (amp * np.sin(2 * np.pi * freq * t) * env).astype(np.float32)


def typing():
    return tick(freq=1500.0, dur=0.03, amp=0.20)


def thud():
    dur = 0.28
    t = np.arange(int(dur * SR)) / SR
    env = np.exp(-t * 22.0)
    return (0.5 * np.sin(2 * np.pi * 78 * t) * env).astype(np.float32)


# (time_s, sound) — v2, re-timed to the v2 storyboard's film times
# (words.json). Changes from v1: helper chime 30.00 -> 32.48 (the v1
# bug); shrink whoosh 55.00 -> 56.94 (on "squeezes"); X buzz 68.00 ->
# 69.20 (on "wrong"); typing 63.86 -> 66.82 (on "sums"); steps
# 65.00/65.60 -> 67.94/68.44 (on "Try"/"check"); tries tick 72.00 ->
# 69.86 (on "again"); R1 pop at 72.58 (new). Transition sounds follow
# the varied transitions: no whoosh on hard cuts (5.22, 34.52, 63.86)
# or on the fade (81.12); whoosh on the wipes (15.36, 49.58), the
# zoom-through (24.90), the slide (45.92) and the zoom-out (74.12, 77.64).
EVENTS = [
    (0.80, pop()),
    (0.80, thud()),
    (1.50, pop()),
    (3.06, pop()),
    (3.06, chime()),
    # S02: brain lights on "all" (9.00); question card on "question" (10.28);
    # effort bar fills 9.00 -> 14.14 ("all" -> "small question"): rising
    # ticks spread across the fill, thud at full.
    (9.00, whoosh()),
    (10.28, pop()),
    *[(9.00 + i * 0.70, tick(freq=1400.0 + i * 160.0)) for i in range(8)],
    (14.14, thud()),
    (15.36, whoosh()),
    # Count-up 15.66 -> 16.04: a tick per ~100B (6 ticks).
    *[(15.66 + i * 0.07, tick()) for i in range(6)],
    (16.04, ding()),
    # Cost bar grows 20.86 -> 22.18 ("answering" -> "expensive").
    *[(20.86 + i * 0.33, tick(freq=1200.0 + i * 180.0)) for i in range(5)],
    (24.90, whoosh()),
    (28.92, pop()),
    (32.48, chime()),
    (34.60, pop()),
    # 8 experts light blue, 0.08s apart from 37.20.
    *[(37.20 + k * 0.08, pop(freq=1000.0, dur=0.07, amp=0.24)) for k in range(8)],
    (41.56, pop()),
    (44.02, tick(freq=1800.0)),
    (45.92, whoosh()),
    (46.20, chime()),
    (47.06, soft_pop()),
    (49.58, whoosh()),
    (49.66, pop()),
    # Notebook pages fill 53.50 -> 54.94: 12 ticks, 0.12s apart.
    *[(53.50 + i * 0.12, tick(freq=1600.0)) for i in range(12)],
    (56.94, whoosh(dur=0.6)),
    (62.82, pop()),
    # Sum types on 66.82 -> ~68.02: typing clicks.
    *[(66.82 + i * 0.12, typing()) for i in range(10)],
    (67.94, pop()),
    (68.44, pop()),
    (69.20, buzz()),
    (69.86, pop()),
    (69.86, tick(freq=1800.0)),
    (71.10, ding()),
    (72.58, pop()),
    (74.12, whoosh()),
    (74.20, pop()),
    (74.60, pop()),
    (75.00, pop()),
    (77.64, whoosh(dur=0.55)),
    (78.00, chime()),
    (79.00, pop()),
    (81.20, pop()),
    (81.42, pop()),
    (81.50, pop()),
    (81.80, pop()),
]

track = np.zeros(int(DUR * SR), dtype=np.float32)
for t0, sig in EVENTS:
    start = int(round(t0 * SR))
    end = min(len(track), start + len(sig))
    track[start:end] += sig[: end - start]

# Safety: scale the whole track so the loudest overlap peaks at 0.7
# (avoids hard clipping where a pop lands on a whoosh).
peak = np.max(np.abs(track))
print(f"events: {len(EVENTS)}  peak before limit: {peak:.3f}")
if peak > 0.7:
    track = track * (0.7 / peak)

sf.write(OUT, track, SR)
print(f"wrote {OUT}  ({DUR}s, {SR} Hz, mono)")
