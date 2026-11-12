#!/usr/bin/env python3
"""Render the SpaceX + xAI stack voiceover with Chatterbox TTS default.
LOCKED narrator voice (2026-11-11): ChatterboxTTS.from_pretrained(device="cpu"),
model.generate(TEXT) with NO audio_prompt_path and NO reference clip (no cloning).

DEVIATION (forced, 2026-11-11, same as the sibling re-voice jobs):
a single model.generate() over the whole 192-word script OOM-kills on this
VM (6-8 GB RAM; two attempts died — full-text, then line-by-line). So the
locked text is rendered sentence by sentence (23 sentences, each its own
generate() call with the same default voice, no prompt/clone) and the chunks
are concatenated with 0.25s of silence between sentences — the same
sentence-boundary pauses a speaker makes, and the same text in the same
order. Word timings are re-derived from the finished file by Whisper, so all
downstream timing uses the actual audio, not an assumption. Each chunk is
saved to vo_chunks/chunk_NN.wav so a failure resumes from cached chunks.
Saves 03-assets/audio/vo_full.wav."""
import os
import re
import time

os.environ["HF_HUB_DISABLE_XET"] = "1"
import torch

torch.set_num_threads(2)

import torchaudio as ta

BASE = os.path.expanduser("~/workspace/content-creation/videos/spacex-xai-stack")
CHUNK_DIR = os.path.join(BASE, "03-assets/audio/vo_chunks")
os.makedirs(CHUNK_DIR, exist_ok=True)

TEXT = " ".join(open(f"{BASE}/01-script/spoken.txt").read().split())
print("words:", len(TEXT.split()), flush=True)

# Split into sentences, keeping terminators. No digit-period decimals in
# this script ("2026," uses a comma), so a plain split is safe.
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", TEXT)
print(f"sentences: {len(parts)}", flush=True)
for i, p in enumerate(parts):
    print(f"  {i:02d} ({len(p.split())}w) {p}", flush=True)
assert " ".join(parts) == TEXT, "sentence split changed the text!"
assert len(TEXT.split()) == 192, "script token count changed!"

t0 = time.time()
from chatterbox.tts import ChatterboxTTS

model = ChatterboxTTS.from_pretrained(device="cpu")
sr = getattr(model, "sr", 24000)
print(f"model loaded in {time.time() - t0:.1f}s, sr={sr}", flush=True)

GAP = torch.zeros(1, int(0.25 * sr))
chunks = []
for i, sent in enumerate(parts):
    out = os.path.join(CHUNK_DIR, f"chunk_{i:02d}.wav")
    if os.path.exists(out):
        wav, s2 = ta.load(out)
        assert s2 == sr
        print(f"chunk {i:02d} cached, {wav.shape[-1] / sr:.2f}s", flush=True)
    else:
        t1 = time.time()
        wav = model.generate(sent)  # default voice, no audio_prompt_path, no cloning
        ta.save(out, wav, sr)
        print(f"chunk {i:02d} rendered in {time.time() - t1:.1f}s, "
              f"{wav.shape[-1] / sr:.2f}s :: {sent[:50]}...", flush=True)
    chunks.append(wav)
    if i + 1 < len(parts):
        chunks.append(GAP)
    del wav

full = torch.cat(chunks, dim=-1)
out = os.path.join(BASE, "03-assets/audio/vo_full.wav")
ta.save(out, full, sr)
print(f"saved {out} ({full.shape[-1] / sr:.2f}s, {sr} Hz) "
      f"total {time.time() - t0:.1f}s", flush=True)
print("ALL DONE", flush=True)
