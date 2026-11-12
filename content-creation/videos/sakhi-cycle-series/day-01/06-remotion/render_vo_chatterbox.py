#!/usr/bin/env python3
"""Render the Sakhi Day 1 VO with Chatterbox TTS default (locked voice),
one sentence at a time, joined with 0.25s silence between chunks.
RESUME-SAFE: each beat is written to chunks/beat-NN.wav as soon as it
finishes, so an OOM kill (this 8GB box is shared with other agents) only
loses the beat in progress; re-running skips finished beats.
Em dashes in the script are replaced with commas in the TTS input only;
vo.txt itself is NOT changed. Writes public/vo_full.wav (24kHz mono).
Run with ~/chatterbox-env/bin/python.
"""
import gc
import os
import shutil
import sys
import time

os.environ.setdefault("OMP_NUM_THREADS", "2")
os.environ.setdefault("MKL_NUM_THREADS", "2")

BASE = os.path.expanduser("~/workspace/content-creation/videos/sakhi-cycle-series/day-01/06-remotion")
CHUNKS = os.path.join(BASE, "chunks-chatterbox")
OUT = os.path.join(BASE, "public", "vo_full.wav")
os.makedirs(CHUNKS, exist_ok=True)

# 9 beats, as in render_vo_chunked.py / gen_captions.py (script word-for-word).
BEATS = [
    "Nobody tells you period pain isn't stomach pain.",
    "Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job.",
    "Her uterus is a muscle in a hard workout — squeezing, releasing, squeezing to push the old lining out.",
    "Tiny messengers called prostaglandins tell her uterus to squeeze — they peak in the first 48 hours, so day one squeezes hardest.",
    "Each squeeze is so strong it pinches off its blood supply. In bad cramps, that pressure can top 400 — about twenty times its resting level. No flow, no oxygen — that moment is the cramp.",
    "All that shedding? Just about 30 to 40 millilitres of blood for the whole period — two to three tablespoons.",
    "Quick check, babe — press your lower belly. That tight ache? That's the muscle, mid-workout.",
    "Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule.",
    "She explains your body one day at a time. Follow — tomorrow, Anu wakes up to Day 2: the lining keeps shedding, her flow at its heaviest, her first hormone shift under way.",
]
FULL = " ".join(BEATS)
SCRIPT = open(os.path.join(BASE, "vo.txt")).read().strip()
assert FULL == SCRIPT, "beat text != vo.txt"
print("script words:", len(FULL.split()), flush=True)

# TTS input: em dash -> comma (words unchanged, punctuation only).
TTS_BEATS = [b.replace("—", ",") for b in BEATS]
assert all("—" not in t for t in TTS_BEATS), "em dash left in TTS input"

# Pre-flight memory check: model RSS peaks ~3.7GB; need headroom.
def mem_available_gb():
    with open("/proc/meminfo") as f:
        for line in f:
            if line.startswith("MemAvailable:"):
                return int(line.split()[1]) / 1024 / 1024
    return 99.0

avail = mem_available_gb()
print(f"MemAvailable: {avail:.1f} GB", flush=True)
if avail < 4.0:
    print("ABORT: less than 4GB available, OOM risk too high. Retry later.", flush=True)
    sys.exit(2)

import numpy as np
import soundfile as sf
import torch
from chatterbox.tts import ChatterboxTTS

torch.set_num_threads(2)
print("loading Chatterbox default ...", flush=True)
model = ChatterboxTTS.from_pretrained(device="cpu")
print("model loaded", flush=True)

SR = 24000
for i, text in enumerate(TTS_BEATS):
    chunk_path = os.path.join(CHUNKS, f"beat-{i+1:02d}.wav")
    if os.path.exists(chunk_path):
        info = sf.info(chunk_path)
        print(f"beat {i+1}/9: SKIP (already rendered, {info.duration:.2f}s)", flush=True)
        continue
    t0 = time.time()
    wav = model.generate(text)  # default voice, NO audio_prompt_path
    audio = wav.squeeze(0).detach().cpu().numpy().astype(np.float32)
    del wav
    gc.collect()
    sf.write(chunk_path, audio, SR)
    print(f"beat {i+1}/9: {len(audio)/SR:.2f}s in {time.time()-t0:.0f}s -> {chunk_path}", flush=True)
    del audio
    gc.collect()

# Concatenate with 0.25s silence between beats.
parts = []
for i in range(len(TTS_BEATS)):
    audio, sr = sf.read(os.path.join(CHUNKS, f"beat-{i+1:02d}.wav"), dtype="float32")
    assert sr == SR, f"beat {i+1} sr {sr} != {SR}"
    parts.append(audio)
    if i < len(TTS_BEATS) - 1:
        parts.append(np.zeros(int(0.25 * SR), dtype=np.float32))
full = np.concatenate(parts)
peak = np.max(np.abs(full))
if peak > 0.99:
    full = full * (0.99 / peak)
    print(f"peak normalised {peak:.3f} -> 0.99")
sf.write(OUT, full, SR)
print(f"saved {OUT} ({len(full)/SR:.2f}s, {SR} Hz, peak {np.max(np.abs(full)):.3f})")
