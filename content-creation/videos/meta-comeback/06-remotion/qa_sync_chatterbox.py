#!/usr/bin/env python3
"""Sync check for the Meta comeback CHATTERBOX re-voice.
(The shipped qa_sync.py is stale: it points at muse-ember-launch and lists
that video's checks. This script builds the 19 display checks from
03-assets/audio/timings.json instead.)
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync-chatterbox/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL word starts from timings.json. Also runs freezedetect +
blackdetect and prints the raw findings for a human verdict.
Run from 06-remotion/ after out/final.mp4 exists. View the pairs before
calling sync PASS.
Usage: python3 qa_sync_chatterbox.py"""
import json
import os
import re
import subprocess

BASE = "/home/hatch/workspace/content-creation/videos/meta-comeback"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync-chatterbox"
os.makedirs(OUT, exist_ok=True)

timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = timings["words"]
shots = timings["shots"]
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
script_lines = [s.split() for s in spoken_lines]
shot_words, idx = [], 0
for line in script_lines:
    n = len(line)
    shot_words.append(words[idx:idx + n])
    idx += n


def norm(w):
    return w.strip(".,!?—–:;\"'()").lower()


def start(shot_idx, text, occ=0):
    hits = [w for w in shot_words[shot_idx] if norm(w["text"]) == text.lower()]
    return hits[occ]["start"]


# (label, global word time) — one per display, same 19 as the Kokoro QA.
CHECKS = [
    ("S01_FALLEN", start(0, "fallen")),
    ("S01_AI", start(0, "AI")),
    ("S01_GAME", start(0, "game")),
    ("S02_LLAMA_tag", start(1, "Llama")),
    ("S03_countup_364", start(2, "Three")),
    ("S03_Monetization", start(2, "ads")),
    ("S04_mark", start(3, "Muse")),
    ("S04_Ohio", start(3, "Ohio")),
    ("S05_646B", start(4, "sixty-four")),
    ("S05_UP26", start(4, "twenty-six")),
    ("S05_AD14", start(4, "Ad")),
    ("S06_bar1", start(5, "Thirty-four")),
    ("S06_FCF", start(5, "Free")),
    ("S07_highlight", start(6, "ten")),
    ("S07_2288B", start(6, "rose")),
    ("S08_COMEBACK", start(7, "comeback")),
    ("S08_underline", start(7, "one")),
    ("S09_mark", start(8, "Meta")),
    ("S09_OWN", start(8, "own")),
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
for name, filt in (("freeze", "freezedetect=n=-60dB:d=0.5"),
                   ("black", "blackdetect=d=0.5:pix_th=0.10")):
    r = subprocess.run(["ffmpeg", "-i", FINAL, "-vf", filt, "-f", "null", "-"],
                       capture_output=True, text=True)
    hits = [l for l in r.stderr.splitlines() if "freeze" in l or "black" in l]
    print(f"{name}: {len(hits)} segments")
    for h in hits:
        print("   ", h.strip())
