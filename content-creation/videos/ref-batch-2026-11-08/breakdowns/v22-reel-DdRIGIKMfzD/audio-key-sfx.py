"""Onset/SFX count + key estimate (Krumhansl-Schmuckler on chroma) for v22."""
import wave, numpy as np
from scipy.signal import stft, find_peaks
with wave.open('manual-frames/audio.wav','rb') as w:
    sr=w.getframerate(); raw=w.readframes(w.getnframes())
x=np.frombuffer(raw,dtype=np.int16).astype(np.float64)/32768.0
f,t,Z=stft(x,fs=sr,nperseg=2048,noverlap=1536)
mag=np.abs(Z)
flux=np.diff(mag,axis=1); flux=np.where(flux>0,flux,0).sum(axis=0)
flux=(flux-flux.mean())/(flux.std()+1e-9)
hop=512/sr
peaks,_=find_peaks(flux,height=1.0,distance=int(0.12/hop))
print("strong onsets (>1.0sd, >=120ms apart):",len(peaks))
print("onset times (s):",[round(float(p*hop),2) for p in peaks])
# chroma: map STFT bins to pitch classes
freqs=f
pc=np.zeros(12)
for i,fr in enumerate(freqs):
    if fr<55 or fr>4000: continue
    midi=69+12*np.log2(fr/440.0)
    pc[int(round(midi))%12]+=mag[i].mean()
pc/=pc.sum()
print("chroma:",[round(float(v),3) for v in pc])
major=np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88])
minor=np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
names=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']
best=[]
for k in range(12):
    for mode,prof in (('maj',major),('min',minor)):
        r=np.corrcoef(np.roll(pc,-k),prof)[0,1]
        best.append((float(r),names[k],mode))
best.sort(reverse=True)
print("key candidates (r, key):",[(round(r,3),f"{n} {m}") for r,n,m in best[:4]])
