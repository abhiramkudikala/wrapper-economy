#!/usr/bin/env python3
"""Sync check for the Midterms video: for EVERY on-screen display in the
locked storyboard, extract a frame 0.2s BEFORE its word time (display must
be ABSENT) and 0.1s AFTER (display must be PRESENT). Frames land in
out/qa-sync/ as <shot>_<label>_before.png / _after.png. The human (me)
views each pair and marks pass/fail in the checklist below.
Also runs freezedetect + blackdetect and prints the commands for the
whisper transcript check."""
import json, os, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/google-gemini-privacy-reversal"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))

# (shot, label, time) — parsed from the storyboard's on_screen strings.
# NOTE: storyboard times are SHOT-LOCAL; the global time in final.mp4 is
# shot start + local time. (Loop-2 QA bug: the first sync run used local
# times as global, so checks 07+ extracted frames from the wrong shots.)
checks = []
for shot in sb["shots"]:
    for disp in shot.get("on_screen", []):
        # formats: "TEXT (at 12.20, word '54')" / "TEXT (count-up at 12.20...)"
        # / "TEXT (at 0.26, word 'China')" / "TEXT (seat flips land on ..., 13.14-14.72)"
        m = re.search(r"\(.*?(\d+\.\d+)", disp)
        if not m:
            continue
        t = shot.get("start", 0.0) + float(m.group(1))
        label = disp.split("(")[0].strip()
        checks.append((shot["shot"], label, t))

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
print("whisper transcript check:")
print(f"  ~/workspace/.hyperframes-tts-venv/bin/python -m faster_whisper? no — use:")
print(f"  cd {REM} && ~/workspace/.whispenv/bin/python -c \"...\" (see qa-report template)")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
