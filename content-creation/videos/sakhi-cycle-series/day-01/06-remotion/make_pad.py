#!/usr/bin/env python3
"""Beatless ambient pad bed for the Sakhi Day 1 reel.
Soft synth pad (Am9-ish: A2/E3/B3/C4), slow 8s swell cycles, gentle
one-pole low-pass, peak ~0.06 — well under the VO. No BPM, no sections.
Duration = VO length + 1s. Writes public/pad.wav (48kHz stereo).
"""
import numpy as np
import soundfile as sf
import sys, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/sakhi-cycle-series/day-01/06-remotion")
dur = float(sys.argv[1]) if len(sys.argv) > 1 else 70.0
SR = 48000
t = np.arange(int(dur * SR)) / SR

freqs = [110.0, 164.81, 246.94, 261.63, 329.63]
amps = [0.30, 0.22, 0.14, 0.18, 0.08]
sig = np.zeros_like(t)
for f, a in zip(freqs, amps):
    # slow swell: 8s cycle, each voice offset in phase
    swell = 0.65 + 0.35 * np.sin(2 * np.pi * t / 8.0 + f * 0.05)
    sig += a * swell * np.sin(2 * np.pi * f * t)
    # faint detuned shimmer, very quiet
    sig += 0.03 * a * np.sin(2 * np.pi * (f * 1.003) * t)

# one-pole low-pass (soft, no harsh highs)
y = np.zeros_like(sig)
alpha = 0.06
acc = 0.0
for i in range(len(sig)):
    acc += alpha * (sig[i] - acc)
    y[i] = acc
sig = y

# overall fade in/out (2s each end)
fade = np.minimum(1.0, np.minimum(t / 2.0, (dur - t) / 2.0))
sig *= np.clip(fade, 0, 1)

# stereo: right channel slightly delayed/detuned feel via phase offset
right = np.roll(sig, 2400)
out = np.stack([sig, right], axis=1).astype(np.float32)
peak = np.max(np.abs(out))
out = (out / peak * 0.06).astype(np.float32)
sf.write(os.path.join(BASE, "public/pad.wav"), out, SR)
print(f"wrote pad.wav ({dur:.1f}s, peak 0.06)")
