"""Generate the Chatterbox voiceover for model-you-cannot-use.

Run with the chatterbox venv python:
  C:/Users/home/.chatterbox-env/Scripts/python.exe voice/gen_voice.py

Locked voice: Chatterbox default, no reference clip, no cloning.
Outputs one WAV per line plus voice/timings.json (shot-aligned line timings).
Word-level timing is NOT produced here: whisper alignment is unavailable on this
machine. Captions in the build are line-synced; this is a QA gap to close.
"""

import json
import os
from pathlib import Path

from chatterbox.tts import ChatterboxTTS

LINES = [
    ("hook", 0.0, "Number one in the world. You cannot use it."),
    ("chart", 3.0, "Every week a new model tops the chart. Then you try to call it. There is a waitlist. Or a price that makes no sense for the task you actually have."),
    ("price", 12.0, "Fable 5.2 scored sixty five on Artificial Analysis. The highest score on the chart. It also cost twenty six dollars and fifty four cents per task at max. The most expensive win on it."),
    ("access", 25.0, "Gemini four Carbon was number one too. At launch, access was limited to the Fairwind program. The best model you could actually call was a different model."),
    ("point", 38.0, "So the ranking is not the product. Access is the product. Cost per task is the product."),
    ("closer", 50.0, "The best model is the one you can call. Everything else is a screenshot."),
]

HERE = Path(__file__).resolve().parent
OUT = HERE / "lines"
OUT.mkdir(parents=True, exist_ok=True)

print("Loading ChatterboxTTS (cpu), default voice, no reference clip...")
model = ChatterboxTTS.from_pretrained(device="cpu")

timings = {"voice": "chatterbox-default", "lines": []}
for name, start, text in LINES:
    path = OUT / f"{name}.wav"
    if not path.exists():
        print(f"Rendering {name} ({len(text.split())} words)...")
        wav = model.generate(text)
        import torchaudio

        torchaudio.save(str(path), wav, model.sr)
    timings["lines"].append({"id": name, "start": start, "text": text, "file": str(path)})

(HERE / "timings.json").write_text(json.dumps(timings, indent=2), encoding="utf-8")
print("Wrote", HERE / "timings.json")
print("NOTE: word-level timing unavailable; captions are line-synced in this build.")
