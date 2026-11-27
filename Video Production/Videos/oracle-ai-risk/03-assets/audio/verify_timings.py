#!/usr/bin/env python3
"""Verify the new (Chatterbox) timings.json against the locked script.
- Every one of the 196 script words has a time (matched or interpolated).
- List interpolated words with their times + neighbours, so a human can
  see exactly what was papered over (same classes as the Kokoro run:
  centre/center spelling, datacenters split, number-words -> digits,
  'dollars'/'percent' dropped by whisper).
- Monotonicity + sanity checks on all word times."""
import json
import os
import sys

sys.path.insert(0, os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk/03-assets/audio"))
import importlib.util

spec = importlib.util.spec_from_file_location(
    "ct", os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk/03-assets/audio/compute_timings.py"))
# Don't exec the whole script (it writes timings.json); re-implement the
# alignment half by importing its functions via exec of the top part only.
src = open(spec.origin).read()
head = src.split("# ---- script side ----")[0]
ns = {}
exec(compile(head, "ct_head", "exec"), ns)
import difflib

BASE = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))
T = json.load(open(f"{BASE}/03-assets/audio/timings.json"))

flat_script = [w for line in spoken_lines for w in line.split()]
script_atoms = ns["atoms"](flat_script)
atom_to_script = []
for si, w in enumerate(flat_script):
    for _ in ns["split_word"](w):
        atom_to_script.append(si)
s_units, s_spans = ns["canonicalize"](script_atoms)
unit_to_script = []
for (a0, a1) in s_spans:
    unit_to_script.append(sorted(set(atom_to_script[a0:a1])))

w_raw = [w["word"] for w in words]
w_atoms = ns["atoms"](w_raw)
atom_to_w = []
for wi, w in enumerate(w_raw):
    for _ in ns["split_word"](w):
        atom_to_w.append(wi)
w_units, w_spans = ns["canonicalize"](w_atoms)

sm = difflib.SequenceMatcher(a=s_units, b=w_units, autojunk=False)
s2w = {}
for a0, b0, cnt in sm.get_matching_blocks():
    for k in range(cnt):
        s2w[a0 + k] = b0 + k
matched_word_idx = set()
for ui, sws in enumerate(unit_to_script):
    if ui in s2w:
        matched_word_idx.update(sws)

print(f"script words: {len(flat_script)} | timings words: {len(T['words'])}")
assert len(T["words"]) == len(flat_script) == 196
assert [w["text"] for w in T["words"]] == flat_script, "timings words != script"
interp = [i for i in range(len(flat_script)) if i not in matched_word_idx]
print(f"matched words: {len(matched_word_idx)} | interpolated: {len(interp)}")
print("interpolated words (time, neighbours):")
for i in interp:
    w = T["words"][i]
    prev = T["words"][i - 1] if i > 0 else None
    nxt = T["words"][i + 1] if i + 1 < len(T["words"]) else None
    print(f"  [{i:3d}] {w['text']:>14} {w['start']:6.2f}-{w['end']:6.2f}   "
          f"prev {prev['text'] if prev else '-'}({prev['end'] if prev else 0:.2f})  "
          f"next {nxt['text'] if nxt else '-'}({nxt['start'] if nxt else 0:.2f})")

# monotonicity + sanity
prev_end = -1.0
bad = 0
for w in T["words"]:
    if w["start"] < prev_end - 0.001:
        print("NON-MONOTONIC:", w)
        bad += 1
    if w["end"] - w["start"] > 1.6:
        print("LONG WORD:", w)
        bad += 1
    if w["start"] < 0 or w["end"] > T["duration_s"]:
        print("OUT OF RANGE:", w)
        bad += 1
    prev_end = max(prev_end, w["end"])
print("monotonicity/sanity issues:", bad)
# gaps between consecutive word starts
gaps = [(T["words"][i + 1]["start"] - T["words"][i]["start"], T["words"][i]["text"])
        for i in range(len(T["words"]) - 1)]
gaps.sort(reverse=True)
print("largest inter-word gaps:", [(round(g, 2), t) for g, t in gaps[:6]])
print(f"duration {T['duration_s']}s, vo_end {T['vo_end_s']}s, shots {len(T['shots'])}")
assert bad == 0
print("VERIFY OK")
