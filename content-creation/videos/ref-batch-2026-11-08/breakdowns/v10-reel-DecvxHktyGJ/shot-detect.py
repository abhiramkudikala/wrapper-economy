"""Shot-boundary detection for v10 (manual fallback): frame-diff curve at 10 fps.
Prints time + diff for every frame pair above threshold, plus the full per-second diff.
"""
import cv2
import numpy as np

cap = cv2.VideoCapture("/home/hatch/workspace/content-creation/references/reel-DecvxHktyGJ.mp4")
fps = cap.get(cv2.CAP_PROP_FPS)
print("fps", fps)
prev = None
i = 0
step = 3  # every 3rd frame = 10 fps
diffs = []
while True:
    ok, frame = cap.read()
    if not ok:
        break
    if i % step == 0:
        small = cv2.resize(frame, (180, 320))
        gray = cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32)
        if prev is not None:
            d = float(np.abs(gray - prev).mean())
            diffs.append((i / fps, d))
        prev = gray
    i += 1
cap.release()
diffs = np.array(diffs)
print("frames sampled:", len(diffs), "mean diff", round(float(diffs[:, 1].mean()), 2),
      "p50", round(float(np.percentile(diffs[:, 1], 50)), 2),
      "p90", round(float(np.percentile(diffs[:, 1], 90)), 2),
      "p99", round(float(np.percentile(diffs[:, 1], 99)), 2))
for thr in (8, 12, 18, 25):
    cuts = [round(float(t), 2) for t, d in diffs if d > thr]
    # merge within 0.4s
    merged = []
    for c in cuts:
        if not merged or c - merged[-1] > 0.4:
            merged.append(c)
    print(f"thr {thr}: {len(merged)} cuts:", merged)
print("--- top 40 diff peaks ---")
idx = np.argsort(diffs[:, 1])[::-1][:40]
for j in sorted(idx):
    print(f"{diffs[j,0]:6.2f}s diff {diffs[j,1]:6.1f}")
