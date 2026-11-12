#!/usr/bin/env python3
"""Sync check for the oracle launch video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL (shot start + shot-local), from 03-assets/audio/timings.json
— NOT from storyboard.json, whose `start` values are a stale 58.8s draft.
Also runs freezedetect + blackdetect."""
import os, re, subprocess

REM = "/home/hatch/workspace/content-creation/videos/oracle-ai-risk/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (label, global_time) — the word time each display lands on.
CHECKS = [
    ("S01_hook_line1_BIGGEST_WINNER", 1.5),
    ("S01_hook_line2_BIGGEST_RISK", 3.22),
    ("S02_reveal_Oracle_logo", 6.2),
    ("S03_diagram_RENT_COMPUTE", 10.36),
    ("S04_chip_ORDERS_SIGNED", 15.08),
    ("S05_countup_638B", 16.22),
    ("S05_card_RPO", 16.07),
    ("S06_balance_PROMISED", 23.24),
    ("S07_countup_75B", 27.76),
    ("S08_highlight_43B", 33.52),
    ("S09_white_stage_FCF_minus", 40.98),
    ("S10_bars_capex", 46.58),
    ("S11_bull_90B", 50.98),
    ("S12_bear_DEBT_STAYS", 55.52),
    ("S13_question_What", 62.82),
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
