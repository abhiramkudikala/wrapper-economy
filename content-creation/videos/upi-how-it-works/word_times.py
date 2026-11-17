#!/usr/bin/env python3
"""Word timings for the UPI how-it-works Reel 2 VO via faster-whisper (small).
Output: 03-assets/audio/words.json — [{word, start, end}] in seconds."""
import json, os
BASE = os.path.expanduser("~/workspace/content-creation/videos/upi-how-it-works")
os.makedirs(f"{BASE}/03-assets/audio", exist_ok=True)
from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(
    f"{BASE}/out/vo_full-kokoro.wav",
    language="en", word_timestamps=True, vad_filter=True,
)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
print(f"words: {len(words)}  duration: {info.duration:.2f}s  lang: {info.language}")
print("first 5:", words[:5])
print("last 5:", words[-5:])
json.dump(words, open(f"{BASE}/03-assets/audio/words.json", "w"), indent=1)
print("wrote 03-assets/audio/words.json")
