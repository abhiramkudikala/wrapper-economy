#!/usr/bin/env python3
"""Render the nvidia-future-after-huang v2 voiceover with Kokoro TTS (af_heart, local).
The OLD voice model, per Abhiram 2026-11-12 21:28 IST ("go for our old voice
model"). Kokoro af_heart voiced the original 5-video batch; Chatterbox was
blocked on memory (553 MB free, needs ~4.5 GB). Kokoro is 82M params ONNX,
runs fine in the current memory.

Text = exact locked v2 script in 01-script/spoken.txt (140 words,
25 sentences), words verbatim, same order. Rendered sentence by sentence
(each its own create() call, voice af_heart, speed 1.0, lang en-us) and
concatenated with 0.25s of silence between sentences, the same
sentence-boundary pauses a speaker makes. Word timings are re-derived from
the finished file by Whisper, so all downstream timing uses the actual audio.
Each chunk is saved to vo_chunks/kokoro_chunk_NN.wav so a failure loses at
most one chunk. Resume by re-running.

Runs under ~/kokoroenv (kokoro_onnx + soundfile installed).
"""
import os
import re

import numpy as np
import soundfile as sf

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang")
AUDIO = os.path.join(BASE, "03-assets/audio")
CHUNK_DIR = os.path.join(AUDIO, "vo_chunks")
os.makedirs(CHUNK_DIR, exist_ok=True)

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")

text = open(os.path.join(BASE, "01-script/spoken.txt")).read()
full = " ".join(text.split())
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", full)
print("sentences:", len(parts), "| words:", len(full.split()), flush=True)
for i, p in enumerate(parts):
    print(f"  {i:02d} ({len(p.split())}w) {p}", flush=True)
assert " ".join(parts) == full, "sentence split changed the text!"
assert len(full.split()) == 140, f"expected 140 words, got {len(full.split())}"
assert len(parts) == 25, f"expected 25 sentences, got {len(parts)}"

from kokoro_onnx import Kokoro

kokoro = Kokoro(MODEL, VOICES)
print("kokoro loaded", flush=True)

chunks = []
sr = None
for i, sent in enumerate(parts):
    out = os.path.join(CHUNK_DIR, f"kokoro_chunk_{i:02d}.wav")
    if os.path.exists(out):
        wav, s2 = sf.read(out, dtype="float32")
        sr = s2
        print(f"chunk {i:02d} cached, {len(wav)/sr:.2f}s", flush=True)
    else:
        audio, s2 = kokoro.create(sent, voice="af_heart", speed=1.0, lang="en-us")
        sr = s2
        wav = np.asarray(audio, dtype=np.float32)
        sf.write(out, wav, sr)
        print(f"chunk {i:02d} generated, {len(wav)/sr:.2f}s -> {out}", flush=True)
    chunks.append(wav)

gap = np.zeros(int(0.25 * sr), dtype=np.float32)
pieces = []
for i, wav in enumerate(chunks):
    if i:
        pieces.append(gap)
    pieces.append(wav)
full_wav = np.concatenate(pieces)
path = os.path.join(AUDIO, "vo_full-kokoro.wav")
sf.write(path, full_wav, sr)
print(f"saved {path} ({len(full_wav)/sr:.2f}s, {sr} Hz)", flush=True)
