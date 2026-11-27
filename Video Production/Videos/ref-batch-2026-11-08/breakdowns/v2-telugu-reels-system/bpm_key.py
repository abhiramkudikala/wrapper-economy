#!/usr/bin/env python3
"""BPM + key estimate for the music stem (numpy only)."""
import subprocess, numpy as np

STEM = "/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v2-telugu-reels-system/stems/music.wav"
SR = 22050
# mono 22050 Hz raw, lowpassed at 800 Hz to suppress SFX pops somewhat
cmd = ["ffmpeg", "-v", "error", "-i", STEM, "-ac", "1", "-ar", str(SR),
       "-af", "lowpass=f=800", "-f", "f32le", "-"]
raw = subprocess.run(cmd, capture_output=True).stdout
x = np.frombuffer(raw, dtype=np.float32)
print(f"samples={len(x)} dur={len(x)/SR:.1f}s rms={np.sqrt((x**2).mean()):.4f}")

# STFT
N, H = 2048, 512
win = np.hanning(N)
frames = []
for s in range(0, len(x) - N, H):
    frames.append(np.abs(np.fft.rfft(x[s:s+N] * win)))
S = np.array(frames)  # (T, F)
flux = np.maximum(0, np.diff(S, axis=0)).sum(axis=1)
flux = flux - np.median(flux)
flux = np.maximum(flux, 0)
# onset autocorrelation for BPM 60-180
acf = np.correlate(flux - flux.mean(), flux - flux.mean(), mode="full")[len(flux)-1:]
hop_s = H / SR
best = []
for bpm in range(60, 181):
    lag_s = 60.0 / bpm
    lag = int(round(lag_s / hop_s))
    if lag < len(acf):
        best.append((acf[lag], bpm))
best.sort(reverse=True)
print("top BPM candidates (autocorr strength, bpm):")
for v, b in best[:6]:
    print(f"  {b} BPM  strength={v:.1f}")
# also try 2x/0.5x of top
print("note: SFX pops in the stem can dominate onsets; treat as estimate, not ground truth")

# Chroma / key: use full-band stem (reload without lowpass), average spectrum
cmd2 = ["ffmpeg", "-v", "error", "-i", STEM, "-ac", "1", "-ar", str(SR),
        "-f", "f32le", "-"]
raw2 = subprocess.run(cmd2, capture_output=True).stdout
y = np.frombuffer(raw2, dtype=np.float32)
spec = np.zeros(N // 2 + 1)
cnt = 0
for s in range(0, len(y) - N, H * 4):
    spec += np.abs(np.fft.rfft(y[s:s+N] * win))
    cnt += 1
spec /= max(cnt, 1)
freqs = np.fft.rfftfreq(N, 1 / SR)
chroma = np.zeros(12)
for i, f in enumerate(freqs):
    if 65 <= f <= 2000:
        pc = int(round(12 * np.log2(f / 440.0))) % 12
        chroma[pc] += spec[i]
chroma /= chroma.max()
names = ["A", "A#", "B", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#"]
print("chroma:", {names[i]: round(float(v), 2) for i, v in enumerate(chroma)})
major = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
minor = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
for label, prof in (("major", major), ("minor", minor)):
    cors = [float(np.corrcoef(np.roll(chroma, -k), prof)[0, 1]) for k in range(12)]
    k = int(np.argmax(cors))
    print(f"best {label}: {names[k]} (r={cors[k]:.2f})")
