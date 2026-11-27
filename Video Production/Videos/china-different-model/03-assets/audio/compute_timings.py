#!/usr/bin/env python3
"""Align the locked china-different-model script to the NEW whisper word
timings (03-assets/audio/words.json, Chatterbox VO) and emit
03-assets/audio/timings.json with per-word times, per-shot boundaries,
and the display-event local offsets the composition (06-remotion/src/China.tsx)
uses.

This video has NO compute_timings.py of its own (unlike ai-steals-car-chips):
its shot boundaries and display times were hand-derived from words.json.
Mechanism recovered from the Kokoro build (verified against words-kokoro.json
and China.tsx):
- Shot start = start of its anchor word: S01 "America", S02 "Stanford's",
  S03 "gap" (last word of S02's VO line — the S03 chart cuts in on "gap"),
  S04 "And", S05 "Alibaba's", S06 "Then", S07 "And", S08 "Its",
  S09 "America", S10 "So". Shots are contiguous; last shot ends at duration.
- Duration = last word end + 0.35s, rounded to 0.1s (Kokoro: 73.68+0.35=74.03->74.0).
- Display events are shot-local word starts, EXCEPT the preserved deltas:
  S03 2.7% hero startAt = "2.7" start + 0.49 (count-up lands mid-number);
  S04 REASONING tag = "DeepSeek" start - 0.15; S04 QWEN card = "gave" - 0.10;
  S04 ALIBABA tag = "its" + 0.06; S06 295k count-up = "China" (installed) start
  (counter runs while "China installed 295..." is spoken, dur 1.6);
  S09 bars = "Twenty-three" start - 0.04; S10 LAYERS pop = FOUR pop + 0.30.
- Camera frames = round(shot duration * 30) (verified against old build).

Whisper quirks handled by explicit merges/normalisation (reported, not hidden):
- "2" + ".7%." -> "2.7"; "295" + ",000" -> "295,000"; "34" + ",000" -> "34,000"
- "2095" + ",000" -> "295,000" (verified Whisper mishearing, see merge code)
- "over" + "taking" -> "overtaking"; hyphen splits rejoined ("five" + "-year")
- DeepSeq/Quen/Lama mishearings -> DeepSeek/Qwen/Llama; "centers" -> centres
- Number words -> digits (twenty-three -> 23, fifty -> 50, ninety -> 90, ...)
Any remaining mismatch is printed by difflib and listed explicitly.
"""
import json, math, os, re, difflib

BASE = os.path.expanduser("~/workspace/content-creation/videos/china-different-model")
sb = json.load(open(f"{BASE}/05-storyboard/storyboard.json"))
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))
spoken = open(f"{BASE}/01-script/spoken.txt").read().strip()
flat_script = spoken.split()
print(f"script words: {len(flat_script)} | whisper tokens: {len(words)}")

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10",
        "twenty": "20", "fourteen": "14", "fifty-one": "51", "thirty-seven": "37",
        "ninety": "90", "fifty": "50", "thirty": "30", "twelve": "12",
        "thirteen": "13", "fifteen": "15", "sixty-five": "65", "sixty": "60",
        "forty": "40", "forty-nine": "49", "seventy-four": "74",
        "sixty-four": "64", "twenty-seven": "27", "twenty-three": "23"}

def norm(w):
    w = w.lower()
    if w.strip(".,!?") == "%":
        return "percent"
    w = w.strip(".,!?%—–:;\"'()")
    # Exact-match only: substring replaces corrupt good words
    # ("llama" contains "lama" -> "lllama").
    if w == "deepseq":
        w = "deepseek"
    elif w in ("qn", "quen"):
        w = "qwen"
    elif w == "lama":
        w = "llama"
    w = w.replace("centers", "centres").replace("center", "centre")
    return NUMW.get(w, w)

