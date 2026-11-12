#!/usr/bin/env python3
"""Update 06-remotion/src/Oracle.tsx timing values from the NEW
03-assets/audio/timings.json (Chatterbox VO).

Every hardcoded time in the composition is anchored to a word in the OLD
(Kokoro) timings; the new value is that word's start in the NEW timings,
expressed shot-locally where the composition uses local time.
Fixed (non-word) offsets are preserved as-is: S02 MonoTag 0.4, S08 flow
0.4, S13 FlowNode stagger 0/0.3/0.6/0.9/1.2, PhotoShot Camera 9999.
Camera frames={} per shot = shot duration in frames, recomputed.
Shot comments and the duration comment are updated too.
Also refreshes src/timings.json (copy) and 06-remotion/qa_sync.py CHECKS.
"""
import json
import os
import re
import shutil

BASE = os.path.expanduser("~/workspace/content-creation/videos/oracle-ai-risk")
OLD = json.load(open(f"{BASE}/03-assets/audio/timings-kokoro.json"))
NEW = json.load(open(f"{BASE}/03-assets/audio/timings.json"))

old_words = OLD["words"]  # global times, flat script order
new_words = NEW["words"]
assert [w["text"] for w in old_words] == [w["text"] for w in new_words], "script mismatch"
assert len(old_words) == 196, len(old_words)

new_shots = NEW["shots"]
old_shots = OLD["shots"]


def shot_of(shots, t):
    for i, s in enumerate(shots):
        if s["start"] <= t < s["end"]:
            return i
    return len(shots) - 1


def local(shots, t):
    return round(t - shots[shot_of(shots, t)]["start"], 2)


def wi(text, occ=0):
    q = text.strip(".,!?—").lower()
    hits = [i for i, w in enumerate(old_words) if w["text"].strip(".,!?—").lower() == q]
    assert occ < len(hits), f"no {occ}th {text}"
    return hits[occ]


def g(v):
    """Format like the .tsx source: 0 -> '0', 5.27 -> '5.27', 72.2 -> '72.2'."""
    return f"{v:g}"


A = {}
A["s01_biggest1"] = local(new_shots, new_words[wi("biggest", 0)]["start"])
A["s01_winners"] = local(new_shots, new_words[wi("winners")]["start"])
A["s01_biggest2"] = local(new_shots, new_words[wi("biggest", 1)]["start"])
A["s01_risks"] = local(new_shots, new_words[wi("risks.")]["start"])
A["s02_oracle"] = local(new_shots, new_words[wi("Oracle.", 0)]["start"])
A["s03_rent"] = local(new_shots, new_words[wi("rent")]["start"])
A["s04_signed"] = local(new_shots, new_words[wi("signed.")]["start"])
A["s05_six"] = local(new_shots, new_words[wi("Six", 0)]["start"])
A["s06_promised"] = local(new_shots, new_words[wi("promised,")]["start"])
A["s06_not"] = local(new_shots, new_words[wi("not")]["start"])
A["s06_paid"] = local(new_shots, new_words[wi("paid.")]["start"])
# S06 GrowBar/MonoTag at old 1.6 = 0.09s before "paid." -> preserve the lead.
A["s06_paid_lead"] = round(A["s06_paid"] - 0.09, 2)
A["s07_75"] = local(new_shots, new_words[wi("Seventy-five")]["start"])
A["s08_43"] = local(new_shots, new_words[wi("forty-three")]["start"])
A["s08_next"] = local(new_shots, new_words[wi("Next")]["start"])
A["s09_negative"] = local(new_shots, new_words[wi("negative")]["start"])
# S09 OCF pop at old 3.4 = 0.29s into "billion." (FCF sentence) -> preserve.
# NOTE: wi() strips punctuation, so "billion." == "billion": the FCF
# "billion." is the 6th stripped-"billion" in the script (occ 5).
A["s09_ocf"] = round(local(new_shots, new_words[wi("billion", 5)]["start"]) + 0.29, 2)
A["s10_capex"] = local(new_shots, new_words[wi("fifty-five")]["start"])
A["s11_bull"] = local(new_shots, new_words[wi("bull")]["start"])
# S11 MonoTag at old 1.6 = 0.05s into "billion" (bull sentence) -> preserve.
# The bull "billion" is the 9th stripped-"billion" in the script (occ 8).
A["s11_tag"] = round(local(new_shots, new_words[wi("billion", 8)]["start"]) + 0.05, 2)
A["s12_bear"] = local(new_shots, new_words[wi("bear")]["start"])
A["s13_six"] = local(new_shots, new_words[wi("Six", 1)]["start"])
A["s13_what"] = local(new_shots, new_words[wi("What")]["start"])

