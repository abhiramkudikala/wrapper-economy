"""Manual audio forensics for v23 (no librosa available).
Reads 16kHz mono wav, computes:
- short-time RMS per 100ms window (bed check: min RMS mid-video)
- spectral-flux onset envelope -> autocorrelation tempo estimate (60-180 BPM)
- band energies (low <200Hz, voice 200-4000, high >4000) per 5s block
"""
import sys, wave, numpy as np
from scipy.signal import stft

path = sys.argv[1]
with wave.open(path, 'rb') as w:
    sr = w.getframerate()
    n = w.getnframes()
    raw = w.readframes(n)
x = np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768.0
dur = len(x) / sr
print(f"sr={sr} dur={dur:.2f}s peak={np.abs(x).max():.3f} rms={np.sqrt((x**2).mean()):.4f}")

# 100ms RMS windows
win = int(sr * 0.1)
nwin = len(x) // win
rms = np.sqrt((x[:nwin*win].reshape(nwin, win)**2).mean(axis=1))
rms_db = 20 * np.log10(rms + 1e-9)
print(f"RMS100ms: median={np.median(rms_db):.1f}dB p5={np.percentile(rms_db,5):.1f} p1={np.percentile(rms_db,1):.1f} min(mid 5-132s)={rms_db[50:1320].min():.1f}dB")
# quietest 2s stretches (excluding first/last 1s)
q = [(float(rms_db[i:i+20].mean()), i/10) for i in range(10, nwin-30)]
q.sort()
print("quietest 2s windows (mean dB, start s):", [(round(d,1), t) for d, t in q[:5]])

# STFT spectral flux onset
f, t, Z = stft(x, fs=sr, nperseg=1024, noverlap=768)
mag = np.abs(Z)
flux = np.diff(mag, axis=1)
flux = np.where(flux > 0, flux, 0).sum(axis=0)
flux = (flux - flux.mean()) / (flux.std() + 1e-9)
# autocorrelate onset envelope; hop = 256/16000 = 16ms
hop_s = 256 / sr
acf = np.correlate(flux, flux, mode='full')[len(flux)-1:]
acf /= (acf[0] + 1e-9)
# lag range for 60..180 BPM: period 1.0..0.333 s
lags = np.arange(len(acf))
periods = lags * hop_s
mask = (periods >= 0.333) & (periods <= 1.0)
cand = np.where(mask)[0]
# top peaks
order = cand[np.argsort(acf[cand])[::-1][:8]]
print("tempo candidates (BPM, acf):", [(round(60/(p*hop_s),1), round(float(acf[p]),3)) for p in sorted(order)])
# band energies per 5s block
for start in range(0, int(dur), 10):
    s0, s1 = int(start*sr), int(min(dur, start+10)*sr)
    seg = x[s0:s1]
    if len(seg) < sr: continue
    spec = np.abs(np.fft.rfft(seg * np.hanning(len(seg))))**2
    freqs = np.fft.rfftfreq(len(seg), 1/sr)
    tot = spec.sum() + 1e-12
    lo = spec[freqs < 200].sum()/tot
    vo = spec[(freqs >= 200) & (freqs < 4000)].sum()/tot
    hi = spec[freqs >= 4000].sum()/tot
    print(f"{start:3d}s low<200Hz={lo:.2f} voice200-4k={vo:.2f} high>4k={hi:.2f}")
