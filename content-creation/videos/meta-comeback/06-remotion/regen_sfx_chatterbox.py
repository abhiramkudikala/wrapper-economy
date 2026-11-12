#!/usr/bin/env python3
"""Re-time the SFX track + ambient bed for the Chatterbox re-voice.

make_sfx.py's EVENTS are placed at the OLD (Kokoro) global word starts and
its DUR / bed fade-out are tied to the old 70.16s duration. This script maps
each old event time to its word (from timings-kokoro.json, by word text +
occurrence order) and rewrites it to that word's NEW start in timings.json,
sets DUR to the new duration, and moves the bed fade-out to end 0.26s before
the new final line ("Meta", S09 first word), starting 2.26s before it — the
same offsets as the original (fade 62–64s, final line 64.26s).
Then it runs make_sfx.py to regenerate out/sfx.wav + out/bed.wav.
Backs up the old make_sfx.py as make_sfx_kokoro.py first.
Run AFTER compute_timings.py has produced the new timings.json.
Usage: python3 regen_sfx_chatterbox.py"""
import json
import os
import re
import subprocess

BASE = os.path.expanduser("~/workspace/content-creation/videos/meta-comeback")
REM = f"{BASE}/06-remotion"
OLD = json.load(open(f"{BASE}/03-assets/audio/timings-kokoro.json"))
NEW = json.load(open(f"{BASE}/03-assets/audio/timings.json"))

old_words = OLD["words"]
new_words = NEW["words"]
assert [w["text"] for w in old_words] == [w["text"] for w in new_words], \
    "script words differ between old and new timings!"


def norm(w):
    return w.strip(".,!?—–:;\"'()").lower()


def new_start_for(old_time):
    """New global start of the word that started at old_time.
    Candidates are all old words within 0.05s; ties (e.g. 32.02, where
    whisper gives both 'percent.' and 'Ad' the same start) resolve to the
    LAST word in script order — the event belongs to the display that pops
    then (here the AD PRICE pop on 'Ad', not the trailing 'percent.').
    Occurrence order disambiguates repeated words."""
    cands = [w for w in old_words if abs(w["start"] - old_time) < 0.05]
    assert cands, f"no word at {old_time}"
    cand = cands[-1]
    occ = [w for w in old_words[:old_words.index(cand) + 1]
           if norm(w["text"]) == norm(cand["text"])]
    n = len(occ) - 1
    hits = [w for w in new_words if norm(w["text"]) == norm(cand["text"])]
    assert n < len(hits), f"no {n}th {cand['text']!r} in new timings"
    return hits[n]["start"], cand["text"]


path = f"{REM}/make_sfx.py"
src = open(path).read()
if not os.path.exists(f"{REM}/make_sfx_kokoro.py"):
    open(f"{REM}/make_sfx_kokoro.py", "w").write(src)
    print("backed up make_sfx.py -> make_sfx_kokoro.py")

events = re.findall(r"\(\s*(\d+\.\d+),\s*(\w+\([^)]*\))\),", src)
print(f"events found: {len(events)}")
for old_t, sound in events:
    new_t, word = new_start_for(float(old_t))
    old_s = f"({old_t}, {sound})"
    new_s = f"({new_t:.2f}, {sound})"
    assert src.count(old_s) == 1, f"event not unique: {old_s}"
    src = src.replace(old_s, new_s)
    print(f"  {old_t:>6} {word!r:>14} -> {new_t:6.2f}  {sound}")

dur = NEW["duration_s"]
src = src.replace(f"DUR = {OLD['duration_s']}", f"DUR = {dur}")
assert f"DUR = {dur}" in src

# bed fade-out: old 62.0–64.0 (final line at 64.26); keep the same offsets
final_line = new_words[0]  # placeholder, replaced below
s09_first = [w for w in new_words if w["text"] == "Meta"][-1]["start"]
fo0, fo1 = round(s09_first - 2.26, 2), round(s09_first - 0.26, 2)
old_fo = "fo0, fo1 = int(62.0 * SR), int(64.0 * SR)"
assert src.count(old_fo) == 1
src = src.replace(old_fo, f"fo0, fo1 = int({fo0} * SR), int({fo1} * SR)")
old_c = "# fade in 0-0.5s; fade out 62-64s (no music over the final line at 64.26s)"
assert src.count(old_c) == 1
src = src.replace(old_c, f"# fade in 0-0.5s; fade out {fo0}-{fo1}s (no music over the final line at {s09_first}s)")
print(f"bed fade-out: {fo0}–{fo1}s (final line at {s09_first}s); DUR={dur}")

open(path, "w").write(src)
print("rewrote make_sfx.py; regenerating sfx.wav + bed.wav ...")
r = subprocess.run([os.path.expanduser("~/whispenv/bin/python"), f"{REM}/make_sfx.py"],
                     capture_output=True, text=True)
print(r.stdout)
print(r.stderr)
assert r.returncode == 0, "make_sfx.py failed"
print("SFX + bed regenerated.")
