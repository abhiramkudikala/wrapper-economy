"""Manual audio forensics for v10 reel-DecvxHktyGJ (rea-video failed; manual fallback).
numpy/scipy only. Prints: levels, voice pitch, BPM estimate, key estimate, transient/SFX candidates.
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import find_peaks

SR, data = wavfile.read("stems/original.wav")
x = data.astype(np.float64)
if x.ndim > 1:
    x = x.mean(axis=1)
x = x / max(np.abs(x).max(), 1e-9)
dur = len(x) / SR
print(f"duration {dur:.2f}s sr {SR} peak {20*np.log10(np.abs(x).max()):.1f} dBFS rms {20*np.log10(np.sqrt((x**2).mean())):.1f} dBFS")

# ---- voice pitch: autocorrelation on 50ms frames, voiced = high energy + periodicity
def frame_f0(seg, sr):
    seg = seg - seg.mean()
    c = np.correlate(seg, seg, mode="full")[len(seg) - 1:]
    c /= max(c[0], 1e-12)
    lo, hi = int(sr / 300), int(sr / 60)
    pk = np.argmax(c[lo:hi]) + lo
    return sr / pk, c[pk]

f0s = []
hop = int(SR * 0.05)
for i in range(0, len(x) - hop, hop):
    seg = x[i:i + hop]
    rms = np.sqrt((seg ** 2).mean())
    if rms < 0.05:
        continue
    f0, conf = frame_f0(seg, SR)
    if conf > 0.55:
        f0s.append(f0)
f0s = np.array(f0s)
print(f"voiced frames {len(f0s)} median F0 {np.median(f0s):.1f} Hz p25 {np.percentile(f0s,25):.1f} p75 {np.percentile(f0s,75):.1f}")

# ---- onset envelope + BPM via autocorrelation of spectral flux
win, hop2 = 2048, 512
n_frames = 1 + (len(x) - win) // hop2
spec = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, win)[::hop2] * np.hanning(win), axis=1))
flux = np.maximum(0, np.diff(spec, axis=0)).sum(axis=1)
flux = flux - np.median(flux)
flux = np.maximum(flux, 0)
fps = SR / hop2
ac = np.correlate(flux - flux.mean(), flux - flux.mean(), mode="full")[len(flux) - 1:]
ac /= ac[0]
for bpm in (60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180):
    lag = int(round(60 / bpm * fps))
    print(f"BPM {bpm}: ac={ac[lag]:.3f} (lag {lag})")
best = []
for lag in range(int(60 / 200 * fps), int(60 / 50 * fps)):
    if ac[lag] > 0.08:
        best.append((ac[lag], 60 / (lag / fps)))
best.sort(reverse=True)
print("top BPM candidates:", [(round(b, 1), round(a, 3)) for a, b in best[:8]])

# ---- chroma / key: FFT peaks on the music-only tail (84.1-87s) and whole file
NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
def chroma(seg, sr):
    w = np.hanning(len(seg))
    mag = np.abs(np.fft.rfft(seg * w))
    freqs = np.fft.rfftfreq(len(seg), 1 / sr)
    ch = np.zeros(12)
    for f, m in zip(freqs, mag):
        if 55 <= f <= 2000 and m > 0:
            midi = 69 + 12 * np.log2(f / 440.0)
            pc = int(round(midi)) % 12
            ch[pc] += m
    return ch / max(ch.sum(), 1e-9)

for label, a, b in [("tail 84.1-87.0 (music only)", 84.1, 87.0), ("whole file", 0.0, dur)]:
    seg = x[int(a * SR):int(b * SR)]
    ch = chroma(seg, SR)
    order = np.argsort(ch)[::-1]
    print(f"{label}: chroma top:", [(NOTES[i], round(float(ch[i]), 3)) for i in order[:5]])
    # Krumhansl major/minor profiles
    major = np.array([6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88])
    minor = np.array([6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17])
    for name, prof in (("major", major), ("minor", minor)):
        cors = [np.corrcoef(np.roll(ch, -k), prof)[0, 1] for k in range(12)]
        k = int(np.argmax(cors))
        print(f"  {name}: {NOTES[k]} corr {cors[k]:.3f}")

# ---- transients / SFX candidates: short-window energy vs local median
w = int(SR * 0.005)
n = len(x) // w
e = np.array([np.sqrt((x[i * w:(i + 1) * w] ** 2).mean()) for i in range(n)])
t = np.arange(n) * 0.005
med = np.array([np.median(e[max(0, i - 40):i + 40]) for i in range(n)])
ratio = e / np.maximum(med, 1e-4)
cand = []
for i in range(2, n - 2):
    if ratio[i] > 2.2 and ratio[i] >= ratio[i - 1] and ratio[i] >= ratio[i + 1] and e[i] > 0.08:
        if not cand or t[i] - cand[-1] > 0.25:
            cand.append(round(float(t[i]), 2))
print(f"SFX transient candidates ({len(cand)}):", cand)

# ---- energy curve per second (for music bed / section changes)
for s in range(int(dur)):
    seg = x[int(s * SR):int((s + 1) * SR)]
    print(f"sec {s:02d} rms {20*np.log10(np.sqrt((seg**2).mean())+1e-9):6.1f} dBFS")
