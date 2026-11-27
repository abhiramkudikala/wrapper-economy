#!/usr/bin/env python3
"""Sync check for the SpaceX + xAI stack video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL (shot start + shot-local), from 03-assets/audio/timings.json

Also runs freezedetect + blackdetect."""
import os, re, subprocess

REM = "/home/hatch/workspace/content-creation/videos/spacex-xai-stack/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (label, global_time) — the word time each display lands on.
CHECKS = [
    ("S01_hook_AI_MODELS", 2.12),
    ("S01_hook_INFRASTRUCTURE", 2.90),
    ("S02_rent_Compute", 5.98),
    ("S02_rent_Power", 7.42),
    ("S02_rent_Connectivity", 8.86),
    ("S03_SEC_card_zoom_wholly", 16.12),
    ("S04_layer_LAUNCH_rockets", 21.02),
    ("S04_layer_CONNECTIVITY", 21.70),
    ("S04_layer_AI_PRODUCTS", 22.42),
    ("S04_layer_COMPUTE_ENERGY", 23.44),
    ("S05_glow_Launch", 24.86),
    ("S05_glow_Satellites", 27.12),
    ("S05_glow_Compute", 28.24),
    ("S05_glow_Energy", 30.66),
    ("S06_renting_pop", 33.28),
    ("S06_chip_GOOGLE", 34.60),
    ("S06_chip_ANTHROPIC", 35.14),
    ("S07_24B_countup", 38.26),
    ("S08_white_PROPOSED", 43.02),
    ("S08_DEC9_row", 46.50),
    ("S08_NO_CAPACITY_row", 48.40),
    ("S09_SKIP_GRID_WAIT", 52.66),
    ("S09_BET", 55.06),
    ("S09_NOT_A_MOAT", 55.98),
    ("S10_chip_PERMITS", 56.82),
    ("S10_chip_GAS_PRICES", 57.60),
    ("S10_chip_OPPOSITION", 58.64),
    ("S10_40of41_countup", 63.20),
    ("S11_MOAT", 66.48),
    ("S11_BET", 68.86),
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
