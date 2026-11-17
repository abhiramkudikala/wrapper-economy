import json, os
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None); os.environ.pop("NODE_USE_ENV_PROXY", None)
os.environ["HF_HUB_DISABLE_XET"] = "1"
from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe("audio.wav", language="en", word_timestamps=True)
out = {"duration": info.duration, "language": info.language, "segments": [], "words": []}
for seg in segments:
    out["segments"].append({"start": round(seg.start,2), "end": round(seg.end,2), "text": seg.text})
    for w in seg.words:
        out["words"].append({"word": w.word, "start": round(w.start,2), "end": round(w.end,2)})
json.dump(out, open("transcript.json","w"), indent=1)
print("words:", len(out["words"]), "segments:", len(out["segments"]))
print(" ".join(s["text"] for s in out["segments"]))
