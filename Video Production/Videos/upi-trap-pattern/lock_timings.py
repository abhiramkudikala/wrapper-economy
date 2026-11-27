#!/usr/bin/env python3
"""Lock storyboard shot boundaries to real Kokoro VO word onsets.
Aligns the 7 script lines to whisper tokens (difflib), then for each of the
12 shots takes start = first word of its VO line, end = start of next shot
(last shot ends at VO end + 0.6s tail). Also resolves every display landing
word to a real timestamp. Writes 05-storyboard/timings-locked.json."""
import json, re, difflib

BASE = "/home/hatch/workspace/content-creation/videos/upi-trap-pattern"
sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))
spoken = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10"}
def norm(w):
    w = w.lower().strip(".,!?—–:;\"'()")
    return NUMW.get(w, w)

flat = [w for line in spoken for w in line.split()]
wlist = [norm(x["word"]) for x in words]
flat_n = [norm(w) for w in flat]
sm = difflib.SequenceMatcher(a=flat_n, b=wlist, autojunk=False)
s2w = {}
for a0, b0, n in sm.get_matching_blocks():
    for k in range(n):
        s2w[a0 + k] = b0 + k
print(f"aligned {len(s2w)}/{len(flat)} script words; whisper tokens: {len(words)}")
print("unmatched:", [flat[i] for i in range(len(flat)) if i not in s2w])

times = []
for i in range(len(flat)):
    if i in s2w:
        w = words[s2w[i]]
        times.append((w["start"], w["end"]))
    else:
        prev_i = max([j for j in s2w if j < i], default=None)
        next_i = min([j for j in s2w if j > i], default=None)
        if prev_i is not None and next_i is not None:
            pe = words[s2w[prev_i]]["end"]; ns = words[s2w[next_i]]["start"]
            frac = (i - prev_i) / (next_i - prev_i)
            t = pe + (ns - pe) * frac
            times.append((round(t, 2), round(t + 0.2, 2)))
        elif prev_i is not None:
            e = words[s2w[prev_i]]["end"]
            times.append((round(e + 0.05, 2), round(e + 0.25, 2)))
        else:
            s = words[s2w[next_i]]["start"]
            times.append((round(max(0, s - 0.25), 2), round(max(0, s - 0.05), 2)))

# Map each storyboard shot to its VO line start index in `flat`.
# Shots follow the script lines in order; S01..S12 map to lines as:
# S01=L1a, S02=L2a, S03=L2b, S04=L3a, S05=L3b, S06=L4a, S07=L4b,
# S08=L5a, S09=L5b, S10=L6a, S11=L6b, S12=L7.
# Split each line at the shot boundary markers (first word of each shot VO).
shot_first_words = [
    "UPI",      # S01 L1 start
    "UPI",      # S02 L2 start (2nd UPI)
    "One",      # S03 L2 "One in three..."
    "Now",      # S04 L3 start
    "Announced",# S05 L3 "Announced in September..."
    "And",      # S06 L4 start
    "In",       # S07 L4 "In July 2025..."
    "Jio",      # S08 L5 start
    "Then",     # S09 L5 "Then, April 2017..."
    "Android",  # S10 L6 start
    "Europe",   # S11 L6 "Europe fined..."
    "Free",     # S12 L7 start
]
# Walk flat words in order, matching each shot's first word in sequence.
idx = 0
shot_start_idx = []
for target in shot_first_words:
    while idx < len(flat) and norm(flat[idx]) != norm(target):
        idx += 1
    assert idx < len(flat), f"shot first word not found: {target}"
    shot_start_idx.append(idx)
    idx += 1
print("shot first-word script indices:", shot_start_idx)

vo_end = words[-1]["end"]
locked = []
for s_i, shot in enumerate(sb):
    st_i = shot_start_idx[s_i]
    start = times[st_i][0]
    if s_i + 1 < len(sb):
        end = times[shot_start_idx[s_i + 1]][0]
    else:
        end = round(vo_end + 0.6, 2)
    locked.append({
        "shot": shot["shot"],
        "start": round(start, 2),
        "end": round(end, 2),
        "duration": round(end - start, 2),
        "draft_start": shot["start"],
        "draft_end": shot["end"],
    })
    print(f"  {shot['shot']}: {start:6.2f}-{end:6.2f} ({end-start:5.2f}s)  draft was {shot['start']}-{shot['end']}")

total = locked[-1]["end"]
print(f"total duration: {total:.2f}s (VO {vo_end:.2f}s + 0.6s tail)")
out = {"vo_duration": vo_end, "total_duration": total, "shots": locked}
json.dump(out, open(f"{BASE}/05-storyboard/timings-locked.json", "w"), indent=1)
print("wrote 05-storyboard/timings-locked.json")
