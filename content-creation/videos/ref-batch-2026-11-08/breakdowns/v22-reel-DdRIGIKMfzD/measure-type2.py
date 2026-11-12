"""Tight-box glyph-height measurement on 960x540 frames. %H = px/540*100."""
import numpy as np
from PIL import Image
BASE="/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v22-reel-DdRIGIKMfzD/manual-frames/"
def glyph_h(img, x0,x1,y0,y1, thr=40, frac=0.02):
    H,W = img.shape
    band = img[int(H*y0):int(H*y1), int(W*x0):int(W*x1)].astype(np.int16)
    med = np.median(band)
    diff = np.abs(band - med)
    rowwise = (diff > thr).mean(axis=1)
    is_text = rowwise > frac
    runs, s = [], None
    for i, v in enumerate(is_text):
        if v and s is None: s = i
        if not v and s is not None:
            runs.append((s, i - 1)); s = None
    if s is not None: runs.append((s, len(is_text) - 1))
    if not runs: return None, []
    return max(e - s + 1 for s, e in runs), runs
cases = [
 ("f001.jpg","caption Nvidia",      0.30,0.68, 0.38,0.68),
 ("f002.jpg","caption 86X",         0.35,0.60, 0.40,0.62),
 ("f008.jpg","offer $12.9B",        0.10,0.90, 0.36,0.56),
 ("f010.jpg","card Started in",     0.28,0.58, 0.40,0.58),
 ("f011.jpg","display 2016.",       0.05,0.98, 0.18,0.82),
 ("f020.jpg","display 2023",        0.05,0.98, 0.18,0.82),
 ("f030.jpg","clipboard $500m/$7b", 0.30,0.70, 0.48,0.62),
 ("f037.jpg","highlight $12.9b",    0.12,0.68, 0.52,0.74),
 ("f044.jpg","card Right now,",     0.38,0.62, 0.42,0.60),
 ("f058.jpg","clipboard cheap $",   0.12,0.68, 0.52,0.78),
 ("f066.jpg","display billion.",    0.50,1.00, 0.58,0.88),
 ("f067.jpg","caption Question is", 0.30,0.62, 0.52,0.72),
]
for path, name, x0,x1,y0,y1 in cases:
    img = np.asarray(Image.open(BASE+path).convert("L"))
    h, runs = glyph_h(img, x0,x1,y0,y1)
    if h: print(f"{path} {name}: {h}px@540 = {h/540*100:.1f}%H  runs={runs}")
    else: print(f"{path} {name}: none")
