#!/usr/bin/env python3
"""Synthesize the SFX track + ambient bed for the labs-election-spending video.

All sounds are generated locally with numpy (no downloads). The SFX track
is 64.63s of mono 48kHz audio, placed at the times in
05-storyboard/storyboard.json (on-screen displays + transitions). SFX are
kept quiet (peak ~0.25) so the voiceover stays dominant; the final mix is
loudnormed to -14 LUFS in post.

Sounds:
  pop      short sine burst, fast decay          (entrances)
  ding     sine + harmonic, longer decay         (numbers / labels / proof)
  whoosh   filtered noise sweep, rising          (whips: S02, S09)
  tick     very short high click                 (count-ups)
  thud     low sine, fast decay                  (hits: HE LOST stamp)

Ambient bed (bed.wav, separate file): one flat low pad — 55 + 82.41 + 110 Hz
sines, amp 0.02 each, slow 0.08 Hz tremolo, ~20 dB below the VO. Fades out
62.0 -> 64.0 s: NO music over the final line ("The ads never said AI.").
No section changes — one flat bed for the whole video.

Transition sounds follow the varied transitions: whoosh on the whips
(3.80, 27.16); NO whoosh on hard cuts.
The S09 pattern interrupt (31.14) gets a thud on 'lost'.
"""

import numpy as np
import soundfile as sf

SR = 48000
DUR = 64.63
OUT = "/home/hatch/workspace/content-creation/videos/labs-election-spending/06-remotion/out/sfx.wav"
BED_OUT = "/home/hatch/workspace/content-creation/videos/labs-election-spending/06-remotion/out/bed.wav"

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
    # S01 hook: Capitol photo + $81M count-up
    (0.0, whoosh()),
    (1.14, ding()),
    # S02 whip in; NEVER SAID AI
    (3.80, whoosh()),
    (4.20, pop()),
    # S03: TWO RIVAL SUPER PACS
    (6.14, pop()),
    # S04 OpenAI logo + LIGHT RULES
    (9.18, pop()),
    (10.88, ding()),
    # S05 Anthropic logo + STRICT RULES
    (13.02, pop()),
    (14.54, ding()),
    # S06: THEY FOUGHT EACH OTHER (VS chip pops with it)
    (17.34, pop()),
    # S07: $27M count-up + NY-12
    (18.74, ding()),
    (21.38, pop()),
    # S08: ALEX BORES + law chip
    (24.02, pop()),
    (24.94, pop()),
    # S09 whip in; $8M vs $15M; HE LOST stamp
    (27.16, whoosh()),
    (27.16, ding()),
    (28.70, ding()),
    (31.14, thud()),
    # S10: ad grid fades in (soft pop)
    (31.94, pop()),
    # S11: 95 ADS + ONLY 7 + MENTIONED AI
    (34.48, ding()),
    (37.60, ding()),
    (38.40, pop()),
    # S12: BOUGHT AN ELECTION + WITHOUT SAYING AI
    (39.44, pop()),
    (40.42, pop()),
    # S13: 41 OF 48
    (44.60, ding()),
    # S14: 10 OF 17
    (48.42, ding()),
    # S15: 2 IN 3 VOTERS + 43 cities tag
    (51.96, pop()),
    (52.42, pop()),
    # S16 payoff: $110M + THEIR BOSSES + PERSONALLY. + loop line
    (56.18, ding()),
    (60.60, pop()),
    (61.74, ding()),
    (63.92, pop()),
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
# fade in 0-0.5s; fade out 62.0-64.0s (no music over the final line)
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int(62.0 * SR), int(64.0 * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(BED_OUT, bed.astype(np.float32), SR)
print(f"wrote {BED_OUT}  ({DUR}s, {SR} Hz, mono, peak {np.max(np.abs(bed)):.3f})")
