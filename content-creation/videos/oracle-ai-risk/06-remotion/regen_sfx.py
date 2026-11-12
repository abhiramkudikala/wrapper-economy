#!/usr/bin/env python3
"""Regenerate out/sfx.wav + out/bed.wav for the Chatterbox VO.

Same sounds, same palette, same code path as make_sfx.py — only the
placement times move to the NEW timings.json word times (the old files
were placed at Kokoro word times and would land seconds off the new VO).
Backs up the old files as sfx-kokoro.wav / bed-kokoro.wav first.
Bed fade re-anchors to the new final line (S13 shot start): fade starts
2.5s before it, ends 0.5s into it (same relationship as the original
63->66s fade vs the 65.50s final line).
"""
import json
import os
import shutil
import sys

BASE = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk")
REM = os.path.join(BASE, "06-remotion")
sys.path.insert(0, REM)

T = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
W = T["words"]
S = T["shots"]


def w(text, occ=0):
    q = text.strip(".,!?—").lower()
    hits = [x for x in W if x["text"].strip(".,!?—").lower() == q]
    assert occ < len(hits), f"no {occ}th {text}"
    return hits[occ]["start"]


# Reuse the sound builders from make_sfx.py by importing it as a module is
# messy (it runs generation on import), so duplicate the EVENTS table here
# and exec only the synthesis part of make_sfx.py with patched constants.
import re

src = open(os.path.join(REM, "make_sfx.py")).read()
# Cut off at the EVENTS definition; we supply our own.
head = src.split("# (time_s, sound)")[0]
ns = {}
exec(compile(head, "make_sfx_head", "exec"), ns)

EVENTS = [
    (w("biggest", 0), ns["pop"]()),
    (w("biggest", 1), ns["pop"]()),
    (w("Oracle.", 0), ns["ding"]()),
    (w("rent"), ns["pop"]()),
    (w("signed."), ns["pop"]()),
    (w("Six", 0), ns["chime"]()),
    (w("promised,"), ns["ding"]()),
    (w("Seventy-five"), ns["chime"]()),
    (w("forty-three"), ns["ding"]()),
    (S[8]["start"], ns["thud"]()),
    (w("negative"), ns["pop"]()),
    (w("fifty-five"), ns["ding"]()),
    (w("bull"), ns["ding"]()),
    (w("bear"), ns["thud"]()),
    (w("What"), ns["ding"]()),
]
DUR = T["duration_s"]
SR = 48000
print("events (new times):")
for t, _ in EVENTS:
    print(f"  {t:6.2f}")
print(f"DUR {DUR}s")

import numpy as np
import soundfile as sf

for old in ("sfx.wav", "bed.wav"):
    p = os.path.join(REM, "out", old)
    if os.path.exists(p) and not os.path.exists(os.path.join(REM, "out", old.replace(".wav", "-kokoro.wav"))):
        shutil.copy(p, os.path.join(REM, "out", old.replace(".wav", "-kokoro.wav")))
        print("backed up", old)

track = np.zeros(int(DUR * SR), dtype=np.float32)
for t0, sig in EVENTS:
    start = int(round(t0 * SR))
    end = min(len(track), start + len(sig))
    track[start:end] += sig[: end - start]
peak = np.max(np.abs(track))
print(f"events: {len(EVENTS)}  peak before limit: {peak:.3f}")
if peak > 0.7:
    track = track * (0.7 / peak)
sf.write(os.path.join(REM, "out", "sfx.wav"), track, SR)
print(f"wrote out/sfx.wav ({DUR}s, {SR} Hz, mono)")

n = int(DUR * SR)
t = np.arange(n) / SR
lfo = 1.0 + 0.25 * np.sin(2 * np.pi * 0.08 * t)
bed = (
    0.02 * np.sin(2 * np.pi * 55.0 * t)
    + 0.02 * np.sin(2 * np.pi * 82.41 * t)
    + 0.014 * np.sin(2 * np.pi * 110.0 * t)
) * lfo
bed[: int(0.5 * SR)] *= np.linspace(0.0, 1.0, int(0.5 * SR))
fo0, fo1 = int((S[12]["start"] - 2.5) * SR), int((S[12]["start"] + 0.5) * SR)
bed[fo0:fo1] *= np.linspace(1.0, 0.0, fo1 - fo0)
bed[fo1:] = 0.0
sf.write(os.path.join(REM, "out", "bed.wav"), bed.astype(np.float32), SR)
print(f"wrote out/bed.wav ({DUR}s, bed fade {S[12]['start'] - 2.5:.2f}->"
      f"{S[12]['start'] + 0.5:.2f}s, peak {np.max(np.abs(bed)):.3f})")
