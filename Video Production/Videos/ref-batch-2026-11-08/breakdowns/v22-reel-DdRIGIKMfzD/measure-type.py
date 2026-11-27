"""Measure caption / display-type heights from 960x540 frames.
Method: in a y-band, a row counts as 'text' if >3% of its pixels differ from the
band median by >40. Largest contiguous text run = text height (px at 540).
% of frame height = px/540*100 (same at full 1916x1078).
"""
import numpy as np
from PIL import Image
BASE="/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v22-reel-DdRIGIKMfzD/manual-frames/"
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
    return runs
for path, bands in [
    ("f001.jpg", [("caption Nvidia", 0.35, 0.70)]),
    ("f002.jpg", [("caption 86X", 0.35, 0.70)]),
    ("f006.jpg", [("offer number", 0.42, 0.55)]),
    ("f008.jpg", [("offer $12.9B", 0.35, 0.60)]),
    ("f010.jpg", [("card Started in", 0.35, 0.60)]),
    ("f011.jpg", [("display 2016.", 0.15, 0.85)]),
    ("f018.jpg", [("card phrase", 0.35, 0.60)]),
    ("f020.jpg", [("display 2023", 0.15, 0.85)]),
    ("f021.jpg", [("Verge headline", 0.30, 0.55)]),
    ("f028.jpg", [("caption said.", 0.45, 0.70)]),
    ("f030.jpg", [("clipboard $500m/$7b", 0.45, 0.62)]),
    ("f037.jpg", [("highlight $12.9 billion.", 0.45, 0.80)]),
    ("f044.jpg", [("card Right now,", 0.40, 0.60)]),
    ("f051.jpg", [("caption Face,", 0.30, 0.55)]),
    ("f058.jpg", [("clipboard cheap.", 0.45, 0.80)]),
    ("f066.jpg", [("display billion.", 0.55, 0.90)]),
    ("f067.jpg", [("caption Question is", 0.50, 0.75)]),
]:
    img = np.asarray(Image.open(BASE+path).convert("L"))
    H = img.shape[0]
    out = []
    for name, a, b in bands:
        runs = text_runs(img, int(H*a), int(H*b))
        if runs:
            h = max(e - s + 1 for s, e in runs)
            out.append(f"{name}: {h}px@540 = {h/540*100:.1f}%H")
        else:
            out.append(f"{name}: none")
    print(path, " | ".join(out))
