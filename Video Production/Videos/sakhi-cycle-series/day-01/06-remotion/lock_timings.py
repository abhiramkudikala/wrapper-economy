#!/usr/bin/env python3
"""Lock the storyboard to real VO timings (whisper words.json).
- Beat boundaries = first/last whisper word of each beat.
- Shots split at sentence/word boundaries inside beats (see SPLITS).
- Writes src/timings.ts (SHOTS, CHIPS, TEASE_MORPH_T, VO_SECONDS).
- Updates 05-storyboard/storyboard.json: state -> locked, real start/end,
  chip highlight starts, and a locked note.
Run AFTER gen_captions.py (it shares the alignment code).
"""
import json, difflib, os

DAY = os.path.expanduser("~/workspace/content-creation/videos/sakhi-cycle-series/day-01")
BASE = os.path.join(DAY, "06-remotion")
FULL = open(os.path.join(BASE, "vo.txt")).read().strip()
words = json.load(open(os.path.join(BASE, "words.json")))

BEATS = [
    "Nobody tells you period pain isn't stomach pain.",
    "Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job.",
    "Her uterus is a muscle in a hard workout — squeezing, releasing, squeezing to push the old lining out.",
    "Tiny messengers called prostaglandins tell her uterus to squeeze — they peak in the first 48 hours, so day one squeezes hardest.",
    "Each squeeze is so strong it pinches off its blood supply. In bad cramps, that pressure can top 400 — about twenty times its resting level. No flow, no oxygen — that moment is the cramp.",
    "All that shedding? Just about 30 to 40 millilitres of blood for the whole period — two to three tablespoons.",
    "Quick check, babe — press your lower belly. That tight ache? That's the muscle, mid-workout.",
    "Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule.",
    "She explains your body one day at a time. Follow — tomorrow, Anu wakes up to Day 2: the lining keeps shedding, her flow at its heaviest, her first hormone shift under way.",
]
assert " ".join(BEATS) == FULL

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10",
        "twenty": "20", "thirty": "30", "forty": "40", "forty-eight": "48",
        "four-hundred": "400", "hundred": "100"}
def norm(w):
    w = w.lower().strip(".,!?—–:;\"'()")
    w = w.replace("millilitres", "milliliters")
    return NUMW.get(w, w)

script_lines = [s.split() for s in BEATS]
flat = [w for line in script_lines for w in line]
wlist = [norm(x["word"]) for x in words]
flat_n = [norm(w) for w in flat]
sm = difflib.SequenceMatcher(a=flat_n, b=wlist, autojunk=False)
s2w = {}
for a0, b0, n in sm.get_matching_blocks():
    for k in range(n):
        s2w[a0 + k] = b0 + k
print(f"aligned {len(s2w)}/{len(flat)} script words")

times = []
for i in range(len(flat)):
    if i in s2w:
        w = words[s2w[i]]
        times.append((w["start"], w["end"]))
    else:
        prev_i = max([j for j in s2w if j < i], default=None)
        next_i = min([j for j in s2w if j > i], default=None)
        if prev_i is not None and next_i is not None:
            ps, pe = words[s2w[prev_i]]["start"], words[s2w[prev_i]]["end"]
            ns = words[s2w[next_i]]["start"]
            frac = (i - prev_i) / (next_i - prev_i)
            t = pe + (ns - pe) * frac
            times.append((round(t, 2), round(t + 0.2, 2)))
        elif prev_i is not None:
            e = words[s2w[prev_i]]["end"]
            times.append((round(e + 0.05, 2), round(e + 0.25, 2)))
        else:
            s = words[s2w[next_i]]["start"]
            times.append((round(max(0, s - 0.25), 2), round(max(0, s - 0.05), 2)))

# word index offsets per beat
offsets, idx = [], 0
for line in script_lines:
    offsets.append(idx)
    idx += len(line)

def beat_word(beat_i, word_in_beat):
    return times[offsets[beat_i] + word_in_beat]

