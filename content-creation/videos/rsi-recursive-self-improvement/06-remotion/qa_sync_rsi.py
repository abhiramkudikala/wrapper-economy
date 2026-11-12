#!/usr/bin/env python3
"""Sync check for the RSI video: for EVERY key on-screen display, extract a
frame 0.2s BEFORE its word time (display must be ABSENT) and 0.1s AFTER
(display must be PRESENT). Frames land in out/qa-sync/ as
<nn>_<shot>_<label>_before.png / _after.png. View each pair and mark
pass/fail in 07-qa/qa-report.md.
Also prints the freeze/black/transcript check commands.
"""
import json, os, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/rsi-recursive-self-improvement"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

# (shot, label, word time) — times from 03-assets/audio/wordtimes.json.
CHECKS = [
    ("S01", "PHONE hook word", 2.00),
    ("S02", "MODEL v2 node", 4.76),
    ("S02", "counter 1.5x", 6.24),
    ("S03", "1965", 7.44),
    ("S03", "INTELLIGENCE EXPLOSION sweep", 10.88),
    ("S04", "ReST paper card", 15.94),
    ("S04", "ReST title sweep", 18.55),
    ("S06", "23 percent", 24.14),
    ("S07", "Memory Beyond Recall sweep", 26.54),
    ("S08", "80 percent", 31.86),
    ("S08", "4 MIN point", 34.86),
    ("S08", "12 HRS point", 36.60),
    ("S09", "ARGON OCT 13 chip", 39.28),
    ("S09", "14 DAYS chip", 39.82),
    ("S09", "INVITE-ONLY stamp", 43.10),
    ("S10", "Carbon line sweep", 46.20),
    ("S10", "Krypton sweep + ? chip", 49.96),
    ("S11", "25 DAYS", 54.38),
    ("S11", "KOLIBRI spec chip", 55.50),
    ("S11", "DeepSeek quote card", 57.20),
    ("S12", "Carbon row sweep", 60.86),
    ("S12", "NO GUARDRAILS stamp", 62.22),
    ("S12", "rival-win line", 63.88),
    ("S13", "LOOP CLOSES hero", 65.56),
    ("S14", "1 BILLION", 68.84),
    ("S15", "4GB", 70.30),
    ("S15", "IN TWO YEARS chip", 71.58),
    ("S15", "RSI glow", 72.90),
    ("S16", "PHONE echo word", 76.06),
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
