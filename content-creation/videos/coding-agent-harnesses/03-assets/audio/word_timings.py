import json
from faster_whisper import WhisperModel
BASE = "/home/hatch/workspace/content-creation/videos/coding-agent-harnesses"
model = WhisperModel("small", device="cpu", compute_type="int8", download_root="/home/hatch/whispenv-models")
segments, info = model.transcribe(
    f"{BASE}/03-assets/audio/vo_full.wav",
    language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open(f"{BASE}/03-assets/audio/words.json", "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
