"""Editorial checks for a pitch and its YouTube Short. No credentials required."""

import csv
import io
import math
import re
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from statistics import median


TEMPLATES = Path(__file__).resolve().parent / "templates"
RESEARCH = Path(__file__).resolve().parents[2] / "Channel Strategy" / "Competitor Research" / "creator-performance-2026-11-27"
RESEARCH_FORMS = {"topic-scorecard.csv", "30-video-experiments.csv", "channel-measurement-log.csv"}


def starter(name):
    """Copy the canonical research forms; extend the working log for measured editing time."""
    source = (RESEARCH if name in RESEARCH_FORMS else TEMPLATES) / name
    if name != "channel-measurement-log.csv":
        return source.read_bytes()
    with source.open(encoding="utf-8-sig", newline="") as original:
        reader = csv.DictReader(original)
        keys = list(reader.fieldnames or [])
        if "edit_minutes" not in keys:
            keys.insert(keys.index("hours_worked") + 1, "edit_minutes")
        output = io.StringIO(newline="")
        writer = csv.DictWriter(output, keys)
        writer.writeheader()
        writer.writerows(reader)
    return output.getvalue().encode("utf-8-sig")


def rows(path, required=()):
    with Path(path).open(encoding="utf-8-sig", newline="") as source:
        reader = csv.DictReader(source)
        if not reader.fieldnames or not set(required).issubset(reader.fieldnames):
            raise ValueError(f"{path}: missing columns {sorted(set(required) - set(reader.fieldnames or []))}")
        records = []
        for row in reader:
            if None in row or None in row.values():
                raise ValueError(f"{path}: wrong number of fields at line {reader.line_num}")
            if any(value.strip() for value in row.values()):
                records.append({key: value.strip() for key, value in row.items()})
        return records


def number(value, label, maximum=None, integer=False):
    try:
        result = float(value)
    except (TypeError, ValueError):
        raise ValueError(f"{label}: expected a number, got {value!r}") from None
    if not math.isfinite(result) or result < 0 or (maximum is not None and result > maximum):
        raise ValueError(f"{label}: outside the allowed range")
    if integer and not result.is_integer():
        raise ValueError(f"{label}: expected a whole number")
    return result


def instant(value):
    parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if parsed.tzinfo is None:
        raise ValueError(f"Include a timezone in the publication time {value!r}")
    return parsed


def scorecard(path):
    ratings = rows(path, ["criterion", "weight", "rating_0_to_4", "evidence_URL_or_note"])
    weights = {r["criterion"]: int(r["weight"]) for r in rows(RESEARCH / "topic-scorecard.csv")}
    if len(ratings) != len(weights) or {r["criterion"] for r in ratings} != weights.keys():
        raise ValueError("Use each of the 13 scorecard criteria once")
    total = 0.0
    filled = 0
    for row in ratings:
        key = row["criterion"]
        if int(row["weight"]) != weights[key]:
            raise ValueError(f"Weight changed for {key}")
        if row["rating_0_to_4"] and row["evidence_URL_or_note"]:
            total += weights[key] * number(row["rating_0_to_4"], key, 4, integer=True) / 4
            filled += 1
    if filled < len(weights):
        return f"PENDING: {filled}/{len(weights)} ratings have a score and evidence."
    decision = "SHORTLIST" if total >= 75 else "REVISE" if total >= 60 else "PARK"
    return f"{decision}: {total:.1f}/100."


