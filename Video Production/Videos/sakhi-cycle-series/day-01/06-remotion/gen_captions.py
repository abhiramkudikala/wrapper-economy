#!/usr/bin/env python3
"""Generate src/captions.ts from the locked script + whisper word timings.
Display text = script words (exact). Timings = whisper tokens, aligned by
difflib on normalised words; unmatched script words interpolate between
neighbours. Chunks: <=5 words, <=32 chars/line, break at punctuation first.
Also prints the exact chip-pop times for the three numbers (48, 400, 30).
"""
import json, re, difflib, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/sakhi-cycle-series/day-01/06-remotion")
FULL = open(os.path.join(BASE, "vo.txt")).read().strip()
words = json.load(open(os.path.join(BASE, "words.json")))

# Split the narration into its 9 spoken beats (sentences as in SCRIPT.md).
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
assert " ".join(BEATS) == FULL, "beat text != vo.txt"

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10",
        "twenty": "20", "thirty": "30", "forty": "40", "forty-eight": "48",
        "four-hundred": "400", "hundred": "100"}
def norm(w):
    w = w.lower().strip(".,!?—–:;\"'()")
    w = w.replace("millilitres", "milliliters")
    # Whisper mishears (fix loop 2, C1): "Prostiglandins" must align to the
    # script word "prostaglandins", or difflib drops it and gen_captions
    # interpolates its timing (was 16.63 s; true start is 16.14 s).
    w = w.replace("prostiglandins", "prostaglandins")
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

def chunk_line(line_words, line_times):
    chunks = []
    cur, cur_t = [], []
    for w, t in zip(line_words, line_times):
        if cur and len(" ".join(cur) + " " + w) > 32:
            chunks.append((cur, cur_t)); cur, cur_t = [], []
        cur.append(w); cur_t.append(t)
        ends_sentence = w.rstrip().endswith((".", "?", "!"))
        if ends_sentence or len(cur) == 5:
            chunks.append((cur, cur_t)); cur, cur_t = [], []
    if cur:
        chunks.append((cur, cur_t))
    return chunks

chunks = []
idx = 0
for line in script_lines:
    n = len(line)
    lt = times[idx:idx+n]
    for cw, ct in chunk_line(line, lt):
        chunks.append({"start": ct[0][0], "end": ct[-1][1],
                       "words": [{"text": w, "start": t[0], "end": t[1]} for w, t in zip(cw, ct)]})
    idx += n

print(f"chunks: {len(chunks)} | words: {len(flat)}")
# REBUILD: no em dash in ANY visible text. Drop standalone em-dash tokens
# from the displayed captions (the VO still speaks the pause; the caption
# just does not render the dash). Recompute chunk bounds from kept words.
EMDASHES = {"—", "–"}
kept_chunks = []
for c in chunks:
    kw = [w for w in c["words"] if w["text"].strip() not in EMDASHES]
    if not kw:
        continue
    kept_chunks.append({"start": kw[0]["start"], "end": kw[-1]["end"], "words": kw})
chunks = kept_chunks
print(f"chunks after em-dash drop: {len(chunks)}")
for c in chunks:
    txt = " ".join(w["text"] for w in c["words"])
    assert len(c["words"]) <= 5, txt
    assert len(txt) <= 34, txt
    print(f"  {c['start']:6.2f}-{c['end']:6.2f}  {txt}")

# Chip-pop times: start of the number word in the script
for target in ("48", "400", "30"):
    for i, w in enumerate(flat):
        if norm(w) == target:
            print(f"CHIP {target}: {times[i][0]:.2f}s (script word '{w}')")
            break

out = ["export type CapWord = {text: string; start: number; end: number};",
       "export type CapChunk = {start: number; end: number; words: CapWord[]};",
       "", "export const CAPTIONS: CapChunk[] = " + json.dumps(chunks, indent=1) + ";", ""]
open(os.path.join(BASE, "src/captions.ts"), "w").write("\n".join(out))
print("wrote src/captions.ts")