# Shot split points: (shot, beat_i, first-word-index-in-beat or None for beat start)
# Each shot starts at its first word; ends at the next shot's start.
SPLIT = [
    ("S01", 0, 0),    # beat 1 first half (split by time below)
    ("S02", 0, None), # beat 1 second half
    ("S03", 1, 0),    # "Anu woke up ... stomach."
    ("S04", 1, 12),   # "Her uterus, doing its job."
    ("S05", 2, 0),    # "... squeezing, releasing,"
    ("S06", 2, 12),   # "squeezing to push the old lining out."
    ("S07", 3, 0),    # "Tiny messengers ... squeeze —"
    ("S08", 3, 10),   # "they peak in the first 48 hours ..."
    ("S09", 4, 0),    # "Each squeeze ... blood supply."
    ("S10", 4, 11),   # "In bad cramps ... resting level."
    ("S11", 4, 26),   # "No flow, no oxygen — that moment is the cramp."
    ("S12", 5, 0),    # whole beat 6
    ("S13", 6, 0),    # whole beat 7
    ("S14", 7, 0),    # "Anu's not being dramatic — and neither are you."
    ("S15", 7, 9),    # "Her body isn't broken. ..."
    ("S16", 8, 0),    # whole beat 9
]
# S02 starts mid-beat-1: halfway between beat start and beat end by time.
b1_start, b1_end = times[0][0], times[len(script_lines[0]) - 1][1]
s02_start = round((b1_start + b1_end) / 2, 2)

starts = {}
for shot, bi, wi in SPLIT:
    if shot == "S02":
        starts[shot] = s02_start
    elif shot == "S01":
        starts[shot] = 0.0
    else:
        starts[shot] = beat_word(bi, wi)[0]

order = [s[0] for s in SPLIT]
vo_end = round(words[-1]["end"] + 0.6, 2)  # 0.6s tail for the final frame
shots = {}
for i, shot in enumerate(order):
    end = starts[order[i + 1]] if i + 1 < len(order) else vo_end
    shots[shot] = {"start": round(starts[shot], 2), "end": round(end, 2)}

chips = {}
for target in ("48", "400", "30"):
    for i, w in enumerate(flat):
        if norm(w) == target:
            chips[target] = times[i][0]
            break

# TEASE_MORPH_T: start of "first" in beat 9 ("her first hormone shift")
b9 = script_lines[8]
first_idx = [j for j, w in enumerate(b9) if norm(w) == "first"][0]
tease_morph = beat_word(8, first_idx)[0]

print("VO end (last word):", words[-1]["end"], "| composition end:", vo_end)
for shot in order:
    print(f"  {shot}: {shots[shot]['start']:6.2f}-{shots[shot]['end']:6.2f}")
print("CHIPS:", chips, "| TEASE_MORPH_T:", tease_morph)

ts = ["// LOCKED — generated by lock_timings.py from words.json (whisper).",
      "// Do not hand-edit; re-run lock_timings.py if the VO is re-recorded.",
      "export const SHOTS: Record<string, {start: number; end: number}> = {"]
for shot in order:
    ts.append(f"\t{shot}: {{start: {shots[shot]['start']}, end: {shots[shot]['end']}}},")
ts.append("};")
ts.append("")
ts.append("// Chip-pop times (seconds, global): start of the spoken number word.")
ts.append("export const CHIPS: Record<string, number> = {")
for k, v in chips.items():
    ts.append(f'\t"{k}": {v},')
ts.append("};")
ts.append("")
ts.append("// Global second where the Day 2 card finishes morphing in (word \"first\"")
ts.append("// in \"her first hormone shift under way\").")
ts.append(f"export const TEASE_MORPH_T = {tease_morph};")
ts.append("")
ts.append("// Total VO length in seconds (measured); composition duration = ceil * 30.")
ts.append(f"export const VO_SECONDS = {vo_end};")
ts.append("")
open(os.path.join(BASE, "src/timings.ts"), "w").write("\n".join(ts))
print("wrote src/timings.ts")

# Update storyboard.json -> locked
sb_path = os.path.join(DAY, "05-storyboard/storyboard.json")
sb = json.load(open(sb_path))
chip_claim = {"S08": ("c1", "48 hours"), "S10": ("c7", "400"), "S12": ("c2", "30")}
for row in sb:
    shot = row["shot"]
    row["start"] = shots[shot]["start"]
    row["end"] = shots[shot]["end"]
    row["state"] = "locked"
    if shot in chip_claim:
        claim, text = chip_claim[shot]
        row["highlight"] = {"claim": claim, "start": chips[{"S08": "48", "S10": "400", "S12": "30"}[shot]], "text": text}
json.dump(sb, open(sb_path, "w"), indent=1)
print("updated storyboard.json -> locked")
