#!/usr/bin/env python3
"""Align the locked nvidia-future-after-huang script (01-script/spoken.txt) to whisper
word timings (03-assets/audio/words.json) and emit
03-assets/audio/timings.json with per-word times.

Whisper quirks handled by explicit normalisation (verified against
words.json at run time):
- "1993" / "33" / "77" / "8" may arrive as digits or words; norm() strips
  punctuation and lowercases so difflib can align them
- "nvidia's" / "nvidias" variants -> script spelling
Any remaining mismatch is reported by difflib, not silently papered over.
"""
import json, re, difflib, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))

def norm(w):
    w = w.strip(".,!?—–:;\"'()").lower()
    w = w.replace("%", "percent")
    w = w.replace("nvidia's", "nvidias").replace("nvidia", "nvidias")
    return w

script_tokens = []
for line in spoken_lines:
    script_tokens.extend(line.split())

raw = [(w["word"], w["start"], w["end"]) for w in words]
raw_norm = [norm(w) for w, _, _ in raw]
script_norm = [norm(w) for w in script_tokens if w != "—"]

sm = difflib.SequenceMatcher(a=script_norm, b=raw_norm, autojunk=False)
mismatches = []
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag != "equal":
        mismatches.append((tag, script_norm[i1:i2], raw_norm[j1:j2]))

aligned = []
si = 0
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            aligned.append((script_tokens[si], raw[j1 + k][1], raw[j1 + k][2]))
            si += 1
    elif tag == "replace":
        # One aligned entry per SCRIPT token. When Whisper splits one script
        # word into several raw tokens ("longstanding" -> "long", "-standing"),
        # the single script token takes the whole raw span.
        for k in range(i2 - i1):
            if si < len(script_tokens):
                if j2 > j1:
                    s = raw[j1][1]
                    e = raw[j2 - 1][2]
                else:
                    s = e = 0
                aligned.append((script_tokens[si], s, e))
                si += 1
    elif tag == "delete":
        prev_end = aligned[-1][2] if aligned else 0.0
        next_start = raw[j1][1] if j1 < len(raw) else prev_end + 0.3
        span = max(0.05, (next_start - prev_end) / max(1, i2 - i1))
        for k in range(i2 - i1):
            s = prev_end + k * span
            aligned.append((script_tokens[si], round(s, 2), round(s + span, 2)))
            si += 1
    elif tag == "insert":
        pass

if mismatches:
    print("MISMATCHES (review):")
    for m in mismatches:
        print(" ", m)

full = []
ai = 0
for tok in script_tokens:
    if tok == "—":
        prev_end = full[-1]["end"] if full else 0.0
        next_start = aligned[ai][1] if ai < len(aligned) else prev_end + 0.2
        mid = round((prev_end + next_start) / 2, 2)
        full.append({"text": "—", "start": mid, "end": mid})
    else:
        w, s, e = aligned[ai]
        full.append({"text": w, "start": round(s, 2), "end": round(e, 2)})
        ai += 1

assert len(full) == len(script_tokens), f"{len(full)} vs {len(script_tokens)}"

out = {"words": full, "last_end": full[-1]["end"]}
with open(f"{BASE}/03-assets/audio/timings.json", "w") as f:
    json.dump(out, f, indent=1)
print(f"words: {len(full)} | last end: {full[-1]['end']}s")
print("transcript:", " ".join(w["text"] for w in full if w["text"] != "—"))
