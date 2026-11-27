"""Place VO lines on the shot timeline, mux with the Remotion picture cut, master to -14 LUFS, and probe the result.

Run with the chatterbox venv python from the project folder.
"""

import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf
import torchaudio

ROOT = Path(__file__).resolve().parent
VOICE = ROOT / "voice"
PICTURE = ROOT / "out" / "picture.mp4"
FINAL = ROOT / "out" / "final.mp4"
SR = 24000
DURATION_S = 58

timings = json.loads((VOICE / "timings.json").read_text(encoding="utf-8"))
buffer = np.zeros(int(SR * DURATION_S), dtype=np.float32)

for line in timings["lines"]:
    wav, sr = torchaudio.load(line["file"])
    if sr != SR:
        wav = torchaudio.functional.resample(wav, sr, SR)
    mono = wav.mean(dim=0).numpy()
    start = int(line["start"] * SR)
    end = min(start + len(mono), len(buffer))
    buffer[start:end] += mono[: end - start]
    print(f"placed {line['id']} at {line['start']}s ({len(mono)/SR:.2f}s)")

peak = float(np.abs(buffer).max())
if peak > 0:
    buffer = buffer / peak * 0.9

voice_path = VOICE / "voice.wav"
sf.write(str(voice_path), buffer, SR, subtype="PCM_16")
print("wrote", voice_path)

if not PICTURE.exists():
    raise SystemExit(f"missing picture cut: {PICTURE}")

cmd = [
    "ffmpeg",
    "-y",
    "-i",
    str(PICTURE),
    "-i",
    str(voice_path),
    "-map",
    "0:v:0",
    "-map",
    "1:a:0",
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-shortest",
    "-af",
    "loudnorm=I=-14:TP=-1.5:LRA=11",
    str(FINAL),
]
print("running:", " ".join(cmd))
subprocess.run(cmd, check=True)

probe = subprocess.run(
    [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration:stream=width,height,codec_name",
        "-of",
        "json",
        str(FINAL),
    ],
    check=True,
    capture_output=True,
    text=True,
)
print(probe.stdout)
