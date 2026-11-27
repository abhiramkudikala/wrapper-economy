"""Compare predeclared Short experiments and reconcile cash actually received."""

from collections import defaultdict
from datetime import date
from statistics import median

from story import RESEARCH, number, rows


# Challenger, control, reporting surface, minimum practical median lift.
TESTS = {
    "H": ("Actor first", "Number first", "YouTube", "Shorts feed", 5),
    "P": ("Proof at 8s", "Proof at 20s", "Instagram", "Reels", 2),
    "V": ("Timed highlight", "Static emphasis", "YouTube", "Shorts feed", 5),
    "L": ("38–40 seconds", "30–32 seconds", "YouTube", "Shorts feed", 10),
}


def metric(row, test, duration_metric):
    def get(key, maximum=None, integer=False):
        return number(row[key], key, maximum, integer)

    exposure_key = "reach_accounts" if test == "P" else "shown_in_feed"
    if not row[exposure_key] or get(exposure_key, integer=True) < 500:
        return None
    if test == "H" and row["stayed_pct"]:
        return get("stayed_pct", 100)
    if test == "P" and row["shares_or_sends_count"] and row["shares_or_sends_label"].lower() == "shares":
        return get("shares_or_sends_count", integer=True) * 1000 / get("reach_accounts")
    if test == "V" and all(row.get(k) for k in ("retention_proof_entry_pct", "retention_3s_after_proof_pct", "edit_minutes")):
        return get("retention_3s_after_proof_pct") - get("retention_proof_entry_pct")
    if test == "L" and all(row[k] for k in ("avd_seconds", "stayed_pct")):
        duration = get("avd_seconds")
        return duration if duration_metric == "avd" else duration * get("stayed_pct", 100) / 100
    return None


