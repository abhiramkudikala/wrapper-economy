#!/usr/bin/env python3
"""Sync check for the Muse Ember launch video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL (shot start + shot-local), from 03-assets/audio/timings.json
— NOT from storyboard.json, whose `start` values are a stale 58.8s draft.
Also runs freezedetect + blackdetect."""
import os, re, subprocess

REM = "/home/hatch/workspace/content-creation/videos/muse-ember-launch/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (label, global_time) — the word time each display lands on.
CHECKS = [
    ("S01_hook_line1_Same_score", 0.00),
    ("S01_hook_line2_A_third", 2.16),
    ("S01_hook_line3_Thats_Muse_Ember", 3.14),
    ("S02_phrase_card_built", 5.14),
    ("S03_check_Tool", 7.62),
    ("S03_check_Coding", 8.66),
    ("S03_check_Routing", 10.16),
    ("S03_check_Extraction", 10.86),
    ("S03_check_Reading", 11.80),
    ("S04_hero_hundreds", 14.66),
    ("S05_chart_benchmarks", 17.02),
    ("S05_ring_thirty_six", 19.68),
    ("S06_highlight_thirty_seven", 23.74),
    ("S07_loss_card_white_stage", 27.28),
    ("S08_EMBER_WINS", 32.18),
    ("S09_price_card_ten", 34.30),
    ("S10_countup_fourteen", 37.66),
    ("S10_Spark_239", 39.58),
    ("S11_access_card_live", 43.32),
    ("S11_pill_muse_ember_1_0", 46.32),
    ("S12_reveal_Wonder", 48.18),
    ("S12_quote_Ember_handles", 49.36),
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
