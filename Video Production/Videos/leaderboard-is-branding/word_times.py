#!/usr/bin/env python3
"""Word timings for the leaderboard VO (faster-whisper small, CPU int8)."""
import json, os
BASE = os.path.expanduser("~/workspace/content-creation/videos/leaderboard-is-branding/out")
path = os.path.join(BASE, "vo_full-kokoro.wav")
from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(path, language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open(os.path.join(BASE, "words.json"), "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
for w in words:
    print(f"{w['start']:6.2f} {w['end']:6.2f}  {w['word']}")
