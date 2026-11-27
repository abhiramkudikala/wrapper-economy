"""Acoustic analysis for the voice-test samples (same metrics as REPORT.md).
F0 via librosa.pyin, pace (17 words), dynamic range, silence fraction,
spectral centroid. Usage: python analyse.py <wav1> <wav2> ...
"""
import sys
import numpy as np
import librosa

WORDS = 17  # the sample line has 17 words


def analyse(path):
    y, sr = librosa.load(path, sr=None, mono=True)
    dur = len(y) / sr
    pace = WORDS / dur

    # F0 via pyin (voiced frames only)
    f0, voiced, _ = librosa.pyin(
        y, fmin=librosa.note_to_hz("C2"), fmax=librosa.note_to_hz("C7"), sr=sr
    )
    f0v = f0[voiced] if voiced is not None else np.array([])
    f0v = f0v[~np.isnan(f0v)] if len(f0v) else f0v
    if len(f0v):
        f0_mean, f0_std = float(np.mean(f0v)), float(np.std(f0v))
        f0_lo, f0_hi = float(np.min(f0v)), float(np.max(f0v))
    else:
        f0_mean = f0_std = f0_lo = f0_hi = 0.0

    # Dynamic range: 95th - 5th percentile of frame RMS in dB
    rms = librosa.feature.rms(y=y, frame_length=2048, hop_length=512)[0]
    rms_db = librosa.amplitude_to_db(rms, ref=np.max(rms))
    dyn = float(np.percentile(rms_db, 95) - np.percentile(rms_db, 5))

    # Silence fraction: frames below -40 dB relative to peak
    silence = float(np.mean(rms_db < -40))

    # Spectral centroid (mean)
    cent = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
    cent_mean = float(np.mean(cent))

    return {
        "path": path,
        "sr": sr,
        "duration": round(dur, 2),
        "pace_wps": round(pace, 2),
        "f0_mean": round(f0_mean, 1),
        "f0_std": round(f0_std, 1),
        "f0_range": f"{round(f0_lo)}-{round(f0_hi)}",
        "dyn_db": round(dyn, 1),
        "silence": round(silence, 2),
        "centroid_hz": round(cent_mean),
    }


if __name__ == "__main__":
    for p in sys.argv[1:]:
        r = analyse(p)
        print(
            f"{r['path']}: dur={r['duration']}s pace={r['pace_wps']} wps sr={r['sr']} "
            f"F0 mean={r['f0_mean']} std={r['f0_std']} range={r['f0_range']} "
            f"dyn={r['dyn_db']} dB silence={r['silence']} centroid={r['centroid_hz']} Hz"
        )
