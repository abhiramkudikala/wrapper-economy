import sys
from faster_whisper import WhisperModel
model = WhisperModel("tiny", device="cpu", compute_type="int8")
segments, info = model.transcribe(sys.argv[1], language="en", beam_size=5, word_timestamps=True)
for seg in segments:
    print(f"[{seg.start:.1f}-{seg.end:.1f}] {seg.text.strip()}")
    for w in seg.words:
        print(f"   {w.start:.2f} {w.end:.2f} {w.word}")
print("LANG:", info.language, "prob:", round(info.language_probability, 2))
