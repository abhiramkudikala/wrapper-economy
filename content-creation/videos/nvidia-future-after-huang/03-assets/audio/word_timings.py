#!/usr/bin/env python3
"""Whisper word timings for the nvidia-future-after-huang VO (faster-whisper, tiny model).
Run with ~/whispenv/bin/python. Writes words.json next to vo_full-kokoro.wav.
"""
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang/03-assets/audio")
from faster_whisper import WhisperModel

model = WhisperModel("tiny", device="cpu", compute_type="int8")
segments, info = model.transcribe(
    os.path.join(BASE, "vo_full-kokoro.wav"),
    language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open(os.path.join(BASE, "words.json"), "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
