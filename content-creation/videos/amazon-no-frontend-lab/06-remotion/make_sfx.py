#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the Amazon video.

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
66.0 -> 68.36 s: NO music over the final line ("The race track. Follow for what
happens next."). No section changes — one flat bed for the whole video.

Transition sounds follow the varied transitions: whoosh on the whips
(5.24, 25.92) and the S12 slide (43.62); NO whoosh on hard cuts.
The S11 pattern interrupt (37.44) gets a thud on 'stranger.' (38.34).
"""

import numpy as np
import soundfile as sf

SR = 48000
DUR = 71.09
OUT = "/home/hatch/workspace/content-creation/videos/amazon-no-frontend-lab/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/amazon-no-frontend-lab/06-remotion/out/bed.wav"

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
    (0.28, pop()),
    (2.06, ding()),
    # S02: NO CHATBOT.
    (2.84, pop()),
    # S03: whip in; BETTER. + THE GROUND
    (5.24, whoosh()),
    (5.82, pop()),
    (6.38, pop()),
    # S04: $8B count-up (9.08-9.98): 5 ticks, ding on land; -> ANTHROPIC
    *[(9.08 + i * 0.18, tick()) for i in range(5)],
    (9.08, ding()),
    (10.32, pop()),
    # S05: AWS = CLAUDE'S HOME + TRAINIUM INSIDE
    (12.40, pop()),
    (16.40, ding()),
    # S06: RAINIER + 500,000 count-up (19.22-20.42): 6 ticks, ding on land
    (17.84, pop()),
    *[(19.22 + i * 0.2, tick()) for i in range(6)],
    (19.22, ding()),
    # S07: 1M+ TRAINIUM
    (24.40, ding()),
    # S08: whip in; BEDROCK 100+ MODELS + 100+ count-up (30.36-31.56): 6 ticks
    (25.92, whoosh()),
    (28.14, pop()),
    *[(30.36 + i * 0.2, tick()) for i in range(6)],
    (30.36, ding()),
    # S09: shelf chips light up
    (31.90, pop()),
    (32.40, pop()),
    (33.16, pop()),
    (33.50, pop()),
    # S10: AMAZON TAKES A CUT
    (35.86, ding()),
    # S11 pattern interrupt: thud on "stranger.", $30B TO AZURE
    (38.34, thud()),
    (40.70, ding()),
    # S12: slide in; FILED FOR IPO
    (43.62, whoosh()),
    (43.80, pop()),
    # S13: debt bars
    (46.44, ding()),
    (48.12, ding()),
    (50.26, ding()),
    (53.44, ding()),
    # S14: circle roles
    (56.48, pop()),
    (57.34, pop()),
    (58.14, pop()),
    (58.78, pop()),
    (60.76, ding()),
    (61.98, ding()),
    # S15 payoff: OWNS THE SHELF
    (66.22, thud()),
    # S16 loop
    (68.46, pop()),
    (69.46, pop()),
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
# fade in 0-0.5s; fade out 66.0-68.36s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(66.0 * SR), int(68.36 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
