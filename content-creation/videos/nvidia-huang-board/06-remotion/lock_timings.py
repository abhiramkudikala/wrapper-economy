#!/usr/bin/env python3
"""Re-time the nvidia-huang-board composition from the REAL whisper word timings
(03-assets/audio/timings.json) after the Chatterbox VO lands.

Prints the new shot boundaries (F() ranges for NvidiaHuang.tsx) and the
shot-local pop time for every display, then updates
05-storyboard/storyboard.json with the real timings.

Shot word ranges (0-based, 175 words):
  S01 HOOK        0-8     S02 ANNOUNCE   9-24    S03 MEETING    25-33
  S04 TENURE      34-57   S05 KRESS      58-76   S06 SUCCESSION 77-86
  S07 PROXY       87-101  S08 MARKET     102-121 S09 FACE       122-150
  S10 CLOSE       151-174
Shot N starts at its first word's start; ends at its last word's end.
The next shot starts where the previous ends (contiguous sequences).
Final shot ends at last word end + 1.4s end-card hold.
"""
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-huang-board")
timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]
assert len(words) == 175, f"expected 175 words, got {len(words)}"

SHOTS = [
    ("S01", 0, 8), ("S02", 9, 24), ("S03", 25, 33),
    ("S04", 34, 57), ("S05", 58, 76), ("S06", 77, 86),
    ("S07", 87, 101), ("S08", 102, 121), ("S09", 122, 150),
    ("S10", 151, 174),
]

bounds = []
for name, a, b in SHOTS:
    s = words[a]["start"]
    e = words[b]["end"]
    bounds.append((name, s, e))
for i in range(1, len(bounds)):
    name, s, e = bounds[i]
    bounds[i] = (name, bounds[i-1][2], e)
name, s, e = bounds[-1]
bounds[-1] = (name, s, round(e + 1.4, 2))
total = bounds[-1][2]
print(f"total duration: {total:.2f}s ({round(total*30)} frames)")
print("\nShot boundaries (NvidiaHuang.tsx F() ranges):")
for name, s, e in bounds:
    print(f"  {name}: F({s:.2f}, {e:.2f})  ({e-s:.2f}s, {round((e-s)*30)}f)")

DISPLAYS = [
    ("S01", "hook_text", 0), ("S01", "second_line", 7),
    ("S02", "source_pill", 9), ("S02", "card", 10), ("S02", "highlight", 16),
    ("S03", "met_last_night", 27), ("S03", "huang_was_out", 31),
    ("S04", "source_pill", 35), ("S04", "photo", 36), ("S04", "founded_tag", 38),
    ("S04", "count33", 44),
    ("S05", "name", 58), ("S05", "source_pill", 59), ("S05", "photo", 60),
    ("S05", "cfo_tag", 65), ("S05", "interim_ceo", 67),
    ("S06", "does_not_believe", 81),
    ("S07", "proxy_card", 87), ("S07", "highlight", 95),
    ("S08", "chart", 102), ("S08", "source_pill", 109), ("S08", "minus86", 112),
    ("S08", "fell_further", 117),
    ("S09", "not_normal", 122), ("S09", "face_of", 138), ("S09", "ai_boom", 141),
    ("S09", "man_saw", 146),
    ("S10", "most_valuable", 154), ("S10", "build_plan", 166), ("S10", "without_huang", 172),
    ("S10", "logo", 172),
]
start_of = {name: s for name, s, e in bounds}
print("\nShot-local pop times (edit into NvidiaHuang.tsx):")
for shot, label, idx in DISPLAYS:
    local = round(words[idx]["start"] - start_of[shot], 2)
    print(f"  {shot} {label:18s} word {idx:3d} ({words[idx]['text']:>12s})  at={local:.2f}")

sb_path = f"{BASE}/05-storyboard/storyboard.json"
sb = json.load(open(sb_path))
shots = sb["shots"] if isinstance(sb, dict) else sb
for (name, s, e), shot in zip(bounds, shots):
    assert shot["shot"] == name, f"{shot['shot']} != {name}"
    shot["start"] = round(s, 2)
    shot["end"] = round(e, 2)
    shot["state"] = "locked"
if isinstance(sb, dict):
    sb["duration_draft_s"] = round(total, 2)
    sb["duration_frames"] = round(total * 30)
json.dump(sb, open(sb_path, "w"), indent=1)
print(f"\nupdated {sb_path}")

print(f"\nNvidiaHuang.tsx: set durationInFrames={round(total*30)}")
print("Then re-run gen_captions.py and render.")
