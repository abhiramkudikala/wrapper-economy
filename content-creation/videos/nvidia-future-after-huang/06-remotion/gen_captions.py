#!/usr/bin/env python3
"""Generate src/captions.ts from the locked script + aligned whisper word
timings (03-assets/audio/timings.json, produced by compute_timings.py).
Display text = script words (exact). Timings = aligned whisper tokens.
Chunks: <=5 words, <=28 chars, break at sentence punctuation, chunked per
spoken line so captions never cross a beat."""
import json, os

BASE = os.path.expanduser("~/workspace/content-creation/videos/nvidia-future-after-huang")
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
flat_times = [(w["start"], w["end"]) for w in timings["words"]]
flat_text = [w["text"] for w in timings["words"]]

script_lines = [s.split() for s in spoken_lines]
assert [w for line in script_lines for w in line] == flat_text, "spoken.txt / timings.json mismatch"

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
    lt = flat_times[idx:idx+n]
    for cw, ct in chunk_line(line, lt):
        chunks.append({"start": ct[0][0], "end": ct[-1][1],
                       "words": [{"text": w, "start": t[0], "end": t[1]} for w, t in zip(cw, ct)]})
    idx += n

print(f"chunks: {len(chunks)} | words: {len(flat_text)}")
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
