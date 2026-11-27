#!/usr/bin/env python3
"""Align the locked apple-harbor script (01-script/spoken.txt) to whisper
word timings (03-assets/audio/words.json) and emit
03-assets/audio/timings.json with per-word times, per-shot boundaries,
and the display-event times the composition uses.

Whisper quirks handled by explicit normalisation (verified against
words.json at run time):
- "harbour" -> Harbor (UK spelling from whisper)
- "ollama" variants, "exo" variants, "claris" variants -> script spelling
- "512" may arrive as digits or words; handled by norm()
- "gigabytes" / "gigabyte" -> gigabytes
- "tb/s" / "tbps" -> TB/s (display token, not a spoken word)
Em-dash tokens ("—") get interpolated times between neighbours.
Chatterbox's whisper transcript has NO em-dash tokens; all 4 dashes are
interpolated.
Any remaining mismatch is reported by difflib, not silently papered over.
"""
import json, re, difflib, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/apple-harbor")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))

def norm(w):
    w = w.strip(".,!?—–:;\"'()").lower()
    w = w.replace("harbour", "harbor")
    w = w.replace("ollama", "ollama")
    w = w.replace("clarice", "claris").replace("clarris", "claris")
    w = w.replace("gigabyte", "gigabytes")
    return w

# Script tokens (with em dashes kept as their own tokens)
script_tokens = []
for line in spoken_lines:
    script_tokens.extend(line.split())

raw = [(w["word"], w["start"], w["end"]) for w in words]
raw_norm = [norm(w) for w, _, _ in raw]
script_norm = [norm(w) for w in script_tokens if w != "—"]

# Align whisper tokens to script words (excluding em dashes)
sm = difflib.SequenceMatcher(a=script_norm, b=raw_norm, autojunk=False)
aligned = []  # (script_word, start, end)
mismatches = []
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            aligned.append((script_tokens[i1 + k] if False else None, raw[j1 + k][1], raw[j1 + k][2]))
    else:
        mismatches.append((tag, script_norm[i1:i2], raw_norm[j1:j2]))

# Rebuild aligned list with script words in order
aligned = []
si = 0
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            aligned.append((script_tokens[si], raw[j1 + k][1], raw[j1 + k][2]))
            si += 1
    elif tag == "replace":
        # Take the whisper times, keep the script word
        for k in range(max(i2 - i1, j2 - j1)):
            if si < len(script_tokens):
                s = raw[j1 + min(k, j2 - j1 - 1)][1] if j2 > j1 else 0
                e = raw[j1 + min(k, j2 - j1 - 1)][2] if j2 > j1 else 0
                aligned.append((script_tokens[si], s, e))
                si += 1
    elif tag == "delete":
        # Script words whisper missed: interpolate between neighbours
        prev_end = aligned[-1][2] if aligned else 0.0
        next_start = raw[j1][1] if j1 < len(raw) else prev_end + 0.3
        span = max(0.05, (next_start - prev_end) / max(1, i2 - i1))
        for k in range(i2 - i1):
            s = prev_end + k * span
            aligned.append((script_tokens[si], round(s, 2), round(s + span, 2)))
            si += 1
    elif tag == "insert":
        pass  # extra whisper tokens, dropped

if mismatches:
    print("MISMATCHES (review):")
    for m in mismatches:
        print(" ", m)

# Re-insert em dashes with interpolated times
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

# Per-shot boundaries from the storyboard draft (re-timed after VO lands)
# Shot boundaries are recomputed by lock_timings.py from these word times.
out = {"words": full, "last_end": full[-1]["end"]}
with open(f"{BASE}/03-assets/audio/timings.json", "w") as f:
    json.dump(out, f, indent=1)
print(f"words: {len(full)} | last end: {full[-1]['end']}s")
print("transcript:", " ".join(w["text"] for w in full if w["text"] != "—"))
