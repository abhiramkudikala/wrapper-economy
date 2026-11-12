#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the Ecosystem Bottleneck video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 66.95s of mono 48kHz audio, placed at the times in
05-storyboard/storyboard.json (on-screen displays + transitions). SFX are
kept quiet (peak ~0.25) so the voiceover stays dominant; the final mix is
loudnormed to -14 LUFS in post.

Sounds:
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  whoosh   filtered noise sweep, rising          (stage flips / whips)
  tick     very short high click                 (count-ups)
  thud     low sine, fast decay                  (hits: pattern interrupt / payoff)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
62.0 -> 64.80 s: NO music over the final line ("SpaceX. Follow for what
happens next."). No section changes — one flat bed for the whole video.

Transition sounds follow the varied transitions: whoosh on the stage flips
(7.12, 24.78, 58.60) and the whips (2.48, 48.06); NO whoosh on hard cuts,
and none at the S08 pattern interrupt (the hit at 33.48 covers it).
"""

import numpy as np
import soundfile as sf

SR = 48000
DUR = 66.95
OUT = "/home/hatch/workspace/content-creation/videos/ecosystem-bottleneck/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/ecosystem-bottleneck/06-remotion/out/bed.wav"

rng = np.random.default_rng(7)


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
    (0.0, whoosh()),
    (0.0, pop()),
    (1.10, ding()),
    # S02: whip in + PAID THE TOLL
    (2.48, whoosh()),
    (3.44, pop()),
    # S03a: NOT THE BEST MODEL
    (4.18, pop()),
    # S03b: stage flip; POWER + ROCKETS.
    (7.12, whoosh()),
    (8.48, pop()),
    (9.22, pop()),
    # S04: 122 count-up (13.48-14.38): 6 ticks, ding on land
    *[(13.48 + i * 0.15, tick()) for i in range(6)],
    (13.48, ding()),
    # S05: 100,000 count-up (15.40-16.30): 6 ticks, ding on land;
    # 200,000 count-up (18.22-19.12): 6 ticks, ding on land; 92 DAYS
    *[(15.40 + i * 0.15, tick()) for i in range(6)],
    (15.40, ding()),
    *[(18.22 + i * 0.15, tick()) for i in range(6)],
    (18.22, ding()),
    (19.32, ding()),
    # S06a: GRID
    (20.94, pop()),
    # S06b: stage flip; 14 GAS TURBINES + TESLA BATTERIES
    (24.78, whoosh()),
    (24.78, ding()),
    (26.32, ding()),
    # S07: 1.7 GW count-up (30.88-31.78): 5 ticks, ding on land
    *[(30.88 + i * 0.18, tick()) for i in range(5)],
    (30.88, ding()),
    # S08 pattern interrupt: hit on "The bottleneck is not GPUs."
    (33.48, thud()),
    # S09: GOING TO SPACE + 8x SOLAR
    (37.74, whoosh()),
    (42.04, ding()),
    # S10: A HAIKU FROM SPACE
    (46.68, pop()),
    # S11: whip in; FLEW ON FALCON 9
    (48.06, whoosh()),
    (50.04, ding()),
    # S12: GRID -> LAUNCH PAD
    (55.44, ding()),
    # S13 payoff: stage flip; POWER = AI + ROCKETS = POWER
    (58.60, whoosh()),
    (59.40, thud()),
    (61.86, thud()),
    # S14 loop
    (64.80, pop()),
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
# fade in 0-0.5s; fade out 62.0-64.80s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(62.0 * SR), int(64.80 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