# ---- merge split-number whisper tokens into script-shaped units ----
raw = [(w["word"], w["start"], w["end"]) for w in words]
units = []
i = 0
while i < len(raw):
    txt, s, e = raw[i]
    low = txt.lower().strip(".,!?%")
    nxt = raw[i + 1] if i + 1 < len(raw) else None
    if low == "over" and nxt and nxt[0].lower().strip(".,!?%") == "taking":
        units.append(("overtaking", s, nxt[2])); i += 2
    elif low == "2095" and nxt and nxt[0].strip().startswith(",000"):
        # Verified Whisper mishearing of the locked "295,000": the token spans
        # 28.40-29.18s (0.78s, one compact number) and chunk 08 is 3.88s for
        # 8 words — "two thousand ninety-five thousand" would be far longer.
        units.append(("295,000", s, nxt[2])); i += 2
    elif nxt and nxt[0].startswith("-"):
        units.append((txt + nxt[0], s, nxt[2])); i += 2
    elif nxt and low.isdigit() and re.match(r"^[.,]\d", nxt[0].strip()):
        units.append((txt + nxt[0], s, nxt[2])); i += 2
    else:
        units.append((txt, s, e)); i += 1
print(f"whisper units after merges: {len(units)}")

# ---- storyboard VO lines must concatenate to the locked script ----
sb_lines = [s["vo"].split() for s in sb["shots"]]
sb_flat = [w for line in sb_lines for w in line]
assert sb_flat == flat_script, (
    "storyboard VO lines do not concatenate to spoken.txt:\n"
    + "\n".join(f"  {tag}: script={a} sb={b}" for tag, a, b in
                difflib.SequenceMatcher(a=flat_script, b=sb_flat).get_opcodes() if tag != "equal"))
print(f"storyboard VO lines == locked script ({len(flat_script)} words)")

# ---- difflib alignment, script words -> whisper units ----
script_n = [norm(w) for w in flat_script]
units_n = [norm(u[0]) for u in units]
sm = difflib.SequenceMatcher(a=script_n, b=units_n, autojunk=False)
print("match ratio:", round(sm.ratio(), 4))
for tag, a0, a1, b0, b1 in sm.get_opcodes():
    if tag != "equal":
        print(f"  {tag}: script[{a0}:{a1}]={[flat_script[k] for k in range(a0, a1)]} "
              f"whisper[{b0}:{b1}]={[units[k][0] for k in range(b0, b1)]}")
s2u = {}
for a0, b0, n in sm.get_matching_blocks():
    for k in range(n):
        s2u[a0 + k] = b0 + k

word_times = [None] * len(flat_script)
for si in range(len(flat_script)):
    if si in s2u:
        _, s, e = units[s2u[si]]
        word_times[si] = (round(s, 2), round(e, 2))
unmatched = [flat_script[i] for i in range(len(flat_script)) if word_times[i] is None]
print(f"matched {len(s2u)}/{len(flat_script)} script words; unmatched (interpolated): {unmatched}")
for si, w in enumerate(flat_script):
    if word_times[si] is not None:
        continue
    prev = max([j for j in range(si) if word_times[j] is not None], default=None)
    nxt = min([j for j in range(si + 1, len(flat_script)) if word_times[j] is not None], default=None)
    if prev is not None and nxt is not None:
        pe = word_times[prev][1]; ns = word_times[nxt][0]
        t = pe + (ns - pe) * 0.5
        word_times[si] = (round(t, 2), round(t + 0.2, 2))
    elif prev is not None:
        e = word_times[prev][1]
        word_times[si] = (round(e + 0.05, 2), round(e + 0.25, 2))
    elif nxt is not None:
        s = word_times[nxt][0]
        word_times[si] = (round(max(0, s - 0.25), 2), round(max(0, s - 0.05), 2))
    else:
        word_times[si] = (0.0, 0.2)

# ---- per-shot word lists ----
shot_words = []
idx = 0
for line in sb_lines:
    n = len(line)
    shot_words.append([{"text": w, "start": word_times[idx + k][0],
                        "end": word_times[idx + k][1]} for k, w in enumerate(line)])
    idx += n

def find_word(shot_idx, text, occ=0):
    hits = [w for w in shot_words[shot_idx]
            if norm(w["text"]) == norm(text)]
    # S02's "gap" is the last word of S02's line; S03's first word is "between".
    assert occ < len(hits), f"shot S{shot_idx+1:02d}: no {occ+1}th '{text}' in {[w['text'] for w in shot_words[shot_idx]]}"
    return hits[occ]["start"]

