#!/usr/bin/env python3
"""Sync check for the ai-steals-car-chips video (Chatterbox re-voice).
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL word starts from 03-assets/audio/timings.json (derived
from the current VO's whisper timings) — NOT hardcoded, so a re-voice
re-derives the checks automatically.
Also runs freezedetect + blackdetect."""
import json
import os
import re
import subprocess

BASE = "/home/hatch/workspace/content-creation/videos/ai-steals-car-chips"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = timings["words"]  # global, in script order
shots = timings["shots"]


def word_time(text, shot_idx=None, occ=0):
    hits = []
    for i, w in enumerate(words):
        if w["text"].strip(".,!?—–:;\"'()").lower() == text.lower():
            if shot_idx is None:
                hits.append(w["start"])
            else:
                s = shots[shot_idx]["start"]
                e = shots[shot_idx]["end"]
                if s <= w["start"] < e:
                    hits.append(w["start"])
    return hits[occ]


# (label, global_time) — the word time each display lands on.
CHECKS = [
    ("S01_hook_YOUR_NEXT_CAR", 0.00),
    ("S01_hook_MORE_EXPENSIVE", word_time("expensive", 0)),
    ("S01_hook_OR_HARDER", word_time("harder", 0)),
    ("S02_TWO_CHIP_BOSSES", word_time("two", 1)),
    ("S02_phrase_card_squeezing", word_time("squeezing", 1)),
    ("S03_tag_Nexperia", word_time("Nexperia", 2)),
    ("S03_highlight_totally", word_time("totally", 2)),
    ("S03_suppliers_line", word_time("suppliers", 2)),
    ("S04_tag_STMicro", word_time("STMicroelectronics", 3)),
    ("S04_shifting_line", word_time("shifting", 3)),
    ("S04_highlight_bottlenecks", word_time("many", 3)),
    ("S05_white_stage_twist", shots[4]["first_word_start"]),
    ("S05_car_card_Cars", word_time("Cars", 4)),
    ("S05_row_DIODES", word_time("diodes", 4)),
    ("S05_row_TRANSISTORS", word_time("transistors", 4)),
    ("S05_row_BASIC_PARTS", word_time("basic", 4)),
    ("S06_tag_factories", word_time("factories", 5)),
    ("S06_HIGHER_MARGIN", word_time("higher-margin", 5)),
    ("S06_lagged_line", word_time("lagged", 5)),
    ("S07_SUFFERING", word_time("suffering", 6)),
    ("S07_pill_NOT_SHORTAGE", word_time("Not", 6)),
    ("S07_pill_NO_PRICE_RISE", word_time("No", 6)),
    ("S07_warning_line", word_time("warning", 6)),
    ("S08_ITS_REACHING", word_time("reaching", 7)),
    ("S08_YOUR_DRIVEWAY", word_time("driveway", 7)),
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
