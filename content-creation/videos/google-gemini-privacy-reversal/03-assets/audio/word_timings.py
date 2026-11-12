#!/usr/bin/env python3
"""Whisper word timings for the Gemini privacy reversal VO. Runs under ~/whispenv."""
import json, os
from faster_whisper import WhisperModel

BASE = os.path.expanduser("~/workspace/content-creation/videos/google-gemini-privacy-reversal/03-assets/audio")
path = os.path.join(BASE, "vo_full.wav")
model = WhisperModel("small", device="cpu", compute_type="int8", download_root="/home/hatch/whispenv-models")
segments, info = model.transcribe(path, language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open(os.path.join(BASE, "words.json"), "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
