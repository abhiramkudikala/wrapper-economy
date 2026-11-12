#!/usr/bin/env python3
"""Re-time the apple-harbor composition from the REAL whisper word timings
(03-assets/audio/timings.json) after the Chatterbox VO lands.

Prints the new shot boundaries (F() ranges for Harbor.tsx) and the
shot-local pop time for every display, then updates
05-storyboard/storyboard.json with the real timings.

Shot word ranges (0-based, em dashes excluded, 207 words):
  S01 HOOK        0-13    S02 REVEAL     14-31   S03 PRIVACY    32-41
  S04 CLUSTERING  42-62   S05 UNIFIED    63-90   S06 BANDWIDTH  91-127
  S07 EXISTS      128-163 S08 CLARIS     164-185 S09 CLOSER     186-206
Shot N starts at its first word's start; ends at its last word's end.
The next shot starts where the previous ends (contiguous sequences).
Final shot ends at last word end + 1.4s end-card hold.
"""
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/apple-harbor")
timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]
assert len(words) == 207, f"expected 207 words, got {len(words)}"

SHOTS = [
    ("S01", 0, 13), ("S02", 14, 31), ("S03", 32, 41),
    ("S04", 42, 62), ("S05", 63, 90), ("S06", 91, 127),
    ("S07", 128, 163), ("S08", 164, 185), ("S09", 186, 206),
]

# Shot boundaries: start = first word start, end = last word end.
# S01 starts at 0.0 (first word start, usually ~0.0-0.3).
bounds = []
for name, a, b in SHOTS:
    s = words[a]["start"]
    e = words[b]["end"]
    bounds.append((name, s, e))
# Make contiguous: each shot starts where the previous ends, except S01
# which starts at its first word time.
for i in range(1, len(bounds)):
    name, s, e = bounds[i]
    bounds[i] = (name, bounds[i-1][2], e)
# End hold: last shot ends 1.4s after the last word.
name, s, e = bounds[-1]
bounds[-1] = (name, s, round(e + 1.4, 2))
total = bounds[-1][2]
print(f"total duration: {total:.2f}s ({round(total*30)} frames)")
print("\nShot boundaries (Harbor.tsx F() ranges):")
for name, s, e in bounds:
    print(f"  {name}: F({s:.2f}, {e:.2f})  ({e-s:.2f}s, {round((e-s)*30)}f)")

# Display pop times: (shot, label, word idx) -> shot-local time.
DISPLAYS = [
    ("S01", "hook_text", 0), ("S01", "second_line", 9), ("S01", "source_pill", 7),
    ("S02", "HARBOR", 16), ("S02", "leaked_week", 17), ("S02", "source_pill", 16),
    ("S03", "title", 32), ("S03", "hardware", 36), ("S03", "nothing_cloud", 38),
    ("S03", "source_pill", 34),
    ("S04", "macA", 45), ("S04", "macB", 51), ("S04", "80gbps", 54),
    ("S04", "pooled_bar", 57), ("S04", "source_pill", 53),
    ("S05", "title", 63), ("S05", "pc_card", 74), ("S05", "mac_card", 86),
    ("S06", "photo", 91), ("S06", "512gb", 95), ("S06", "bandwidth", 114),
    ("S06", "token_diagram", 116),
    ("S07", "free", 139), ("S07", "exo", 143), ("S07", "ollama", 147),
    ("S07", "lmstudio", 151), ("S07", "no_command", 159),
    ("S08", "apple_announced", 168), ("S08", "nothing", 170),
    ("S08", "leak_tag", 174), ("S08", "claris", 177), ("S08", "may_never", 182),
    ("S08", "source_pill", 168),
    ("S09", "will_apple", 201), ("S09", "have_it", 205),
]
start_of = {name: s for name, s, e in bounds}
print("\nShot-local pop times (edit into Harbor.tsx):")
for shot, label, idx in DISPLAYS:
    local = round(words[idx]["start"] - start_of[shot], 2)
    print(f"  {shot} {label:18s} word {idx:3d} ({words[idx]['text']:>12s})  at={local:.2f}")

# Update storyboard.json with real timings.
sb_path = f"{BASE}/05-storyboard/storyboard.json"
sb = json.load(open(sb_path))
for (name, s, e), shot in zip(bounds, sb["shots"]):
    assert shot["shot"] == name, f"{shot['shot']} != {name}"
    shot["start"] = round(s, 2)
    shot["end"] = round(e, 2)
    shot["state"] = "locked"
sb["duration_draft_s"] = round(total, 2)
sb["duration_frames"] = round(total * 30)
sb["notes"] = [n for n in sb.get("notes", []) if "Draft timings" not in n]
sb["notes"].append(f"Locked to real whisper timings {total:.2f}s (VO + 1.4s hold).")
json.dump(sb, open(sb_path, "w"), indent=1)
print(f"\nupdated {sb_path}")

# Update the composition duration in Harbor.tsx (manual: edit the
# durationInFrames value to the printed frame count).
print(f"\nHarbor.tsx: set durationInFrames={round(total*30)}")
print("Then re-run gen_captions.py and render.")
