#!/usr/bin/env python3
"""Sync check for the NVIDIA / Jensen Huang video: for EVERY on-screen
display in the locked storyboard (top-level `displays` in
05-storyboard/storyboard.json — 28 entries, global times), extract a frame
0.2s BEFORE its word time (display must be ABSENT) and 0.1s AFTER
(display must be PRESENT). Frames land in out/qa-sync/ as
<nn>_<shot>_<label>_before.png / _after.png. The human (me) views each
pair and marks pass/fail in the QA report.
Also prints the freeze/black detect commands and the whisper transcript
check command. Shot labels are sanitized (the midterms gotcha: '/' in a
label breaks the output path).
"""
import json, os, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/nvidia-huang-affair"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))
checks = [(d["shot"], d["text"], float(d["at"])) for d in sb["displays"]]
# Extra display in the build but not in the storyboard's display list:
# S06 "SENIOR EXECUTIVE" MonoTag, local 3.98 -> global 19.80 + 3.98 = 23.78
# (spoken: "A senior executive at Megaspeed" — word-timed, in the code).
checks.append(("S06", "SENIOR EXECUTIVE", 23.78))
checks.sort(key=lambda c: c[2])

print(f"displays to check: {len(checks)}")
for i, (shot, label, t) in enumerate(checks):
    safe = re.sub(r"[^A-Za-z0-9]+", "_", label).strip("_")[:28]
    for suffix, tt in (("before", max(0, t - 0.2)), ("after", t + 0.1)):
        out = f"{OUT}/{i:02d}_{shot}_{safe}_{suffix}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", f"{tt:.2f}", "-i", FINAL,
             "-frames:v", "1", "-vf", "scale=540:-1", out], check=True)
    print(f"  {i:02d} {shot} t={t:6.2f}  {label}")

print(f"\nframes in {OUT} — view each before/after pair.")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
print("transcript check (tiny model, no VAD):")
print(f"  ffmpeg -y -v error -i {FINAL} -vn -ac 1 -ar 16000 /tmp/nv-qa-audio.wav  (use workspace path, /tmp is full)")
print(f"  python3 ~/workspace/.vn_en_novad.py <wav> <txt>  then diff vs 01-script/script.md")