def results(path, test, duration_metric="per-offer", plan=None):
    challenger, control, platform, surface, threshold = TESTS[test]
    design = [r for r in rows(plan or RESEARCH / "30-video-experiments.csv",
                              ["release", "experiment", "pair", "treatment"]) if r["experiment"] == test]
    pairs = defaultdict(dict)
    for r in design:
        arms = pairs[r["pair"]]
        if r["treatment"] in arms or any(r["release"] in p.values() for p in pairs.values()):
            raise ValueError("Duplicate experiment assignment in the plan")
        arms[r["treatment"]] = r["release"]
    if len(pairs) != 3 or any(set(arms) != {challenger, control} for arms in pairs.values()):
        raise ValueError(f"Expected three complete {test} pairs in the plan")
    ids = {release for arms in pairs.values() for release in arms.values()}
    wanted = ["release", "video_id", "platform", "surface", "snapshot_age", "hook_or_title_arm",
              "shown_in_feed", "reach_accounts", "stayed_pct", "avd_seconds", "retention_proof_entry_pct",
              "retention_3s_after_proof_pct", "hours_worked", "shares_or_sends_count", "shares_or_sends_label",
              "eligibility"]
    indexed = {}
    observed = set()
    for r in rows(path, wanted):
        if r["release"] not in ids or r["snapshot_age"].lower() != "7d" or r["platform"].lower() != platform.lower():
            continue
        if not r["video_id"] or r["surface"].lower() != surface.lower() or r["eligibility"].lower() != "eligible":
            continue
        if r["release"] in indexed or r["video_id"] in observed:
            raise ValueError("Two observations for the same release or video in the analysis slice")
        indexed[r["release"]] = r
        observed.add(r["video_id"])
    deltas, detail, extra_minutes, stayed, retention_10s = [], [], [], [], []
    share_events = 0
    for pair, arms in pairs.items():
        a, b = indexed.get(arms[challenger]), indexed.get(arms[control])
        if not a or not b:
            detail.append(f"Pair {pair}: awaiting both {surface} observations.")
            continue
        if a["hook_or_title_arm"] != challenger or b["hook_or_title_arm"] != control:
            raise ValueError(f"Pair {pair}: observed treatment differs from the plan")
        ma, mb = metric(a, test, duration_metric), metric(b, test, duration_metric)
        if ma is None or mb is None or (test == "L" and mb == 0):
            detail.append(f"Pair {pair}: missing metrics, insufficient exposure or undefined denominator.")
            continue
        delta = 100 * (ma - mb) / mb if test == "L" else ma - mb
        deltas.append(delta)
        if test == "P":
            counts = f"{a['shares_or_sends_count']}/{a['reach_accounts']} vs {b['shares_or_sends_count']}/{b['reach_accounts']} shares/reach"
        else:
            counts = f"{a['shown_in_feed']} vs {b['shown_in_feed']} feed offers"
        detail.append(f"Pair {pair}: {ma:.2f} vs {mb:.2f}, change {delta:+.2f} ({counts}).")
        if test == "H" and a.get("retention_10s_pct") and b.get("retention_10s_pct"):
            retention_10s.append(number(a["retention_10s_pct"], "10s retention") - number(b["retention_10s_pct"], "10s retention"))
        if test == "P":
            share_events += int(number(a["shares_or_sends_count"], "shares", integer=True))
            share_events += int(number(b["shares_or_sends_count"], "shares", integer=True))
        if test == "V":
            extra_minutes.append(number(a["edit_minutes"], "edit_minutes") - number(b["edit_minutes"], "edit_minutes"))
        if test == "L":
            stayed.append(number(a["stayed_pct"], "stayed_pct", 100) - number(b["stayed_pct"], "stayed_pct", 100))
    if len(deltas) < 3 or (test == "P" and share_events < 10):
        return ["INCONCLUSIVE: need all three eligible pairs and, for a sharing test, ten combined shares.", *detail]
    margin, wins = median(deltas), sum(d > 0 for d in deltas)
    guards = (not extra_minutes or max(extra_minutes) <= 20 + 1e-8) and (not stayed or min(stayed) >= -3)
    verdict = "REPLICATE on the holdout" if margin >= threshold and wins >= 2 and guards else "KEEP CONTROL"
    units = {"H":"pp stayed", "P":"shares per 1,000 reached", "V":"pp retention change", "L":"% watch-time lift"}
    guard_detail = []
    if test == "H":
        if len(retention_10s) == len(deltas):
            change = median(retention_10s)
            guard_detail.append(f"Median 10s retention difference: {change:+.2f} pp." +
                                (" Rework the opening promise before a rollout." if change < 0 else ""))
        else:
            guard_detail.append(f"10s retention available for {len(retention_10s)}/{len(deltas)} pairs. Check the opening's payoff.")
    if extra_minutes:
        guard_detail.append(f"Largest additional edit time: {max(extra_minutes):+.1f} minutes.")
    if stayed:
        guard_detail.append(f"Largest adverse stayed change: {min(stayed):+.2f} pp.")
    return [f"{verdict}: median {margin:+.2f} {units[test]}, {wins}/3 pair wins.", *detail, *guard_detail]


def earnings(path):
    income = ("ad_cash", "sponsor_cash", "affiliate_cash", "product_cash")
    amounts = (*income, "refunds", "production_cost", "production_hours")
    records = rows(path, ("month", "currency", *amounts))
    if not records:
        return ["PENDING: no monthly cash and labor record."]
    output, keys = [], set()
    for r in sorted(records, key=lambda x: (x["month"], x["currency"])):
        month = date.fromisoformat(r["month"] + "-01").strftime("%Y-%m")
        currency = r["currency"].upper()
        if len(currency) != 3 or not currency.isascii() or not currency.isalpha() or (month, currency) in keys:
            raise ValueError("Use one monthly row per three-letter currency code")
        keys.add((month, currency))
        if any(r[k] == "" for k in amounts):
            output.append(f"{month} {currency}: PENDING. Enter explicit zeros for known zero receipts or costs.")
            continue
        values = {k:number(r[k], k) for k in amounts}
        receipts = sum(values[k] for k in income)
        contribution = receipts - values["refunds"] - values["production_cost"]
        hours = values["production_hours"]
        per_hour = f"{contribution/hours:.2f} {currency}/h" if hours else "hourly return undefined"
        output.append(f"{month} {currency}: {receipts:.2f} received, {contribution:.2f} after refunds and costs, {per_hour}.")
    return output
