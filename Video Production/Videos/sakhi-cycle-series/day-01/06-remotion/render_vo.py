#!/usr/bin/env python3
"""Render the Sakhi Day 1 voiceover with Kokoro TTS (af_heart, local).
Narration = the 'Full narration' block in ../SCRIPT.md, exactly as written
(182 words). Placeholder VO — a real female voice is the plan for finals.
"""
import os

MODEL = os.path.expanduser("~/.cache/hyperframes/tts/models/kokoro-v1.0.onnx")
VOICES = os.path.expanduser("~/.cache/hyperframes/tts/voices/voices-v1.0.bin")
OUT = os.path.expanduser("~/workspace/content-creation/videos/sakhi-cycle-series/day-01/06-remotion")

FULL = (
    "Nobody tells you period pain isn't stomach pain. "
    "Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job. "
    "Her uterus is a muscle in a hard workout — squeezing, releasing, squeezing to push the old lining out. "
    "Tiny messengers called prostaglandins tell her uterus to squeeze — they peak in the first 48 hours, so day one squeezes hardest. "
    "Each squeeze is so strong it pinches off its blood supply. "
    "In bad cramps, that pressure can top 400 — about twenty times its resting level. "
    "No flow, no oxygen — that moment is the cramp. "
    "All that shedding? Just 30 to 40 millilitres of blood for the whole period — two to three tablespoons. "
    "Quick check, babe — press your lower belly. That tight ache? That's the muscle, mid-workout. "
    "Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule. "
    "She explains your body one day at a time. Follow — tomorrow, Anu wakes up to Day 2: the lining keeps shedding, her flow at its heaviest, her first hormone shift under way."
)

print("words:", len(FULL.split()))

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

kokoro = Kokoro(MODEL, VOICES)
audio, sr = kokoro.create(FULL, voice="af_heart", speed=1.0, lang="en-us")
path = os.path.join(OUT, "vo_full.wav")
sf.write(path, audio, sr)
print(f"saved {path} ({len(audio)/sr:.2f}s, {sr} Hz)")
with open(os.path.join(OUT, "vo.txt"), "w") as f:
    f.write(FULL)