print("anchors (new, shot-local):")
for k, v in A.items():
    print(f"  {k}: {v}")

path = f"{BASE}/06-remotion/src/Oracle.tsx"
src = open(path).read()

old_dur = OLD["duration_s"]
new_dur = NEW["duration_s"]
old_frames = round(old_dur * 30)
new_frames = round(new_dur * 30)
print(f"duration {old_dur}s ({old_frames}f) -> {new_dur}s ({new_frames}f)")


def rep(old, new, count=1):
    """Replace `old` with `new`, asserting exactly `count` occurrences."""
    global src
    assert src.count(old) == count, f"expected {count}x {old!r}, found {src.count(old)}"
    src = src.replace(old, new)


def rep1(old, new):
    """Replace the FIRST occurrence only (file order == shot order)."""
    global src
    assert src.count(old) >= 1, f"not found: {old!r}"
    src = src.replace(old, new, 1)


# --- duration ---
rep(f"durationInFrames={{{old_frames}}} // {old_dur:.2f}s * 30fps (VO {OLD['vo_end_s']:.2f}s + 1.4s hold)",
    f"durationInFrames={{{new_frames}}} // {new_dur:.2f}s * 30fps (VO {NEW['vo_end_s']:.2f}s + 1.4s hold)")
rep(f"// Duration {old_dur:.2f}s (VO ends {OLD['vo_end_s']:.2f}s + 1.4s end-card hold).",
    f"// Duration {new_dur:.2f}s (VO ends {NEW['vo_end_s']:.2f}s + 1.4s end-card hold).")
rep(f"// Oracle name or logo until S02 ({OLD['words'][wi('Oracle.', 0)]['start']}s).",
    f"// Oracle name or logo until S02 ({new_words[wi('Oracle.', 0)]['start']}s).")
rep("(1.69 local)", f"({A['s02_oracle']} local)")  # S02 comment

# --- Sequence boundaries + Camera frames (shot order) ---
for i, (os_, ns_) in enumerate(zip(old_shots, new_shots)):
    rep(f"F({g(os_['start'])}, {g(os_['end'])})", f"F({g(ns_['start'])}, {g(ns_['end'])})")
    of = round((os_["end"] - os_["start"]) * 30)
    nf = round((ns_["end"] - ns_["start"]) * 30)
    # Only shots with a <Camera frames={...}> have this value (S01/S04 use
    # PhotoShot, whose Camera is frames={9999}); skip those.
    if of != nf and f"frames={{{of}}}" in src:
        rep1(f"frames={{{of}}}", f"frames={{{nf}}}")

# shot comment ranges (e.g. "S01 HOOK 0.00–5.27") — rewrite from new bounds
for i, ns_ in enumerate(new_shots):
    sid = f"S{i + 1:02d}"
    m = re.search(rf"(/\* {sid} [A-Z ]+ )([\d.]+)–([\d.]+)", src)
    assert m, f"comment range not found for {sid}"
    src = src.replace(m.group(0), f"{m.group(1)}{ns_['start']:.2f}–{ns_['end']:.2f}")

# --- word-anchored at={} / times ---
rep("times={[1.82, 2.02]}", f"times={{[{A['s01_biggest1']}, {A['s01_winners']}]}}")
rep("times={[3.52, 4.26]}", f"times={{[{A['s01_biggest2']}, {A['s01_risks']}]}}")
rep("at={1.69}", f"at={{{A['s02_oracle']}}}", count=2)  # S02 Pop + NYSE tag
for _ in range(3):
    rep1("at={3.61}", f"at={{{A['s03_rent']}}}")  # S03 arrow + node + tag
rep1("at={3.61}", f"at={{{A['s04_signed']}}}")  # S04 chip
rep1("startAt={0.15}", f"startAt={{{A['s05_six']}}}")  # S05 count-up
rep1("hlAt={0.15}", f"hlAt={{{A['s05_six']}}}")  # S05 card
rep("times={[0.93, 1.27, 1.69]}", f"times={{[{A['s06_promised']}, {A['s06_not']}, {A['s06_paid']}]}}")
rep("at={0.93}", f"at={{{A['s06_promised']}}}", count=1)  # S06 PROMISED bar
for _ in range(2):
    rep1("at={1.6}", f"at={{{A['s06_paid_lead']}}}")  # S06 PAID bar + tag
