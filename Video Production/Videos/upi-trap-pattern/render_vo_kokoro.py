#!/usr/bin/env python3
"""Render the UPI trap Reel 1 VO with Kokoro TTS (af_heart ONLY, local).
Abhiram approved Kokoro explicitly 23:44 IST Nov 16 for THIS reel.
Script verbatim from 01-script/spoken.txt (c12 fix applied: 'in July 2024').
Output: out/vo_full-kokoro.wav"""
import os
import numpy as np
import soundfile as sf

BASE = os.path.expanduser("~/workspace/content-creation/videos/upi-trap-pattern")
MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")
OUT = os.path.join(BASE, "out")
os.makedirs(OUT, exist_ok=True)

text = open(os.path.join(BASE, "01-script/spoken.txt")).read()
full = " ".join(text.split())
print("words:", len(full.split()))
print("text:", full)

from kokoro_onnx import Kokoro
kokoro = Kokoro(MODEL, VOICES)
audio, sr = kokoro.create(full, voice="af_heart", speed=1.0, lang="en-us")
path = os.path.join(OUT, "vo_full-kokoro.wav")
sf.write(path, audio, sr)
print(f"saved {path} ({len(audio)/sr:.2f}s, {sr} Hz)")
print(f"peak: {np.max(np.abs(audio)):.4f}  rms: {float(np.sqrt(np.mean(audio**2))):.4f}")
with open(os.path.join(OUT, "vo.txt"), "w") as f:
    f.write(full)
