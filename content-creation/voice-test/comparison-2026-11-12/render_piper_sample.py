#!/usr/bin/env python3
"""Render the 3-sentence voice-comparison test script with Piper (en_US-lessac-medium).
Same structure as the Kokoro sample: sentence by sentence, 0.25s silence between.
Output: ~/workspace/content-creation/voice-test/comparison-2026-11-12/piper-lessac-sample.wav
"""
import os
import re

import numpy as np
import soundfile as sf

OUT = os.path.expanduser("~/workspace/content-creation/voice-test/comparison-2026-11-12/piper-lessac-sample.wav")
MODEL = os.path.expanduser("~/workspace/content-creation/voice-test/comparison-2026-11-12/piper-voices/en_US-lessac-medium.onnx")

text = "The man who built the AI boom is gone. Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately. The board met last night. Today, Huang was out."
full = " ".join(text.split())
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", full)
print("sentences:", len(parts), "| words:", len(full.split()), flush=True)
assert len(full.split()) == 34
assert len(parts) == 4

from piper import PiperVoice

voice = PiperVoice.load(MODEL)
print("piper loaded", flush=True)

chunks = []
sr = None
for i, sent in enumerate(parts):
    audio = b"".join(chunk.audio_int16_bytes for chunk in voice.synthesize(sent))
    # Piper returns raw 16-bit PCM bytes
    wav = np.frombuffer(audio, dtype=np.int16).astype(np.float32) / 32768.0
    sr = voice.config.sample_rate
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
