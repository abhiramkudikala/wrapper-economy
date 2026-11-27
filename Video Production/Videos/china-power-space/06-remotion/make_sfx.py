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
DUR = 76.02
OUT = "/home/hatch/workspace/content-creation/videos/china-power-space/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/china-power-space/06-remotion/out/bed.wav"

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
    # S01 hook: Long March launch
    (0.0, whoosh()),
    (0.0, pop()),
    # S02 whip in; AMERICA IS QUEUING
    (2.04, whoosh()),
    (2.04, pop()),
    # S03: word chips MODEL / ROCKET / SATELLITE
    (4.44, pop()),
    (5.24, pop()),
    (6.22, pop()),
    # S04: POWER IS THE RACE
    (8.58, pop()),
    # S05: 10,162 count-up (12.86-13.86): 5 ticks, ding on land; CHINA
    *[(12.86 + i * 0.2, tick()) for i in range(5)],
    (12.86, ding()),
    (13.6, pop()),
    # S06: USA bar + 2.3x + AND IT KEEPS BUILDING
    (17.70, ding()),
    (20.24, ding()),
    (21.76, pop()),
    # S07: 357 count-up (23.24-24.24): 5 ticks, ding on land; 10x
    *[(23.24 + i * 0.2, tick()) for i in range(5)],
    (23.24, ding()),
    (26.2, pop()),
    # S08: 2030 TARGET + HIT SIX YEARS EARLY
    (28.38, pop()),
    (29.74, ding()),
    # S09: honest counter
    (31.62, pop()),
    (33.34, pop()),
    (35.14, ding()),
    # S10 pattern interrupt: thud on "power", ding on 500 MW route
    (37.48, thud()),
    (39.54, ding()),
    # S11: stamp + queue bar
    (44.08, thud()),
    (47.24, ding()),
    # S12: THE WAIT + SPACE bridge
    (49.48, ding()),
    (50.6, pop()),
    # S13 whip in; 192 vs 90 + TIANGONG
    (52.48, whoosh()),
    (53.50, ding()),
    (55.96, pop()),
    # S14: FAR-SIDE ROCKS + 28,000 + MOON 2030
    (57.02, pop()),
    (59.32, ding()),
    (62.40, ding()),
    # S15: model logos
    (64.82, pop()),
    (65.36, pop()),
    (67.56, ding()),
    # S16: AGI hero line
    (69.68, ding()),
    # S17 payoff: SPACE RACE IS A POWER RACE + CHINA ALREADY WON + POWER.
    (71.98, thud()),
    (73.68, ding()),
    (75.62, pop()),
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
# fade in 0-0.5s; fade out 71.0-73.68s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(71.0 * SR), int(73.68 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
