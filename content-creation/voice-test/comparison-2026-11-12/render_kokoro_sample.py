#!/usr/bin/env python3
"""Render the 3-sentence voice-comparison test script with Kokoro af_heart.
Same pipeline as render_voiceover_kokoro.py (Kokoro ONNX, voice af_heart,
speed 1.0, lang en-us), 0.25s silence between sentences.
Output: ~/workspace/content-creation/voice-test/comparison-2026-11-12/kokoro-af_heart-sample.wav
"""
import os
import re

import numpy as np
import soundfile as sf

OUT = os.path.expanduser("~/workspace/content-creation/voice-test/comparison-2026-11-12/kokoro-af_heart-sample.wav")

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")

text = "The man who built the AI boom is gone. Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately. The board met last night. Today, Huang was out."
full = " ".join(text.split())
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", full)
print("sentences:", len(parts), "| words:", len(full.split()), flush=True)
assert len(full.split()) == 34, f"expected 34 words, got {len(full.split())}"
assert len(parts) == 4, f"expected 4 sentences, got {len(parts)}"

from kokoro_onnx import Kokoro

kokoro = Kokoro(MODEL, VOICES)
print("kokoro loaded", flush=True)

chunks = []
sr = None
for i, sent in enumerate(parts):
    audio, s2 = kokoro.create(sent, voice="af_heart", speed=1.0, lang="en-us")
    sr = s2
    wav = np.asarray(audio, dtype=np.float32)
    print(f"sentence {i}: {len(wav)/sr:.2f}s, peak {np.abs(wav).max():.3f}", flush=True)
    chunks.append(wav)

gap = np.zeros(int(0.25 * sr), dtype=np.float32)
pieces = []
for i, wav in enumerate(chunks):
    if i:
        pieces.append(gap)
    pieces.append(wav)
full_wav = np.concatenate(pieces)
peak = np.abs(full_wav).max()
print(f"peak: {peak:.3f}, clipped samples: {(np.abs(full_wav) >= 0.999).sum()}", flush=True)
sf.write(OUT, full_wav, sr)
print(f"saved {OUT} ({len(full_wav)/sr:.2f}s, {sr} Hz)", flush=True)