# ---- shot boundaries: anchor words (see docstring) ----
anchors = [(0, "America"), (1, "Stanford's"), (1, "gap"), (3, "And"),
           (4, "Alibaba's"), (5, "Then"), (6, "And"), (7, "Its"),
           (8, "America"), (9, "So")]
starts = [0.0] + [round(find_word(si, w), 2) for si, w in anchors[1:]]
last_end = shot_words[-1][-1]["end"]
duration = round(math.ceil((last_end + 0.35) * 10) / 10, 2)
bounds = []
for li in range(len(sb["shots"])):
    end = starts[li + 1] if li + 1 < len(starts) else duration
    bounds.append({"shot": f"S{li+1:02d}", "start": starts[li], "end": round(end, 2),
                   "camera_frames": round((end - starts[li]) * 30)})
print(f"duration: {duration}s (VO last word ends {last_end}s)")
for b in bounds:
    print(f"  {b['shot']} {b['start']:6.2f}–{b['end']:6.2f}  frames={b['camera_frames']}")

def local(shot_idx, t):
    return round(t - bounds[shot_idx]["start"], 2)

E = {}
E["S01_level_at"] = local(0, find_word(0, "level."))
E["S01_but_at"] = local(0, find_word(0, "But"))
E["S02_layer1_at"] = local(1, find_word(1, "gap"))
E["S03_bar2026_at"] = local(2, find_word(2, "just"))
E["S03_hero27_at"] = round(local(2, find_word(2, "2.7")) + 0.49, 2)
E["S04_reasoning_at"] = round(local(3, find_word(3, "DeepSeek")) - 0.15, 2)
E["S04_qwen_at"] = round(local(3, find_word(3, "gave")) - 0.10, 2)
E["S04_alibaba_at"] = round(local(3, find_word(3, "its", occ=1)) + 0.06, 2)
E["S04_openweights_at"] = local(3, find_word(3, "open"))
E["S05_billion_at"] = local(4, find_word(4, "passed"))
E["S05_overtaking_at"] = local(4, find_word(4, "overtaking"))
E["S06_robots_at"] = local(5, find_word(5, "China"))
E["S06_america_at"] = local(5, find_word(5, "America,"))
E["S06_9x_at"] = local(5, find_word(5, "Nearly"))
E["S06_factory_at"] = local(5, find_word(5, "factory"))
E["S06_floor_at"] = local(5, find_word(5, "floor."))
E["S07_52_at"] = local(6, find_word(6, "52"))
E["S08_90_at"] = local(7, find_word(7, "90"))
E["S08_west_at"] = local(7, find_word(7, "Data"))
E["S09_bars_at"] = round(local(8, find_word(8, "Twenty-three")) - 0.04, 2)
E["S09_50_at"] = local(8, find_word(8, "Fifty"))
E["S10_four_at"] = local(9, find_word(9, "The", occ=2))
E["S10_layers_at"] = round(E["S10_four_at"] + 0.30, 2)
E["S10_deep_at"] = local(9, find_word(9, "deep."))

# sanity: every event inside its shot (an event may land exactly on the shot
# end, as the old build's S02 layer-1 light did: litAt 3.40 == shot length).
for k, v in E.items():
    shot = int(k[1:3]) - 1
    dur = round(bounds[shot]["end"] - bounds[shot]["start"], 2)
    assert 0 <= v <= dur, f"{k}={v} outside shot S{shot+1:02d} (len {dur})"
print("events:")
for k, v in E.items():
    print(f"  {k}: {v}")

out = {"duration_s": duration, "vo_end_s": last_end, "shots": bounds,
       "events": E, "unmatched_script_words": unmatched,
       "words": [{"text": w, "start": s, "end": e}
                 for w, (s, e) in zip(flat_script, word_times)]}
json.dump(out, open(f"{BASE}/03-assets/audio/timings.json", "w"), indent=1)
print("wrote 03-assets/audio/timings.json")
