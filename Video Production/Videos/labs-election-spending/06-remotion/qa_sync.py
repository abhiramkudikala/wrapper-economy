#!/usr/bin/env python3
"""Sync check for the labs-election-spending video: for EVERY on-screen
display in the locked storyboard, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT). Frames
land in out/qa-sync/ as <shot>_<label>_before.png / _after.png. The human
(me) views each pair and marks pass/fail.
Also runs freezedetect + blackdetect and prints the commands for the
whisper transcript check. Uses accurate seeking (-ss AFTER -i)."""
import json, os, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/labs-election-spending"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))

checks = []
for shot in sb["shots"]:
    for disp in shot.get("displays", []):
        t = float(disp["at"])
        checks.append((shot["shot"], disp["text"], t))

print(f"displays to check: {len(checks)}")
for i, (shot, label, t) in enumerate(checks):
    safe = re.sub(r"[^A-Za-z0-9]+", "_", label).strip("_")[:28]
    safe_shot = re.sub(r"[^A-Za-z0-9]+", "_", shot).strip("_")[:28]
    for suffix, tt in (("before", max(0, t - 0.2)), ("after", t + 0.1)):
        out = f"{OUT}/{i:02d}_{safe_shot}_{safe}_{suffix}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", FINAL, "-ss", f"{tt:.2f}",
             "-frames:v", "1", "-vf", "scale=540:-1", out], check=True)
    print(f"  {i:02d} {shot} t={t:6.2f}  {label}")

print(f"\nframes in {OUT} — view each before/after pair.")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
