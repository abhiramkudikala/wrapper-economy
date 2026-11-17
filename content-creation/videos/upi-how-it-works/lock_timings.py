#!/usr/bin/env python3
"""Lock storyboard shot boundaries to real Kokoro VO word onsets (Reel 2).
Aligns the 8 script lines to whisper tokens (difflib), then for each of the
13 shots takes start = first word of its VO slice, end = start of next shot
(last shot ends at VO end + 0.6s tail). Shot slices are defined by
(line_idx, word_offset_within_line) so repeated words (UPI, super.money)
resolve to the right occurrence. Writes 05-storyboard/timings-locked.json
and 03-assets/audio/word_times.json (aligned script-word times).

Shot -> (line, offset) map (0-based lines from spoken.txt):
  S01 = line 0, offset 0   ("Why are there 40 UPI apps?")
  S02 = line 0, offset 6   ("Because UPI is not an app. It's a railway line...")
      NOTE: the storyboard draft put the S01/S02 boundary after "app." so
      the UPI logo would land in S02 on its word "UPI" (2nd occurrence,
      "Because UPI is not an app") while S01 stays logo-free per the
      hold-the-reveal note. The boundary is therefore at "Because", not
      after "app." — the shot count and VO text are unchanged.
  S03 = line 1, offset 0   ("Here's how it works...")
  S04 = line 2, offset 0   ("Google Pay, PhonePe, ...")
  S05 = line 2, offset 11  ("They're called TPAPs...")
  S06 = line 3, offset 0   ("The shares tell the story...")
  S07 = line 4, offset 0   ("UPI itself earns nothing...")
  S08 = line 5, offset 0   ("PhonePe has 657 million users...")
  S09 = line 5, offset 20  ("Navi gives you UPI free...")
  S10 = line 5, offset 29  ("super.money gives you cashback...")
  S11 = line 6, offset 0   ("And the referrals?...")
  S12 = line 6, offset 17  ("super.money matches your friend's cashback...")
  S13 = line 7, offset 0   ("Own the distribution first...")
"""
import json, difflib

BASE = "/home/hatch/workspace/content-creation/videos/upi-how-it-works"
sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))
spoken = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10"}
def norm(w):
    w = w.lower().strip(".,!?—–:;\"'()")
    return NUMW.get(w, w)

script_lines = [s.split() for s in spoken]
flat = [w for line in script_lines for w in line]
line_start = []
i = 0
for line in script_lines:
    line_start.append(i)
    i += len(line)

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

json.dump([{"word": w, "start": t[0], "end": t[1]} for w, t in zip(flat, times)],
          open(f"{BASE}/03-assets/audio/word_times.json", "w"), indent=1)
print("wrote 03-assets/audio/word_times.json")

SHOT_SLICES = [
    (0, 0),   # S01
    (0, 6),   # S02 "Because"
    (1, 0),   # S03
    (2, 0),   # S04
    (2, 11),  # S05 "They're"
    (3, 0),   # S06
    (4, 0),   # S07
    (5, 0),   # S08
    (5, 20),  # S09 "Navi"
    (5, 29),  # S10 "super.money"
    (6, 0),   # S11
    (6, 17),  # S12 "super.money"
    (7, 0),   # S13
]
shot_start_idx = []
for (li, off) in SHOT_SLICES:
    idx = line_start[li] + off
    assert idx < len(flat), f"slice out of range: line {li} off {off}"
    shot_start_idx.append(idx)
    print(f"  shot slice line {li} off {off}: first word '{flat[idx]}' (flat idx {idx})")
assert len(shot_start_idx) == len(sb), f"{len(shot_start_idx)} slices vs {len(sb)} shots"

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