def proof_gate(path, cohort_size=10):
    columns = ["proof_id", "role", "video_id", "channel_id", "format", "published_at", "window", "views", "cohort_note"]
    groups = defaultdict(list)
    for row in rows(path, columns):
        if not all(row[k] for k in columns if k != "cohort_note"):
            raise ValueError("Complete every proof field except the cohort note, or remove the unfinished row")
        if not all(re.fullmatch(r"[\w-]{11}", row[k], flags=re.ASCII) for k in ("proof_id", "video_id")):
            raise ValueError("Use the 11-character YouTube video IDs from the watch URLs")
        if row["role"] not in {"target", "peer"} or row["format"] not in {"film", "short"}:
            raise ValueError("Proof roles are target/peer and formats are film/short")
        if row["window"] not in {"24h", "48h", "72h", "7d", "28d", "lifetime"}:
            raise ValueError("Use one supported observation window per proof group")
        row["day_only"] = bool(re.fullmatch(r"\d{4}-\d{2}-\d{2}", row["published_at"]))
        row["date"] = (datetime.fromisoformat(row["published_at"]).replace(tzinfo=timezone.utc)
                       if row["day_only"] else instant(row["published_at"]))
        row["count"] = number(row["views"], "views", integer=True)
        groups[row["proof_id"]].append(row)
    qualifying = []
    details = []
    for proof_id, group in groups.items():
        targets = [r for r in group if r["role"] == "target"]
        if len(targets) != 1 or targets[0]["video_id"] != proof_id:
            raise ValueError(f"{proof_id}: mark the proof video itself as the single target")
        target = targets[0]
        if len({r["video_id"] for r in group}) != len(group):
            raise ValueError(f"{proof_id}: duplicate video in cohort")
        if any(any(r[k] != target[k] for k in ("channel_id", "format", "window", "day_only")) for r in group):
            raise ValueError(f"{proof_id}: mixed channel, format, observation window or publication-date precision")
        peers = [r for r in group if r["role"] == "peer"]
        if any(r["date"] >= target["date"] for r in peers):
            raise ValueError(f"{proof_id}: peers must predate the proof video")
        peers.sort(key=lambda r: r["date"], reverse=True)
        if len(peers) > cohort_size and peers[cohort_size-1]["date"] == peers[cohort_size]["date"]:
            details.append(f"{proof_id}: resolve the publication order at the {cohort_size}-peer boundary.")
            continue
        peers = peers[:cohort_size]
        baseline = median(r["count"] for r in peers) if peers else 0
        if baseline == 0:
            details.append(f"{proof_id}: undefined ratio ({len(peers)} peers, median {baseline:g}).")
            continue
        lifetime = target["window"] == "lifetime"
        if lifetime and not target["cohort_note"]:
            details.append(f"{proof_id}: document the age match for the lifetime cohort.")
            continue
        ratio = target["count"] / baseline
        caveats = []
        if len(peers) < 5:
            caveats.append(f"weak baseline: {len(peers)} peers")
        if lifetime:
            caveats.append("provisional age match")
        detail = f"{proof_id}: {ratio:.2f}x, median {baseline:g} from {len(peers)} {target['window']} peers"
        details.append(detail + (" (" + ", ".join(caveats) + ")." if caveats else "."))
        if ratio >= 3:
            qualifying.append((target["channel_id"], bool(caveats)))
    publishers = len({channel for channel, _ in qualifying})
    status = "SUPPORTED" if len(qualifying) >= 3 else "HOLD"
    if status == "SUPPORTED" and (publishers == 1 or sum(not caveat for _, caveat in qualifying) < 3):
        status += " WITH CAVEAT"
    summary = f"{status}: {len(qualifying)}/3 qualifying videos across {publishers} publisher(s)."
    return [summary, *details]


def short_gate(path, candidate, window):
    history = {}
    for row in rows(path, ["video_id", "published_at", "window", "stayed_pct"]):
        if row["window"] != window:
            continue
        video = row["video_id"]
        if not video or video in history:
            raise ValueError(f"Blank or duplicate Short ID in the {window} history: {video!r}")
        history[video] = (instant(row["published_at"]),
                          number(row["stayed_pct"], "stayed_pct", 100) if row["stayed_pct"] else None,
                          number(row["apv_pct"], "apv_pct") if row.get("apv_pct") else None)
    if candidate not in history or history[candidate][1] is None:
        return f"HOLD: missing the test Short's {window} YouTube stayed-to-watch observation."
    published, actual, actual_apv = history[candidate]
    if any(entry[0] == published for video, entry in history.items() if video != candidate):
        return "HOLD: resolve identical publication times for the test Short and another upload."
    prior = sorted((entry for entry in history.values() if entry[0] < published),
                   key=lambda item: item[0], reverse=True)
    if len(prior) > 20 and prior[19][0] == prior[20][0]:
        return "HOLD: resolve the publication order at the 20-Short boundary."
    comparison = [entry[1] for entry in prior[:20]]
    valid = sum(value is not None for value in comparison)
    if valid < 20:
        return f"HOLD: {valid}/20 immediately preceding comparable Shorts have a {window} measurement."
    baseline = median(comparison)
    status = "ABOVE BASELINE" if actual > baseline else "HOLD"
    message = f"{status}: {actual:g}% versus last-20 median {baseline:g}% ({actual-baseline:+.2f} pp, {window})."
    if actual_apv is not None:
        apvs = [entry[2] for entry in prior[:20] if entry[2] is not None]
        message += f" APV {actual_apv:g}%"
        message += f", prior median {median(apvs):g}%." if len(apvs) == 20 else f" ({len(apvs)}/20 prior APV values)."
    return message
