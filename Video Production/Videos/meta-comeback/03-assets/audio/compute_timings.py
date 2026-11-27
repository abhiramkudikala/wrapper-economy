#!/usr/bin/env python3
"""Align the locked Ember script (01-script/spoken.txt, one line per shot)
to the whisper word timings (03-assets/audio/words.json) and emit
03-assets/audio/timings.json with per-word times, per-shot boundaries,
and the display-event times the composition uses.

Normalization handles the ways whisper tokenizes differently from the
script: hyphenated numbers (thirty-six -> 36), decimals (thirty-seven
point eight -> 37.8, whisper 37 + .8), camelCase (FrontierCode ->
frontier code), joined words (MetaModel -> meta model), possessives
(agent's -> agents), and the model id (muse-ember-1.0 -> muse ember 1.0).
Unmatched script words interpolate between neighbours (only
muse-ember-1.0 is expected to need it)."""
import json, re, difflib, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/meta-comeback")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
words = json.load(open(f"{BASE}/03-assets/audio/words.json"))

NUM = {"zero": 0, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
       "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10,
       "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14,
       "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18,
       "nineteen": 19, "twenty": 20, "thirty": 30, "forty": 40,
       "fifty": 50, "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90}

def strip_punct(w):
    """Strip surrounding punctuation, but keep a leading '.' when it is a
    decimal part (whisper '.8' / '.9.' / '.0.') and drop a leading '$'."""
    w = w.lstrip("$")
    w2 = w.rstrip(".,!?—–:;\"'()%")
    if re.match(r"^\.\d+$", w2):
        return w2
    return w2.strip(".,!?—–:;\"'()")


def split_word(w):
    """Split one raw word into atomic parts: hyphens, camelCase, digits."""
    w = strip_punct(w)
    # camelCase -> two words (FrontierCode, MetaModel)
    w = re.sub(r"([a-z])([A-Z])", r"\1 \2", w)
    parts = []
    for p in w.replace("-", " ").split():
        parts.append(p)
    return parts

def atoms(raw_words):
    """Flatten raw words into atomic tokens (lowercased, no punctuation)."""
    out = []
    for w in raw_words:
        for p in split_word(w):
            p = p.lower()
            p = strip_punct(p)
            # Chatterbox-transcript merges (2026-11-11 re-voice): whisper hears
            # "It rebuilt." as "Adry built." — map those tokens back so the
            # S04 opening words get real times instead of interpolation.
            p = {"lama": "llama", "center": "centre",
                 "adry": "it", "built": "rebuilt"}.get(p, p)
            p = p.replace("'s", "s").replace("’s", "s")
            if p:
                out.append(p)
    return out

def canonicalize(atom_list):
    """Combine atomic tokens into canonical units (numbers become digits,
    decimals join, 'dollars' acts as a decimal point, 'cents' drops).
    Returns (units, spans) where spans[i] = (atom_start, atom_end) for unit i."""
    units, spans = [], []
    i = 0
    n = len(atom_list)
    while i < n:
        a = atom_list[i]
        if a in NUM or (a.isdigit() or re.match(r"^\d+\.\d+$", a) or re.match(r"^\.\d+$", a)):
            # start of a number: consume number words / digits / point / dollars
            val = ""
            j = i
            # integer part
            if a in NUM:
                # tens + ones, e.g. thirty six -> 36; thirteen -> 13
                if NUM[a] >= 20 and j + 1 < n and atom_list[j + 1] in NUM and NUM[atom_list[j + 1]] < 10:
                    val = str(NUM[a] + NUM[atom_list[j + 1]])
                    j += 2
                else:
                    val = str(NUM[a])
                    j += 1
            else:
                val = a
                j += 1
            # decimal part: 'point' + number, or a leading-dot token, or 'dollars' + number
            if j < n and atom_list[j] == "point" and j + 1 < n and atom_list[j + 1] in NUM:
                dec = ""
                j += 1
                while j < n and atom_list[j] in NUM:
                    dec += str(NUM[atom_list[j]])
                    j += 1
                val += "." + dec
            elif j < n and re.match(r"^\.\d+$", atom_list[j]):
                val += atom_list[j]
                j += 1
            elif j < n and atom_list[j] == "dollars" and j + 1 < n and atom_list[j + 1] in NUM:
                # two dollars thirty-nine -> 2.39
                if NUM[atom_list[j + 1]] >= 20 and j + 2 < n and atom_list[j + 2] in NUM and NUM[atom_list[j + 2]] < 10:
                    val += "." + str(NUM[atom_list[j + 1]] + NUM[atom_list[j + 2]])
                    j += 3
                else:
                    val += "." + str(NUM[atom_list[j + 1]])
                    j += 2
            # trailing 'cents' drops (ten cents -> 10)
            if j < n and atom_list[j] == "cents":
                j += 1
            units.append(val)
            spans.append((i, j))
            i = j
        else:
            units.append(a)
            spans.append((i, i + 1))
            i += 1
    return units, spans

# ---- script side ----
script_lines = [s.split() for s in spoken_lines]
flat_script = [w for line in script_lines for w in line]
script_atoms = atoms(flat_script)
# map atom index -> script word index
atom_to_script = []
for si, w in enumerate(flat_script):
    for _ in split_word(w):
        atom_to_script.append(si)
s_units, s_spans = canonicalize(script_atoms)
# unit -> script word indices
unit_to_script = []
for (a0, a1) in s_spans:
    unit_to_script.append(sorted(set(atom_to_script[a0:a1])))

# ---- whisper side ----
w_raw = [w["word"] for w in words]
w_atoms = atoms(w_raw)
atom_to_w = []
for wi, w in enumerate(w_raw):
    for _ in split_word(w):
        atom_to_w.append(wi)
w_units, w_spans = canonicalize(w_atoms)
unit_to_w = []
for (a0, a1) in w_spans:
    unit_to_w.append(sorted(set(atom_to_w[a0:a1])))

print(f"script units: {len(s_units)} | whisper units: {len(w_units)}")
sm = difflib.SequenceMatcher(a=s_units, b=w_units, autojunk=False)
s2w = {}
for a0, b0, cnt in sm.get_matching_blocks():
    for k in range(cnt):
        s2w[a0 + k] = b0 + k
print(f"aligned {len(s2w)}/{len(s_units)} script units")
unmatched = [s_units[i] for i in range(len(s_units)) if i not in s2w]
print("unmatched script units:", unmatched)
extra_w = [w_units[j] for j in range(len(w_units)) if j not in set(s2w.values())]
print("extra whisper units:", extra_w)

# ---- per-script-word times ----
# A unit covering several script words (e.g. 37.8 -> thirty-seven / point /
# eight) splits its span evenly among them, so caption chunks never overlap.
# A script word spanning several units (muse-ember-1.0) takes the union span.
unit_span = {}
for ui, sws in enumerate(unit_to_script):
    if ui in s2w:
        ts = [words[wi] for wi in unit_to_w[s2w[ui]]]
        unit_span[ui] = (min(t["start"] for t in ts), max(t["end"] for t in ts))

word_times = [None] * len(flat_script)
for si in range(len(flat_script)):
    us = [ui for ui, sws in enumerate(unit_to_script) if si in sws]
    us = [ui for ui in us if ui in unit_span]
    if not us:
        continue
    if len(us) == 1:
        ui = us[0]
        sws = unit_to_script[ui]
        s, e = unit_span[ui]
        if len(sws) == 1:
            word_times[si] = (s, e)
        else:
            k = sws.index(si)
            dur = (e - s) / len(sws)
            word_times[si] = (round(s + k * dur, 2), round(s + (k + 1) * dur, 2))
    else:
        s = min(unit_span[ui][0] for ui in us)
        e = max(unit_span[ui][1] for ui in us)
        word_times[si] = (s, e)

# Interpolate any still-unmatched words between neighbours.
for si in range(len(flat_script)):
    if word_times[si] is not None:
        continue
    prev = max([j for j in range(si) if word_times[j] is not None], default=None)
    nxt = min([j for j in range(si + 1, len(flat_script)) if word_times[j] is not None], default=None)
    if prev is not None and nxt is not None:
        pe = word_times[prev][1]
        ns = word_times[nxt][0]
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
shots = []
idx = 0
for li, line in enumerate(script_lines):
    n = len(line)
    first_start = word_times[idx][0]
    last_end = word_times[idx + n - 1][1]
    shots.append({"line": li, "first_word_start": first_start, "last_word_end": last_end,
                  "words": [{"text": w, "start": word_times[idx + k][0], "end": word_times[idx + k][1]}
                            for k, w in enumerate(line)]})
    idx += n

shot_starts = []
for li, s in enumerate(shots):
    if li == 0:
        shot_starts.append(0.0)
    else:
        shot_starts.append(round(max(0.0, s["first_word_start"] - 0.15), 2))
last_end = shots[-1]["last_word_end"]
duration = round(last_end + 1.4, 2)  # 1.4s end-card hold
shot_bounds = []
for li, s in enumerate(shots):
    end = shot_starts[li + 1] if li + 1 < len(shot_starts) else duration
    shot_bounds.append({"shot": f"S{li+1:02d}", "start": shot_starts[li], "end": round(end, 2),
                        "first_word_start": s["first_word_start"], "last_word_end": s["last_word_end"]})

def find_word(shot_idx, text, occ=0):
    """Start time of the `occ`-th word `text` in shot `shot_idx` (case-insensitive,
    punctuation-insensitive)."""
    ws = shots[shot_idx]["words"]
    hits = [w for w in ws if w["text"].strip(".,!?—–:;\"'()").lower() == text.lower()]
    return hits[occ]["start"] if occ < len(hits) else None

def shot_local(shot_idx, t):
    return round(t - shot_bounds[shot_idx]["start"], 2) if t is not None else None

# ---- display events (shot index 0-based, word to land on) ----
E = {}
E["S01_hook_at"] = 0.0
E["S01_game_at"] = shot_local(0, find_word(0, "game"))
E["S02_photo_at"] = 0.0
E["S02_llama_at"] = shot_local(1, find_word(1, "Llama"))
E["S03_diagram_at"] = 0.0
E["S03_dap_at"] = shot_local(2, find_word(2, "Three"))
E["S04_mark_at"] = shot_local(3, find_word(3, "Muse"))
E["S04_ohio_at"] = shot_local(3, find_word(3, "Ohio"))
E["S05_card_at"] = 0.0
E["S05_revenue_at"] = shot_local(4, find_word(4, "Revenue"))
E["S05_adprice_at"] = shot_local(4, find_word(4, "Ad"))
E["S06_card_at"] = 0.0
E["S06_capex_at"] = shot_local(5, find_word(5, "Thirty-four"))
E["S06_fcf_at"] = shot_local(5, find_word(5, "Free"))
E["S07_card_at"] = 0.0
E["S07_charge_at"] = shot_local(6, find_word(6, "ten"))
E["S07_rose_at"] = shot_local(6, find_word(6, "rose"))
E["S08_question_at"] = 0.0
E["S09_close_at"] = 0.0
E["S09_mark_at"] = shot_local(8, find_word(8, "Meta"))

out = {"duration_s": duration, "vo_end_s": last_end,
       "shots": shot_bounds, "events": E,
       "words": [{"text": w, "start": s, "end": e} for w, (s, e) in zip(flat_script, word_times)]}
json.dump(out, open(f"{BASE}/03-assets/audio/timings.json", "w"), indent=1)
print(f"duration: {duration}s (VO ends {last_end}s)")
print("shot bounds:")
for b in shot_bounds:
    print(f"  {b['shot']} {b['start']:6.2f}–{b['end']:6.2f}  first word {b['first_word_start']:6.2f}")
print("events:")
for k, v in E.items():
    print(f"  {k}: {v}")
