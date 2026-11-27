from PIL import Image
import numpy as np

def row_profile(path, y0, y1, x0=50, x1=560, thr=180):
    im = np.array(Image.open(path).convert("L"))
    prof = []
    for y in range(y0, y1):
        cnt = int((im[y, x0:x1] > thr).sum())
        prof.append((y, cnt))
    # print contiguous bands with count > 20
    bands = []
    start = None
    for y, cnt in prof:
        if cnt > 20 and start is None:
            start = y
        elif cnt <= 20 and start is not None:
            bands.append((start, y-1))
            start = None
    if start is not None:
        bands.append((start, y1-1))
    return bands

print("f_83 face caption bands (y 600-850):", row_profile("frames/f_83.png", 600, 850))
print("f_0.5 pill caption bands (y 500-620):", row_profile("frames/f_0.5.png", 500, 620))
print("f_86.2 face caption bands (y 600-850):", row_profile("frames/f_86.2.png", 600, 850))
print("f_15 Queue title bands (y 80-180):", row_profile("frames/f_15.png", 80, 180, x0=150, x1=450))
print("f_45.5 Back pressure bands (y 60-170):", row_profile("frames/f_45.5.png", 60, 170, x0=80, x1=530))
print("f_40 NO WAITING bands (y 80-320):", row_profile("frames/f_40.png", 80, 320, x0=100, x1=500, thr=100))
