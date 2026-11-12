#!/usr/bin/env python3
"""Generate src/captions.ts from the locked script + whisper word timings.
Display text = script words (exact). Timings = whisper tokens, aligned by
difflib on normalised words; unmatched script words interpolate between
neighbours. Chunks: <=5 words, <=28 chars, break at sentence punctuation,
chunked per spoken line so captions never cross a beat.
Merge/normalisation mirrors 03-assets/audio/compute_timings.py (same Whisper
quirks: split numbers, DeepSeq/Quen/Lama, "over taking", hyphen splits,
"%" for "percent", "centers" for "centres") so caption times land on the
spoken words instead of interpolating across them."""
import json, re, difflib

BASE = "/home/hatch/workspace/content-creation/videos/china-different-model"
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
raw_words = json.load(open(f"{BASE}/03-assets/audio/words.json"))

NUMW = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5",
        "six": "6", "seven": "7", "eight": "8", "nine": "9", "ten": "10", "twenty": "20", "fourteen": "14",
        "fifty-one": "51", "thirty-seven": "37", "ninety": "90", "fifty": "50", "thirty": "30", "twelve": "12",
        "thirteen": "13", "fifteen": "15", "sixty-five": "65", "sixty": "60", "forty": "40",
        "forty-nine": "49", "seventy-four": "74", "sixty-four": "64", "twenty-seven": "27",
        "twenty-three": "23"}

def norm(w):
    w = w.lower()
    if w.strip(".,!?") == "%":
        return "percent"
    w = w.strip(".,!?%—–:;\"'()")
    if w == "deepseq":
        w = "deepseek"
    elif w in ("qn", "quen"):
        w = "qwen"
    elif w == "lama":
        w = "llama"
    w = w.replace("centers", "centres").replace("center", "centre")
    return NUMW.get(w, w)

# Merge split-number / split-word whisper tokens into script-shaped units.
raw = [(w["word"], w["start"], w["end"]) for w in raw_words]
words = []
i = 0
while i < len(raw):
    txt, s, e = raw[i]
    low = txt.lower().strip(".,!?%")
    nxt = raw[i + 1] if i + 1 < len(raw) else None
    if low == "over" and nxt and nxt[0].lower().strip(".,!?%") == "taking":
        words.append({"word": "overtaking", "start": s, "end": nxt[2]}); i += 2
    elif low == "2095" and nxt and nxt[0].strip().startswith(",000"):
        words.append({"word": "295,000", "start": s, "end": nxt[2]}); i += 2
    elif nxt and nxt[0].startswith("-"):
        words.append({"word": txt + nxt[0], "start": s, "end": nxt[2]}); i += 2
    elif nxt and low.isdigit() and re.match(r"^[.,]\d", nxt[0].strip()):
        words.append({"word": txt + nxt[0], "start": s, "end": nxt[2]}); i += 2
    else:
        words.append({"word": txt, "start": s, "end": e}); i += 1

script_lines = [s.split() for s in spoken_lines]
flat = [w for line in script_lines for w in line]
wlist = [norm(x["word"]) for x in words]
flat_n = [norm(w) for w in flat]

sm = difflib.SequenceMatcher(a=flat_n, b=wlist, autojunk=False)
s2w = {}
for a0, b0, n in sm.get_matching_blocks():
    for k in range(n):
        s2w[a0 + k] = b0 + k
print(f"aligned {len(s2w)}/{len(flat)} script words; whisper tokens: {len(words)}")
unmatched = [flat[i] for i in range(len(flat)) if i not in s2w]
print("unmatched script words:", unmatched)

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
        if w.strip() == "—":
            continue
        if cur and len(" ".join(cur) + " " + w) > 28:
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
for c in chunks:
    txt = " ".join(w["text"] for w in c["words"])
    assert len(c["words"]) <= 5, txt
    assert len(txt) <= 30, txt
    print(f"  {c['start']:6.2f}-{c['end']:6.2f}  {txt}")

out = ["export type CapWord = {text: string; start: number; end: number};",
       "export type CapChunk = {start: number; end: number; words: CapWord[]};",
       "", "export const CAPTIONS: CapChunk[] = " + json.dumps(chunks, indent=1) + ";", ""]
open(f"{BASE}/06-remotion/src/captions.ts", "w").write("\n".join(out))
print("wrote src/captions.ts")
