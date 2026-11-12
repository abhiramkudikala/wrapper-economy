#!/usr/bin/env python3
"""Render the Ecosystem Bottleneck voiceover with Kokoro TTS (af_heart, local).
Placeholder VO — Abhiram's own voice is the plan for finals.
Script is FINAL (Gate A approved); text is taken verbatim from 01-script/spoken.txt.
"""
import os
import numpy as np
import soundfile as sf

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")
OUT = os.path.expanduser("~/workspace/content-creation/videos/ecosystem-bottleneck/03-assets/audio")
os.makedirs(OUT, exist_ok=True)

text = open(os.path.expanduser(
    "~/workspace/content-creation/videos/ecosystem-bottleneck/01-script/spoken.txt")).read()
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
