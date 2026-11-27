#!/usr/bin/env python3
"""Sync check for the Apple Siri video: for EVERY key on-screen display, extract a
frame 0.2s BEFORE its word time (display must be ABSENT) and 0.1s AFTER
(display must be PRESENT). Frames land in out/qa-sync/ as
<nn>_<shot>_<label>_before.png / _after.png. View each pair and mark
pass/fail in 07-qa/qa-report.md.
Also prints the freeze/black/transcript check commands."""
import json, os, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/apple-siri-agent"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (shot, label, word time) — times from 03-assets/audio/words.json.
CHECKS = [
    ("S01", "STOP FIXING SIRI hero", 3.06),
    ("S01", "BUILD AN AGENT hero", 4.50),
    ("S02", "15 YEARS count-up", 5.88),
    ("S02", "WAITS TO BE ASKED", 6.94),
    ("S03", "A QUESTION IN", 8.56),
    ("S03", "AN ANSWER OUT", 9.36),
    ("S04", "SHIPPED THIS FALL", 11.72),
    ("S04", "STILL CANT stamp", 14.36),
    ("S05", "OPENAI DOTS chip", 18.82),
    ("S05", "META MUSE chip", 19.82),
    ("S05", "XAI GROK chip", 20.36),
    ("S05", "checklist tick 1", 21.42),
    ("S05", "checklist tick 4", 22.60),
    ("S06", "TERNUS photo", 24.14),
    ("S06", "CEO SINCE SEPT 1 pill", 27.26),
    ("S07", "PRESSED stamp", 27.70),
    ("S07", "FEDERIGHI name card", 29.62),
    ("S08", "ACCELERATE stamp", 32.04),
    ("S08", "marker sweep", 33.08),
    ("S10", "45.8B count-up", 38.34),
    ("S10", "32 percent punch", 41.96),
    ("S11", "AS EARLY AS NEXT YEAR", 46.80),
    ("S11", "REPORTEDLY pill", 46.80),
    ("S12", "THE CATCH", 47.94),
    ("S12", "THE SKEPTIC", 49.86),
    ("S13", "PRIVACY chip", 51.72),
    ("S13", "SECURITY chip", 52.64),
    ("S13", "JOBS chip", 54.28),
    ("S14", "ROCKWELL photo", 55.66),
    ("S14", "MAY WALK AWAY", 58.22),
    ("S15", "15 YEARS ANSWERING", 60.24),
    ("S16", "FINISH THE JOB hero", 63.92),
    ("S16", "green ticks", 63.92),
]

print(f"displays to check: {len(CHECKS)}")
for i, (shot, label, t) in enumerate(CHECKS):
    safe = re.sub(r"[^A-Za-z0-9]+", "_", label).strip("_")[:28]
    for suffix, tt in (("before", max(0, t - 0.2)), ("after", t + 0.1)):
        out = f"{OUT}/{i:02d}_{shot}_{safe}_{suffix}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", f"{tt:.2f}", "-i", FINAL,
             "-frames:v", "1", "-vf", "scale=540:-1", out], check=True)
    print(f"  {i:02d} {shot} t={t:6.2f}  {label}")

print(f"\nframes in {OUT} — view each before/after pair.")
print("whisper transcript check:")
print(f"  cd {REM} && ~/whispenv/bin/python -c \"...\" (transcribe out/qa-final-audio.wav, small, beam 5)")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
print(f"  ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration -of json {FINAL}")
print(f"  ffmpeg -i {FINAL} -af ebur128=peak=true -f null - 2>&1 | tail -n 12")
