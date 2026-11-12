"""Render the blind-test sample line in the remaining Chatterbox default voices.
No audio_prompt_path, no reference clip, no cloning. CPU only.
"""
import os
import time

os.environ["HF_HUB_DISABLE_XET"] = "1"
import torch

torch.set_num_threads(4)

import torchaudio as ta

TEXT = "What if the AI race starts making your next car more expensive — or harder to manufacture?"
BASE = os.path.expanduser("~/workspace/content-creation/voice-test")

# 1. Turbo (350M, English)
t0 = time.time()
from chatterbox.tts_turbo import ChatterboxTurboTTS

model = ChatterboxTurboTTS.from_pretrained(device="cpu")
wav = model.generate(TEXT)  # default voice, no audio_prompt_path
sr = getattr(model, "sr", 24000)
out = os.path.join(BASE, "chatterbox-turbo", "sample.wav")
os.makedirs(os.path.dirname(out), exist_ok=True)
ta.save(out, wav, sr)
print(f"TURBO done in {time.time() - t0:.1f}s, sr={sr}, shape={tuple(wav.shape)} -> {out}", flush=True)
del model

# 2. Multilingual V3 (500M, English)
t0 = time.time()
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

model = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
wav = model.generate(TEXT, language_id="en")  # default voice, no audio_prompt_path
sr = getattr(model, "sr", 24000)
out = os.path.join(BASE, "chatterbox-multilingual", "sample.wav")
os.makedirs(os.path.dirname(out), exist_ok=True)
ta.save(out, wav, sr)
print(f"MTL done in {time.time() - t0:.1f}s, sr={sr}, shape={tuple(wav.shape)} -> {out}", flush=True)
print("ALL DONE", flush=True)
