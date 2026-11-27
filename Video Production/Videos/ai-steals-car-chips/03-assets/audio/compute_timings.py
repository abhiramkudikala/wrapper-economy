#!/usr/bin/env python3
"""Align the locked ai-steals-car-chips script (01-script/spoken.txt, one
line per shot) to whisper word timings (03-assets/audio/words.json) and
emit 03-assets/audio/timings.json with per-word times, per-shot
boundaries, and the display-event times the composition uses.

Whisper quirks handled by explicit merges (verified against words.json):
- "Nixperia" -> Nexperia (Kokoro VO); Chatterbox hears "Nexperia" correctly
- "set" -> said (idx 21, 'said it out loud')
- "high" + "-volume" -> high-volume; "higher" + "-margin" -> higher-margin
- "SD" + "Microelectronics" -> STMicroelectronics (Kokoro VO);
  "ST" + "Microelectronics" -> STMicroelectronics (Chatterbox VO)
- "Jean" + "-Marc" + "Cherry," -> Jean-Marc Chery, (Kokoro VO);
  "Jean" + "-Marc" + "Sherry," -> Jean-Marc Chery, (Chatterbox VO)
- "centers" -> centres (US spelling from whisper)
Em-dash tokens ("—") get interpolated times between neighbours.
Chatterbox's whisper transcript has NO em-dash tokens at all (189 words
vs 190 script tokens incl. 5 dashes); all 5 dashes are interpolated.
Any remaining mismatch is reported by difflib, not silently papered over.
"""
import json, re, difflib, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/ai-steals-car-chips")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))

def norm(w):
    w = w.strip(".,!?—–:;\"'()").lower()
    w = w.replace("nixperia", "nexperia").replace("cherry", "chery").replace("sherry", "chery")
    w = w.replace("centers", "centres").replace("center", "centre")
    return w

# ---- merge whisper tokens into script-shaped units ----
# Each unit: (script-shaped text, start, end)
raw = [(w["word"], w["start"], w["end"]) for w in words]
units = []
i = 0
while i < len(raw):
    txt, s, e = raw[i]
    low = txt.lower().strip(".,!?")
    if low == "nixperia":
        units.append(("Nexperia", s, e)); i += 1
    elif low == "set" and i > 0 and raw[i-1][0].lower().strip(".,!?") == "bosses":
        units.append(("said", s, e)); i += 1
    elif low == "high" and i + 1 < len(raw) and raw[i+1][0].lower().startswith("-volume"):
        units.append(("high-volume", s, raw[i+1][2])); i += 2
    elif low == "higher" and i + 1 < len(raw) and raw[i+1][0].lower().startswith("-margin"):
        units.append(("higher-margin", s, raw[i+1][2])); i += 2
    elif low in ("sd", "st") and i + 1 < len(raw) and raw[i+1][0].lower().startswith("microelectronics"):
        units.append(("STMicroelectronics", s, raw[i+1][2])); i += 2
    elif low == "jean" and i + 2 < len(raw) and raw[i+1][0].lower().startswith("-marc"):
        units.append(("Jean-Marc", s, raw[i+1][2])); i += 2
    elif low in ("cherry,", "sherry,"):
        units.append(("Chery,", s, e)); i += 1
    elif low in ("centers.", "centers"):
        units.append((txt.replace("centers", "centres"), s, e)); i += 1
    else:
        units.append((txt, s, e)); i += 1

flat_script = [w for line in spoken_lines for w in line.split()]
script_nodash = [w for w in flat_script if w != "—"]
print(f"script tokens: {len(flat_script)} ({len(script_nodash)} non-dash) | whisper units: {len(units)}")

sm = difflib.SequenceMatcher(a=[norm(w) for w in script_nodash],
                             b=[norm(u[0]) for u in units], autojunk=False)
print("match ratio:", round(sm.ratio(), 4))
for tag, a0, a1, b0, b1 in sm.get_opcodes():
    if tag != "equal":
        print(f"  {tag}: script[{a0}:{a1}]={[w for w in script_nodash[a0:a1]]} whisper[{b0}:{b1}]={[u[0] for u in units[b0:b1]]}")

