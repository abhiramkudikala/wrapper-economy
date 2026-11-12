#!/usr/bin/env python3
"""Sync check for the nvidia-huang-board video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL word starts from 03-assets/audio/timings.json (derived
from the current VO's whisper timings) — NOT hardcoded, so a re-voice
re-derives the checks automatically. Checks are keyed by word INDEX into
the 175-word script (0-based), so they survive re-voicing.
"""
import json, os, subprocess, sys

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-board")
OUT = os.path.join(BASE, "06-remotion/out/qa-sync")
os.makedirs(OUT, exist_ok=True)
VIDEO = os.path.join(BASE, "06-remotion/out/final.mp4")
if not os.path.exists(VIDEO):
    VIDEO = os.path.join(BASE, "06-remotion/out/final-silent.mp4")

timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]
assert len(words) == 175, f"expected 175 words, got {len(words)}"

CHECKS = [
    ("S01_hook_text", 0), ("S01_second_line", 7),
    ("S02_source_pill", 9), ("S02_card", 10), ("S02_highlight", 16),
    ("S03_met_last_night", 27), ("S03_huang_was_out", 31),
    ("S04_source_pill", 35), ("S04_photo", 36), ("S04_founded_tag", 38),
    ("S04_count33", 44),
    ("S05_name", 58), ("S05_source_pill", 59), ("S05_photo", 60),
    ("S05_cfo_tag", 65), ("S05_interim_ceo", 67),
    ("S06_does_not_believe", 81),
    ("S07_proxy_card", 87), ("S07_highlight", 95),
    ("S08_chart", 102), ("S08_source_pill", 109), ("S08_minus86", 112),
    ("S08_fell_further", 117),
    ("S09_not_normal", 122), ("S09_face_of", 138), ("S09_ai_boom", 141),
    ("S09_man_saw", 146),
    ("S10_most_valuable", 154), ("S10_build_plan", 166), ("S10_without_huang", 172),
    ("S10_logo", 172),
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
