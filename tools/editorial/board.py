"""Check an editor's proposed timing and evidence before rendering."""

import re
from urllib.parse import urlsplit

from story import number, rows


def check_board(path, runtime, kind):
    runtime = number(runtime, "runtime")
    if runtime == 0:
        raise ValueError("Runtime must be positive")
    columns = ("beat", "start_s", "end_s", "spoken_line", "kind", "source_url", "locator",
               "claim_at_s", "proof_on_s", "proof_off_s", "visual", "sound_cue", "reveal_at_s")
    beats = rows(path, columns)
    if not beats:
        return False, ["PENDING: empty beat sheet. Record the opening, supporting evidence, reveal and payoff."]
    problems, reveals, labels = [], [], set()
    last_end, words = 0.0, 0
    for r in beats:
        label = r["beat"]
        start, end = number(r["start_s"], "start_s"), number(r["end_s"], "end_s")
        if not label or label in labels or not last_end <= start < end <= runtime:
            raise ValueError(f"{label!r}: each beat needs a unique label and an ordered interval within runtime")
        labels.add(label)
        last_end = end
        words += len(re.findall(r"\b[\w]+(?:[’'-][\w]+)*\b", r["spoken_line"]))
        if not r["visual"] or (not r["spoken_line"] and r["kind"] != "transition"):
            problems.append(f"{label}: specify the picture and narration, or label a silent transition.")
        if r["kind"] not in {"fact", "inference", "question", "transition"}:
            raise ValueError(f"{label}: mark the line as fact, inference, question or transition")
        if r["kind"] in {"fact", "inference"}:
            source = urlsplit(r["source_url"])
            if source.scheme not in {"http", "https"} or not source.netloc or not r["locator"]:
                problems.append(f"{label}: attach a source URL and a precise source locator.")
            if all(r[k] for k in ("claim_at_s", "proof_on_s", "proof_off_s")):
                claim, appear, leave = (number(r[k], k) for k in ("claim_at_s", "proof_on_s", "proof_off_s"))
                if not (start <= claim < end and appear < leave <= runtime and appear <= claim + 1/30 and claim < leave):
                    problems.append(f"{label}: the receipt must be visible when the claim is spoken.")
            else:
                problems.append(f"{label}: enter the spoken claim time and the receipt's visible interval.")
        if r["reveal_at_s"]:
            at = number(r["reveal_at_s"], "reveal_at_s")
            if not start <= at < end:
                problems.append(f"{label}: reveal timestamp lies outside its beat.")
            reveals.append(at)
    if len(reveals) != 1:
        problems.append("Mark the first mechanism reveal once.")
    if not any(r["sound_cue"] for r in beats):
        problems.append("Record the original or cleared sound cue that makes a reveal or cut legible.")
    notes = [f"{len(beats)} beats, {words} written words, {words*60/runtime:.0f} estimated WPM across {runtime:g}s.",
             f"House pace reference: {'180–220' if kind == 'short' else '140–155'} WPM. Time the actual read."]
    if len(reveals) == 1:
        notes.append(f"First marked mechanism reveal: {reveals[0]:g}s ({reveals[0]/runtime:.1%}). House target is around 80%.")
    notes.append("Verify the source supports the wording, the first frame is intelligible and the ending answers the question.")
    return not problems, [*problems, *notes]
