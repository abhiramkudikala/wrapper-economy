import json, re
from faster_whisper import WhisperModel
model = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = model.transcribe("out/qa-final-audio.wav", word_timestamps=True, language="en")
words = []
for s in segs:
    for w in s.words:
        words.append(w.word.strip())
print("transcribed words:", len(words))
print(" ".join(words))
locked = open("../01-script/spoken.txt").read()
def norm(t):
    return re.sub(r"[^a-z0-9]+", " ", t.lower()).split()
lw = norm(locked)
tw = norm(" ".join(words))
print("locked words:", len(lw))
# align: count locked words present in order (simple LCS-ish via difflib)
import difflib
sm = difflib.SequenceMatcher(None, lw, tw)
match = sum(b.size for b in sm.get_matching_blocks())
print(f"matched: {match}/{len(lw)}")
for op, a0, a1, b0, b1 in sm.get_opcodes():
    if op != "equal":
        print(op, "locked:", lw[a0:a1], "| transcribed:", tw[b0:b1])
