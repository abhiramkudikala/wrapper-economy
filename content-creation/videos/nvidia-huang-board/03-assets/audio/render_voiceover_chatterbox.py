#!/usr/bin/env python3
"""Render the nvidia-huang-board voiceover with Chatterbox TTS default
(ChatterboxTTS, no audio_prompt_path, no reference clip, no cloning).
Locked narrator voice per Abhiram 2026-11-11. Text = exact locked script
in 01-script/spoken.txt, words verbatim, same order.
Runs under ~/chatterbox-env.

Single-shot model.generate() over the whole 175-word script OOM-kills on
this VM (8GB). So the locked text is rendered sentence by sentence (18
sentences, each its own generate() call with the same default voice, no
prompt/clone) and the chunks are concatenated with 0.25s of silence
between sentences, the same sentence-boundary pauses a speaker makes,
and the same text in the same order. Word timings are re-derived from the
finished file by Whisper, so all downstream timing uses the actual audio.
Each chunk is saved to vo_chunks/chunk_NN.wav so a kill loses at most
one chunk. Resume by re-running. Run ONLY when no other Chatterbox
process is running (check `ps aux | grep render_voiceover_chatterbox`).

MEMORY GATE: run ONLY when MemAvailable >= ~4.5 GB (free -m). Do not
force a render on a low-memory box, it OOM-kills and wastes the run.
Run with the proxy vars unset:
  env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1
"""
import os
import re
import time

os.environ["HF_HUB_DISABLE_XET"] = "1"
os.environ.setdefault("OMP_NUM_THREADS", "2")
os.environ.setdefault("MKL_NUM_THREADS", "2")
import torch

torch.set_num_threads(2)

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-board")
AUDIO = os.path.join(BASE, "03-assets/audio")
CHUNK_DIR = os.path.join(AUDIO, "vo_chunks")
os.makedirs(CHUNK_DIR, exist_ok=True)

import torchaudio as ta

text = open(os.path.join(BASE, "01-script/spoken.txt")).read()
full = " ".join(text.split())
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", full)
print("sentences:", len(parts), "| words:", len([w for w in full.split() if w != "\u2014"]), flush=True)
for i, p in enumerate(parts):
    print(f"  {i:02d} ({len(p.split())}w) {p}", flush=True)
assert " ".join(parts) == full, "sentence split changed the text!"
assert len([w for w in full.split() if w != "\u2014"]) == 175

from chatterbox.tts import ChatterboxTTS

t0 = time.time()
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
        t0 = time.time()
        wav = model.generate(sent)  # default voice, NO audio_prompt_path
        ta.save(out, wav, sr)
        print(f"chunk {i:02d} generated in {time.time() - t0:.1f}s, {wav.shape[-1] / sr:.2f}s -> {out}", flush=True)
        del wav
        wav, _ = ta.load(out)
    chunks.append(wav)

pieces = []
for i, wav in enumerate(chunks):
    if i:
        pieces.append(GAP)
    pieces.append(wav)
full_wav = torch.cat(pieces, dim=-1)
path = os.path.join(AUDIO, "vo_full.wav")
ta.save(path, full_wav, sr)
print(f"saved {path} ({full_wav.shape[-1] / sr:.2f}s, {sr} Hz)", flush=True)
