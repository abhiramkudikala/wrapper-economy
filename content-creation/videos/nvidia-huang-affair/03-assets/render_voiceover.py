#!/usr/bin/env python3
"""Render the NVIDIA/Huang voiceover with Kokoro TTS (af_heart, local).
Placeholder VO — Abhiram's own voice is the plan for finals.
Script is FINAL; text is taken verbatim from 01-script/spoken.txt."""
import os, json
import numpy as np
import soundfile as sf

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")
OUT = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-affair/03-assets/audio")
os.makedirs(OUT, exist_ok=True)

text = open(os.path.expanduser(
    "~/workspace/content-creation/videos/nvidia-huang-affair/01-script/spoken.txt")).read()
full = " ".join(text.split())
print("words:", len(full.split()))

from kokoro_onnx import Kokoro
kokoro = Kokoro(MODEL, VOICES)
audio, sr = kokoro.create(full, voice="af_heart", speed=1.0, lang="en-us")
path = os.path.join(OUT, "vo_full.wav")
sf.write(path, audio, sr)
print(f"saved {path} ({len(audio)/sr:.2f}s, {sr} Hz)")
with open(os.path.join(OUT, "vo.txt"), "w") as f:
    f.write(full)

from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(path, language="en", beam_size=5, word_timestamps=True)
words = []
for seg in segments:
    for w in seg.words:
        words.append({"word": w.word.strip(), "start": round(w.start, 2), "end": round(w.end, 2)})
with open(os.path.join(OUT, "words.json"), "w") as f:
    json.dump(words, f, indent=1)
print("words:", len(words), "| last end:", words[-1]["end"], "s")
print("transcript:", " ".join(w["word"] for w in words))
