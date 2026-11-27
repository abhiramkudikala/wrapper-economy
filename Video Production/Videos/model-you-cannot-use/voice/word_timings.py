"""Whisper word timings for the Chatterbox VO, offset to the global timeline.

Run with the chatterbox venv python. Mirrors meta-astryx/03-assets/audio/word_timings.py:
per-line transcription, then offset by the shot start from timings.json.
"""

import json
from pathlib import Path

import whisper

HERE = Path(__file__).resolve().parent
timings = json.loads((HERE / "timings.json").read_text(encoding="utf-8"))

print("Loading whisper base model...")
model = whisper.load_model("base", device="cpu")

words = []
for line in timings["lines"]:
    print("Transcribing", line["id"], "...")
    result = model.transcribe(
        line["file"], language="en", word_timestamps=True, fp16=False, verbose=False
    )
    local = []
    for seg in result.get("segments", []):
        for w in seg.get("words", []):
            text = w.get("word", "").strip()
            if not text:
                continue
            local.append(
                {
                    "word": text,
                    "start": round(w["start"] + line["start"], 3),
                    "end": round(w["end"] + line["start"], 3),
                    "line": line["id"],
                }
            )
    if local:
        print(f"  {len(local)} words, {local[0]['start']}s -> {local[-1]['end']}s")
        words.extend(local)
    else:
        print("  WARNING: no words heard for", line["id"])

(HERE / "words.json").write_text(json.dumps(words, indent=2), encoding="utf-8")
print("Wrote", HERE / "words.json", "with", len(words), "words")
