#!/usr/bin/env python3
"""Render the Oracle AI risk voiceover with Kokoro TTS (af_heart, local).
Placeholder VO — Abhiram's own voice is the plan for finals.
Script is FINAL; text is taken verbatim from 01-script/spoken.txt."""
import os
import numpy as np
import soundfile as sf

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")
OUT = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk/03-assets/audio")
os.makedirs(OUT, exist_ok=True)

text = open(os.path.join(OUT, "vo.txt")).read() if os.path.exists(os.path.join(OUT, "vo.txt")) else None
if text is None:
    src = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk/01-script/spoken.txt")
    text = open(src).read()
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
