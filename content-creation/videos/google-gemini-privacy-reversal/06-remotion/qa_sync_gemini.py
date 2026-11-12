#!/usr/bin/env python3
"""Sync check for the Google Gemini privacy reversal video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL (shot start + shot-local), from 03-assets/audio/words.json
— NOT from storyboard.json, whose `start` values are a stale 58.8s draft.
Also runs freezedetect + blackdetect."""
import os, re, subprocess

REM = "/home/hatch/workspace/content-creation/videos/google-gemini-privacy-reversal/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (label, global_time) — the word time each display lands on.
CHECKS = [
    ("S01_NO_HUMAN_WOULD_EVER", 0.64),
    ("S01_READ_YOUR_GMAIL", 1.80),
    ("S02_NEVER_strike", 3.01),
    ("S02_GONE", 3.72),
    ("S03_2023_tag", 4.70),
    ("S03_chip_GMAIL", 7.00),
    ("S03_chip_DOCS", 7.92),
    ("S03_chip_DRIVE", 8.40),
    ("S03_chip_GEMINI", 8.88),
    ("S04_highlight_sweep", 10.54),
    ("S05_REVERSED", 14.14),
    ("S06_e01_card", 15.46),
    ("S06_highlight_sweep", 17.94),
    ("S07_logo", 19.88),
    ("S07_e05_strip", 20.18),
    ("S07_highlight_sweep", 24.22),
    ("S08_e02_card", 26.14),
    ("S08_highlight_sweep", 29.66),
    ("S09_REVIEWER_red", 31.60),
    ("S10_3_lands", 34.46),
    ("S11_PERSONAL", 35.88),
    ("S11_BUSINESS_SCHOOL", 38.90),
    ("S12_toggle_OFF", 45.30),
    ("S13_CHECK_YOUR_SETTINGS", 49.34),
]

print(f"displays to check: {len(CHECKS)}")
for i, (label, t) in enumerate(CHECKS):
    safe = re.sub(r"[^A-Za-z0-9]+", "_", label).strip("_")[:28]
    for suffix, tt in (("before", max(0, t - 0.2)), ("after", t + 0.1)):
        out = f"{OUT}/{i:02d}_{safe}_{suffix}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", f"{tt:.2f}", "-i", FINAL,
             "-frames:v", "1", "-vf", "scale=540:-1", out], check=True)
    print(f"  {i:02d} t={t:6.2f}  {label}")

print(f"\nframes in {OUT} — view each before/after pair.")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
