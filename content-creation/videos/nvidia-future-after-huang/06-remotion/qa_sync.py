#!/usr/bin/env python3
"""Sync check for the nvidia-future-after-huang video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL word starts from 03-assets/audio/timings.json (derived
from the current VO's whisper timings) — NOT hardcoded, so a re-voice
re-derives the checks automatically. Checks are keyed by word INDEX into
the 175-word script (0-based), so they survive re-voicing.
"""
import json, os, subprocess, sys

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang")
OUT = os.path.join(BASE, "06-remotion/out/qa-sync")
os.makedirs(OUT, exist_ok=True)
VIDEO = os.path.join(BASE, "06-remotion/out/final.mp4")
if not os.path.exists(VIDEO):
    VIDEO = os.path.join(BASE, "06-remotion/out/final-silent.mp4")

timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]
assert len(words) == 140, f"expected 140 words, got {len(words)}"

CHECKS = [
    ("S01_source_pill", 0), ("S01_hook_text", 4), ("S01_second_line", 8),
    ("S02_source_pill", 17), ("S02_personal_line", 17), ("S02_future_text", 25), ("S02_logo", 27),
    ("S03_chart", 32), ("S03_source_pill", 32), ("S03_not_for_long", 40),
    ("S04_header", 43), ("S04_card_amazon", 50), ("S04_card_openai", 51),
    ("S04_card_google", 52), ("S04_card_microsoft", 57),
    ("S05_window_text", 61), ("S05_logo_amd", 67), ("S05_logo_intel", 68),
    ("S05_logo_terafab", 70), ("S05_panic", 71),
    ("S06_teamup_text", 83), ("S06_terafab_image", 89), ("S06_huang_photo", 99),
    ("S07_kicked_out", 107), ("S07_begged_back", 113), ("S07_jobs_photo", 100),
    ("S08_close_text", 134),
]

for i, (label, idx) in enumerate(CHECKS):
    t = words[idx]["start"]
    for tag, dt in (("before", -0.2), ("after", 0.1)):
        tt = max(0.0, t + dt)
        out = os.path.join(OUT, f"{i:02d}_{label}_{tag}.png")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{tt:.2f}",
                        "-i", VIDEO, "-frames:v", "1", out], check=True)
    print(f"{i:02d} {label:22s} word {idx:3d} ({words[idx]['text']:>12s}) at {t:6.2f}s  -> before {max(0.0, t-0.2):6.2f}s / after {t+0.1:6.2f}s")

print(f"\n{len(CHECKS)} checks x 2 frames = {len(CHECKS)*2} frames in {OUT}")
print("Review each pair: display must be ABSENT in _before, PRESENT in _after.")