# Map script word index (incl. dashes) -> (start, end)
s2u = {}
for a0, b0, cnt in sm.get_matching_blocks():
    for k in range(cnt):
        s2u[a0 + k] = b0 + k

word_times = [None] * len(flat_script)
nodash_idx = [i for i, w in enumerate(flat_script) if w != "—"]
for k, si in enumerate(nodash_idx):
    if k in s2u:
        _, s, e = units[s2u[k]]
        word_times[si] = (round(s, 2), round(e, 2))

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

# ---- per-shot boundaries (contiguous; shot starts 0.15s before its first word) ----
script_lines = [s.split() for s in spoken_lines]
shots = []
idx = 0
for li, line in enumerate(script_lines):
    n = len(line)
    shots.append({"line": li, "first_word_start": word_times[idx][0],
                  "last_word_end": word_times[idx + n - 1][1],
                  "words": [{"text": w, "start": word_times[idx + k][0], "end": word_times[idx + k][1]}
                            for k, w in enumerate(line)]})
    idx += n

shot_starts = []
for li, s in enumerate(shots):
    shot_starts.append(0.0 if li == 0 else round(max(0.0, s["first_word_start"] - 0.15), 2))
last_end = shots[-1]["last_word_end"]
duration = round(last_end + 1.4, 2)
shot_bounds = []
for li, s in enumerate(shots):
    end = shot_starts[li + 1] if li + 1 < len(shot_starts) else duration
    shot_bounds.append({"shot": f"S{li+1:02d}", "start": shot_starts[li], "end": round(end, 2),
                        "first_word_start": s["first_word_start"], "last_word_end": s["last_word_end"]})

def find_word(shot_idx, text, occ=0):
    ws = shots[shot_idx]["words"]
    hits = [w for w in ws if w["text"].strip(".,!?—–:;\"'()").lower() == text.lower()]
    return hits[occ]["start"] if occ < len(hits) else None

def shot_local(shot_idx, t):
    return round(t - shot_bounds[shot_idx]["start"], 2) if t is not None else None

E = {}
E["S01_expensive_at"] = shot_local(0, find_word(0, "expensive"))
E["S01_harder_at"] = shot_local(0, find_word(0, "harder"))
E["S02_two_at"] = shot_local(1, find_word(1, "two"))
E["S02_squeezing_at"] = shot_local(1, find_word(1, "squeezing"))
E["S03_nexperia_at"] = shot_local(2, find_word(2, "Nexperia"))
E["S03_totally_at"] = shot_local(2, find_word(2, "totally"))
E["S03_suppliers_at"] = shot_local(2, find_word(2, "Suppliers"))
E["S04_st_at"] = shot_local(3, find_word(3, "STMicroelectronics"))
E["S04_bottlenecks_at"] = shot_local(3, find_word(3, "bottlenecks"))
E["S05_twist_at"] = shot_local(4, find_word(4, "twist"))
E["S05_diodes_at"] = shot_local(4, find_word(4, "diodes"))
E["S06_factories_at"] = shot_local(5, find_word(5, "factories"))
E["S06_highermargin_at"] = shot_local(5, find_word(5, "higher-margin"))
E["S06_lagged_at"] = shot_local(5, find_word(5, "lagged"))
E["S07_suffering_at"] = shot_local(6, find_word(6, "suffering"))
E["S07_not_at"] = shot_local(6, find_word(6, "Not"))
E["S07_no_at"] = shot_local(6, find_word(6, "No"))
E["S07_warning_at"] = shot_local(6, find_word(6, "warning"))
E["S08_reaching_at"] = shot_local(7, find_word(7, "reaching"))

out = {"duration_s": duration, "vo_end_s": last_end,
       "shots": shot_bounds, "events": E,
       "words": [{"text": w, "start": s, "end": e} for w, (s, e) in zip(flat_script, word_times)]}
json.dump(out, open(f"{BASE}/03-assets/audio/timings.json", "w"), indent=1)
print(f"duration: {duration}s (VO ends {last_end}s)")
for b in shot_bounds:
    print(f"  {b['shot']} {b['start']:6.2f}–{b['end']:6.2f}  first word {b['first_word_start']:6.2f}")
print("events:")
for k, v in E.items():
    print(f"  {k}: {v}")
