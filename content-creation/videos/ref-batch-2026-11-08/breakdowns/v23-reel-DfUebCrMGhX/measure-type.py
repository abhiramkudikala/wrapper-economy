"""Measure caption / big-number text heights from 540x960 frames.
Method: in a y-band, a row counts as 'text' if >3% of its pixels differ from the
band median by >40 (works for both white-on-black and black-on-white).
Largest contiguous text run in the band = text height (px at 540x960).
Full-res height = 2x; % of frame height = px*2/1920*100.
"""
import sys, numpy as np
from PIL import Image

def text_runs(img, y0, y1):
    band = img[y0:y1].astype(np.int16)
    med = np.median(band)
    diff = np.abs(band - med)
    rowwise = (diff > 40).mean(axis=1)
    is_text = rowwise > 0.03
    runs, s = [], None
    for i, v in enumerate(is_text):
        if v and s is None: s = i
        if not v and s is not None:
            runs.append((s, i - 1)); s = None
    if s is not None: runs.append((s, len(is_text) - 1))
    return runs, rowwise

for path, bands in [
    ("f001.jpg", [("caption", 0.10, 0.30)]),
    ("f002.jpg", [("caption", 0.10, 0.30)]),
    ("f004.jpg", [("caption", 0.08, 0.30), ("gold $6.3B", 0.62, 0.85)]),
    ("f018.jpg", [("caption", 0.10, 0.30), ("x4 bar", 0.35, 0.65)]),
    ("f046.jpg", [("caption", 0.05, 0.25), ("formula", 0.50, 0.62)]),
    ("f092.jpg", [("caption", 0.05, 0.20), ("big number", 0.45, 0.60)]),
    ("f103.jpg", [("caption", 0.05, 0.20), ("big number", 0.55, 0.68)]),
    ("f125.jpg", [("caption", 0.05, 0.25), ("$2B/$3B", 0.62, 0.75)]),
    ("f130.jpg", [("caption", 0.05, 0.25), ("key digits", 0.35, 0.65)]),
    ("f137.jpg", [("caption", 0.05, 0.25)]),
]:
    img = np.asarray(Image.open(f"/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v23-reel-DfUebCrMGhX/manual-frames/{path}").convert("L"))
    H = img.shape[0]
    out = []
    for name, a, b in bands:
        runs, _ = text_runs(img, int(H*a), int(H*b))
        if runs:
            h = max(e - s + 1 for s, e in runs)
            out.append(f"{name}: {h}px@540 -> {h*2}px@1080 = {h*2/1920*100:.1f}%H")
        else:
            out.append(f"{name}: none")
    print(path, " | ".join(out))
