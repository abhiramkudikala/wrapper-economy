#!/usr/bin/env python3
"""QA scans for the rendered Sakhi Day 1 video.
- ffprobe: codec / 1080x1920 / 30fps / duration
- blackdetect: any black frames
- frozen frames: 1fps stills, mean abs diff between consecutive frames
- loudness: ffmpeg loudnorm measure (target -14 LUFS)
- transcript: whisper words vs locked script (alignment count)
Usage: python3 qa_scan.py <mp4> [words.json] [vo.txt]
"""
import json, os, subprocess, sys, re
import numpy as np

MP4 = sys.argv[1]
WORDS = sys.argv[2] if len(sys.argv) > 2 else None
VO_TXT = sys.argv[3] if len(sys.argv) > 3 else None
BASE = os.path.dirname(os.path.abspath(MP4))
FRAMES = os.path.join(BASE, "qa-frames-1fps")
os.makedirs(FRAMES, exist_ok=True)

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

print("== ffprobe ==")
r = run(["ffprobe", "-v", "error", "-show_entries",
         "stream=codec_type,codec_name,width,height,r_frame_rate",
         "-show_entries", "format=duration",
         "-of", "default=noprint_wrappers=1", MP4])
print(r.stdout)

print("== blackdetect ==")
r = run(["ffmpeg", "-i", MP4, "-vf", "blackdetect=d=0.2:pic_th=0.98:pix_th=0.10",
         "-an", "-f", "null", "-"])
blacks = [l for l in r.stderr.splitlines() if "black_start" in l]
print(f"black segments: {len(blacks)}")
for l in blacks[:10]:
    print(" ", l.strip())

print("== frozen-frame scan (1fps) ==")
run(["ffmpeg", "-y", "-v", "error", "-i", MP4, "-vf", "fps=1,scale=270:480",
     os.path.join(FRAMES, "f%04d.png")])
from PIL import Image
files = sorted(os.listdir(FRAMES))
diffs = []
prev = None
for f in files:
    a = np.asarray(Image.open(os.path.join(FRAMES, f)).convert("L"), dtype=np.float32)
    if prev is not None:
        diffs.append(float(np.mean(np.abs(a - prev))))
    prev = a
diffs = np.array(diffs)
print(f"frames: {len(files)} | mean diff: {diffs.mean():.2f} | min diff: {diffs.min():.2f} "
      f"| frozen(<0.5): {int((diffs < 0.5).sum())}")
for i, d in enumerate(diffs):
    if d < 0.5:
        print(f"  FROZEN? frame {i+1} -> {i+2}: diff {d:.2f}")

print("== loudness (loudnorm measure) ==")
r = run(["ffmpeg", "-i", MP4, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
         "-f", "null", "-"])
m = re.search(r"\{[^}]*\}", r.stderr, re.S)
if m:
    print(m.group(0))
else:
    print(r.stderr[-500:])

if WORDS and VO_TXT:
    print("== transcript alignment ==")
    words = json.load(open(WORDS))
    script = open(VO_TXT).read().strip().split()
    wlist = [w["word"].lower().strip(".,!?—–:;\"'()") for w in words]
    import difflib
    sm = difflib.SequenceMatcher(a=[w.lower().strip(".,!?—–:;\"'()") for w in script],
                                 b=wlist, autojunk=False)
    matched = sum(n for _, _, n in sm.get_matching_blocks())
    print(f"script words: {len(script)} | whisper words: {len(words)} | "
          f"aligned: {matched} | last word end: {words[-1]['end']}s")