rep1("startAt={0.15}", f"startAt={{{A['s07_75']}}}")  # S07 count-up
rep1("hlAt={0.15}", f"hlAt={{{A['s07_75']}}}")  # S07 card
rep("hlAt={1.65}", f"hlAt={{{A['s08_43']}}}")
rep("at={5.73}", f"at={{{A['s08_next']}}}")
rep("at={1.43}", f"at={{{A['s09_negative']}}}")
rep("at={3.4}", f"at={{{A['s09_ocf']}}}")
rep("hlAt={0.89}", f"hlAt={{{A['s10_capex']}}}")
rep("at={0.89}", f"at={{{A['s10_capex']}}}", count=2)  # S10 bars
rep("at={0.37}", f"at={{{A['s11_bull']}}}", count=1)  # S11 tag
rep("startAt={0.37}", f"startAt={{{A['s11_bull']}}}")
rep("at={1.6}", f"at={{{A['s11_tag']}}}", count=1)  # S11 tag (remaining)
rep("at={0.23}", f"at={{{A['s12_bear']}}}", count=2)  # S12 tag + pop
rep("at={0.15}", f"at={{{A['s13_six']}}}", count=1)  # S13 restate tag
rep("at={2.55}", f"at={{{A['s13_what']}}}")

open(path, "w").write(src)
print("wrote", path)

shutil.copy(f"{BASE}/03-assets/audio/timings.json", f"{BASE}/06-remotion/src/timings.json")
print("copied timings.json -> src/timings.json")

# --- STAGE_RANGES in components.tsx (caption + watermark ink) ---
# The white stage is S09; its bounds are timing-derived. A stale range
# inverts caption/watermark ink on S09 (white-on-white) and on the first
# ~2s of S10 (dark-on-dark).
cpath = f"{BASE}/06-remotion/src/components.tsx"
c = open(cpath).read()
s09o, s09n = old_shots[8], new_shots[8]
import re as _re
c2, n = _re.subn(
    r"\{start: 0, end: [\d.]+, stage: \"dark\"\},\n\t\{start: [\d.]+, end: [\d.]+, stage: \"white\"\},\n\t\{start: [\d.]+, end: [\d.]+, stage: \"dark\"\},",
    f"{{start: 0, end: {s09n['start']}, stage: \"dark\"}},\n\t{{start: {s09n['start']}, end: {s09n['end']}, stage: \"white\"}},\n\t{{start: {s09n['end']}, end: {new_dur}, stage: \"dark\"}},",
    c)
assert n == 1, f"STAGE_RANGES not found ({n})"
c2 = c2.replace(
    f"// {s09o['start']}–{s09o['end']}s). Everything else is the dark stage.",
    f"// {s09n['start']}–{s09n['end']}s). Everything else is the dark stage.")
if c2 != c:
    open(cpath, "w").write(c2)
    print(f"updated STAGE_RANGES to S09 {s09n['start']}–{s09n['end']}")
else:
    print("STAGE_RANGES already up to date")

# --- qa_sync.py CHECKS (global times) ---
qpath = f"{BASE}/06-remotion/qa_sync.py"
q = open(qpath).read()
checks = [
    ("S01_hook_line1_BIGGEST_WINNER", new_words[wi("biggest", 0)]["start"]),
    ("S01_hook_line2_BIGGEST_RISK", new_words[wi("biggest", 1)]["start"]),
    ("S02_reveal_Oracle_logo", new_words[wi("Oracle.", 0)]["start"]),
    ("S03_diagram_RENT_COMPUTE", new_words[wi("rent")]["start"]),
    ("S04_chip_ORDERS_SIGNED", new_words[wi("signed.")]["start"]),
    ("S05_countup_638B", new_words[wi("Six", 0)]["start"]),
    ("S05_card_RPO", new_shots[4]["start"]),
    ("S06_balance_PROMISED", new_words[wi("promised,")]["start"]),
    ("S07_countup_75B", new_words[wi("Seventy-five")]["start"]),
    ("S08_highlight_43B", new_words[wi("forty-three")]["start"]),
    ("S09_white_stage_FCF_minus", new_words[wi("negative")]["start"]),
    ("S10_bars_capex", new_words[wi("fifty-five")]["start"]),
    ("S11_bull_90B", new_words[wi("bull")]["start"]),
    ("S12_bear_DEBT_STAYS", new_words[wi("bear")]["start"]),
    ("S13_question_What", new_words[wi("What")]["start"]),
]
new_block = "CHECKS = [\n" + "".join(
    f'    ("{label}", {t}),\n' for label, t in checks) + "]"
q2 = re.sub(r"CHECKS = \[.*?\]", new_block, q, flags=re.S)
if q2 != q:
    open(qpath, "w").write(q2)
    print("updated qa_sync.py CHECKS")
else:
    print("qa_sync.py CHECKS already up to date")
for label, t in checks:
    print(f"  {label}: {t}")
