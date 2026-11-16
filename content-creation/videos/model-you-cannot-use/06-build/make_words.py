import json
from pathlib import Path

here = Path(__file__).resolve().parent
words = json.loads((here.parent / "voice" / "words.json").read_text(encoding="utf-8"))
rows = ",\n".join(
    "  { word: %s, start: %s, end: %s, line: %s }"
    % (json.dumps(w["word"]), w["start"], w["end"], json.dumps(w.get("line", "")))
    for w in words
)
out = (
    "export type Word = { word: string; start: number; end: number; line: string };\n\n"
    "export const WORDS: Word[] = [\n" + rows + "\n];\n"
)
(here / "src" / "words.ts").write_text(out, encoding="utf-8")
print("wrote src/words.ts with", len(words), "words")
