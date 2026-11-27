#!/usr/bin/env python3
"""Re-time src/Chips.tsx to the Chatterbox VO timings (03-assets/audio/timings.json).
ONLY timing-derived values change:
  - durationInFrames + header timing comment
  - Sequence F(start, end) boundaries (8, in file order)
  - Camera frames={} per shot (8, in file order; = shot length in frames)
  - every at={} / hlAt={} display-event offset (32, in file order)
  - shot range in each S0x section comment
Nothing visual, no text, no transition, no layout change.
Run: python3 update_chips.py  (from 06-remotion/)
Verifies the old values match the Kokoro build before replacing, so a
stale file fails loudly instead of silently mis-aligning."""
import json
import re
import sys

BASE = "/home/hatch/workspace/content-creation/videos/ai-steals-car-chips"
T = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
CHIPS = f"{BASE}/06-remotion/src/Chips.tsx"
src = open(CHIPS).read()

shots = T["shots"]
assert len(shots) == 8
duration_s = T["duration_s"]
vo_end = T["vo_end_s"]
words = T["words"]


def local(shot_idx, text, occ=0):
    s = shots[shot_idx]["start"]
    e = shots[shot_idx]["end"]
    hits = [w for w in words
            if s <= w["start"] < e
            and w["text"].strip(".,!?—–:;\"'()").lower() == text.lower()]
    assert len(hits) > occ, f"word {text!r} not found in shot {shot_idx + 1}"
    return round(hits[occ]["start"] - s, 2)


EST = [round(shots[i]["first_word_start"] - shots[i]["start"], 2) for i in range(8)]
assert EST[0] == 0.0 and all(v == 0.15 for v in EST[1:]), EST  # S01 first word at 0.0, so no -0.15 lead-in

# at=/hlAt= values in FILE ORDER: ("ZERO"|"EST"|word, shot_idx)
ORDER = [
    ("ZERO", 0), ("expensive", 0), ("harder", 0),
    ("two", 1), ("squeezing", 1),
    ("EST", 2), ("totally", 2), ("EST", 2), ("cheap", 2), ("suppliers", 2),
    ("EST", 3), ("many", 3), ("EST", 3), ("shifting", 3),
    ("ZERO", 4), ("twist", 4), ("twist", 4), ("twist", 4), ("Cars", 4),
    ("diodes", 4), ("transistors", 4), ("basic", 4),
    ("factories", 5), ("higher-margin", 5), ("lagged", 5),
    ("suffering", 6), ("quite", 6), ("Not", 6), ("No", 6), ("warning", 6),
    ("reaching", 7), ("driveway", 7),
]
new_at = []
for kind, si in ORDER:
    if kind == "ZERO":
        new_at.append(0)
    elif kind == "EST":
        new_at.append(0.15)
    else:
        new_at.append(local(si, kind))

# --- verify old values match the Kokoro build ---
OLD_AT = [0, 2.36, 3.6, 0.87, 3.89, 0.15, 7.27, 0.15, 1.13, 9.15,
          0.15, 11.37, 0.15, 8.01, 0, 0.55, 0.55, 0.55, 4.45, 6.25, 7.01,
          7.87, 1.17, 4.51, 8.15, 1.48, 1.82, 3.68, 5.14, 7.38, 3.71, 4.17]
pat = re.compile(r"(at|hlAt)=\{([0-9.]+)\}")
found = [(m.group(1), float(m.group(2))) for m in pat.finditer(src)]
assert len(found) == len(ORDER) == 32, f"at/hlAt count {len(found)}"
olds = [v for _, v in found]
assert olds == OLD_AT, f"old at values drifted: {olds}"

# --- apply replacements ---
out = src
out = out.replace("durationInFrames={2128} // 70.92s * 30fps (VO 69.52s + 1.4s hold)",
                  "durationInFrames={" + str(round(duration_s * 30)) + "} // "
                  f"{duration_s}s * 30fps (VO {vo_end}s + 1.4s hold)")
out = out.replace("// Timings: 03-assets/audio/timings.json (whisper-aligned, 185/185 words,\n// match ratio 1.0). Duration 70.92s (VO ends 69.52s + 1.4s end-card hold).",
                  f"// Timings: 03-assets/audio/timings.json (whisper-aligned, 185/185 words,\n// match ratio 1.0). Duration {duration_s}s (VO ends {vo_end}s + 1.4s end-card hold). Chatterbox TTS default voice (re-voice 2026-11-11).")

# Sequence boundaries, in file order
old_F = [(0, 5.21), (5.21, 11.25), (11.25, 24.05), (24.05, 36.53),
         (36.53, 45.77), (45.77, 55.22), (55.22, 64.97), (64.97, 70.92)]
fpat = re.compile(r"F\(([0-9.]+), ([0-9.]+)\)")
fm = fpat.findall(out)
assert [(float(a), float(b)) for a, b in fm] == old_F, fm
idx = [0]
def f_repl(m):
    i = idx[0]; idx[0] += 1
    return f"F({shots[i]['start']}, {shots[i]['end']})"
out = fpat.sub(f_repl, out)

# Camera frames, in file order
old_cam = [156, 181, 384, 374, 277, 284, 293, 179]
cpat = re.compile(r"frames=\{(\d+)\}")
cm = [int(v) for v in cpat.findall(out)]
assert cm == old_cam, cm
idx = [0]
def c_repl(m):
    i = idx[0]; idx[0] += 1
    return "frames={%d}" % round((shots[i]["end"] - shots[i]["start"]) * 30)
out = cpat.sub(c_repl, out)

# at / hlAt, in file order
idx = [0]
def at_repl(m):
    i = idx[0]; idx[0] += 1
    v = new_at[i]
    return f"{m.group(1)}={{{v:g}}}"
out = pat.sub(at_repl, out)

# Shot ranges in section comments
for i, s in enumerate(shots):
    old = old_F[i]
    out = out.replace(f"S{i+1:02d} — ", f"S{i+1:02d} — ", 1)  # no-op guard
    out = out.replace(f"({old[0]:.2f}–{old[1]:.2f})", f"({s['start']:.2f}–{s['end']:.2f})")

open(CHIPS, "w").write(out)
print(f"duration {duration_s}s -> {round(duration_s * 30)} frames; VO ends {vo_end}s")
for i, s in enumerate(shots):
    print(f"  S{i+1:02d} {s['start']:6.2f}–{s['end']:6.2f}  frames={round((s['end']-s['start'])*30)}")
print("new at/hlAt:", new_at)
print("wrote", CHIPS)
