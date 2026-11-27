import json
from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8", download_root="/home/hatch/whispenv-models")
segments, info = model.transcribe(
    "/home/hatch/workspace/content-creation/videos/rsi-recursive-self-improvement/03-assets/audio/vo_full.wav",
    language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open("/home/hatch/workspace/content-creation/videos/rsi-recursive-self-improvement/03-assets/audio/words.json", "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
