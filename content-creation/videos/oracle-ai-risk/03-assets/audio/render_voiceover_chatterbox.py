#!/usr/bin/env python3
"""Re-voice the Oracle AI risk video with Chatterbox TTS (default voice).
Locked narrator voice per Abhiram 2026-11-11: ChatterboxTTS default,
NO audio_prompt_path, NO reference clip, NO cloning.
Script is FINAL; text taken verbatim from 01-script/spoken.txt, flattened
to one line (same as render_voiceover.py did with vo.txt).
Old Kokoro VO backed up as vo_full-kokoro.wav before this ran.

DEVIATION (forced, 2026-11-11): a single model.generate() over the whole
196-word script OOM-kills on this VM (6-8 GB RAM; the same single-shot call
also failed for the sibling re-voice jobs ai-steals-car-chips, meta-comeback,
spacex-xai-stack, china-different-model, whose vo_full.wav files are still
Kokoro). So the locked text is rendered sentence by sentence (each its own
generate() call with the same default voice, no prompt/clone) and the chunks
are concatenated with 0.25s of silence between sentences — the same
sentence-boundary pauses a speaker makes, and the same text in the same
order. Word timings are re-derived from the finished file by Whisper, so all
downstream timing uses the actual audio, not an assumption.
Each chunk is saved to vo_chunks/chunk_NN.wav so a failure resumes.
Runs under ~/chatterbox-env, CPU only.
"""
import os
import re
import time

os.environ["HF_HUB_DISABLE_XET"] = "1"
import torch

torch.set_num_threads(2)
import torchaudio as ta

BASE = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk")
OUT = os.path.join(BASE, "03-assets/audio")
CHUNK_DIR = os.path.join(OUT, "vo_chunks")
os.makedirs(CHUNK_DIR, exist_ok=True)

text = open(os.path.join(BASE, "01-script/spoken.txt")).read()
full = " ".join(text.split())
print("words:", len(full.split()), flush=True)

# Split into sentences, keeping terminators. No digit-decimals in this
# script (all numbers are spelled out), so ". " always ends a sentence.
parts = re.split(r"(?<=[.?!])\s+(?=[A-Z])", full)
print(f"sentences: {len(parts)}", flush=True)
for i, p in enumerate(parts):
    print(f"  {i:02d} ({len(p.split())}w) {p}", flush=True)
assert " ".join(parts) == full, "sentence split changed the text!"
assert len(full.split()) == 196, "script token count changed!"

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
        wav = model.generate(sent)  # default voice, no audio_prompt_path
        ta.save(out, wav, sr)
        print(f"chunk {i:02d} generated in {time.time() - t0:.1f}s, "
              f"{wav.shape[-1] / sr:.2f}s -> {out}", flush=True)
    chunks.append(wav)

pieces = []
for i, wav in enumerate(chunks):
    if i:
        pieces.append(GAP)
    pieces.append(wav)
full_wav = torch.cat(pieces, dim=-1)
path = os.path.join(OUT, "vo_full.wav")
ta.save(path, full_wav, sr)
print(f"saved {path} ({full_wav.shape[-1] / sr:.2f}s, {sr} Hz)", flush=True)
with open(os.path.join(OUT, "vo-chatterbox.txt"), "w") as f:
    f.write(full)
