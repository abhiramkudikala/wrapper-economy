#!/usr/bin/env python3
"""Re-time the nvidia-future-after-huang composition from the REAL whisper word timings
(03-assets/audio/timings.json) after the Chatterbox VO lands.

Prints the new shot boundaries (F() ranges for NvidiaFuture.tsx) and the
shot-local pop time for every display, then updates
05-storyboard/storyboard.json with the real timings.

Shot word ranges (0-based, 140 words):
  S01 HOOK   0-16   S02 QUESTION 17-31  S03 VERDICT 32-42  S04 CHIPS 43-60
  S05 WINDOW 61-82  S06 TEAMUP 83-99   S07 JOBS 100-126  S08 CLOSE 127-139
Shot N starts at its first word's start; ends at its last word's end.
The next shot starts where the previous ends (contiguous sequences).
Final shot ends at last word end + 1.4s end-card hold.
"""
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang")
timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]
assert len(words) == 140, f"expected 140 words, got {len(words)}"

SHOTS = [
    ("S01", 0, 16), ("S02", 17, 31), ("S03", 32, 42), ("S04", 43, 60),
    ("S05", 61, 82), ("S06", 83, 99), ("S07", 100, 126), ("S08", 127, 139),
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
print("\nShot boundaries (NvidiaFuture.tsx F() ranges):")
for name, s, e in bounds:
    print(f"  {name}: F({s:.2f}, {e:.2f})  ({e-s:.2f}s, {round((e-s)*30)}f)")

DISPLAYS = [
    ("S01", "source_pill", 0), ("S01", "hook_text", 4), ("S01", "second_line", 8),
    ("S02", "source_pill", 17), ("S02", "personal_line", 17), ("S02", "future_text", 25), ("S02", "logo", 27),
    ("S03", "chart", 32), ("S03", "source_pill", 32), ("S03", "not_for_long", 40),
    ("S04", "header", 43), ("S04", "card_amazon", 50), ("S04", "card_openai", 51),
    ("S04", "card_google", 52), ("S04", "card_microsoft", 57),
    ("S05", "window_text", 61), ("S05", "logo_amd", 67), ("S05", "logo_intel", 68),
    ("S05", "logo_terafab", 70), ("S05", "panic", 71),
    ("S06", "teamup_text", 83), ("S06", "terafab_image", 89), ("S06", "huang_photo", 99),
    ("S07", "kicked_out", 107), ("S07", "begged_back", 113), ("S07", "jobs_photo", 123),
    ("S08", "close_text", 134), ("S08", "logo", 134),
]
start_of = {name: s for name, s, e in bounds}
print("\nShot-local pop times (edit into NvidiaFuture.tsx):")
for shot, label, idx in DISPLAYS:
    local = round(words[idx]["start"] - start_of[shot], 2)
    print(f"  {shot} {label:18s} word {idx:3d} ({words[idx]['text']:>12s})  at={local:.2f}")

sb_path = f"{BASE}/05-storyboard/storyboard.json"
if not os.path.exists(sb_path):
    print(f"\nno {sb_path} (storyboard.md only) - skipping storyboard.json update")
    print(f"\nNvidiaFuture.tsx: set durationInFrames={round(total*30)}")
    print("Then re-run gen_captions.py and render.")
    raise SystemExit(0)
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

print(f"\nNvidiaFuture.tsx: set durationInFrames={round(total*30)}")
print("Then re-run gen_captions.py and render.")
