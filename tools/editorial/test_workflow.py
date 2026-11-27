"""Regression checks for decisions that can commit substantial production time."""

import csv
import io
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

from board import check_board
from learn import earnings, results
from story import RESEARCH, TEMPLATES, proof_gate, rows, short_gate, starter
from studio import review, start_folder


class WorkflowTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.folder = Path(temporary.name)
        self.origin = datetime(2026, 10, 1, tzinfo=timezone.utc)

    def write(self, name, records):
        columns = next(csv.reader(io.StringIO(starter(name).decode("utf-8-sig"))))
        path = self.folder / name
        with path.open("w", newline="") as out:
            writer = csv.DictWriter(out, columns)
            writer.writeheader()
            writer.writerows(records)
        return path

    def history(self):
        return [dict(video_id=str(n), published_at=(self.origin + timedelta(days=n)).isoformat(),
                     window="7d", stayed_pct=50) for n in range(24)]

    def test_short_uses_only_the_previous_twenty_and_strictly_beats_median(self):
        history = self.history()
        history[0]["stayed_pct"] = 0
        history[23]["stayed_pct"] = 100
        history.append(dict(history[21], window="24h", stayed_pct=99))
        path = self.write("shorts.csv", history)
        self.assertTrue(short_gate(path, "21", "7d").startswith("HOLD: 50%"))
        history[21]["stayed_pct"] = 51
        path = self.write("shorts.csv", history)
        self.assertTrue(short_gate(path, "21", "7d").startswith("ABOVE BASELINE"))
        history[4]["stayed_pct"] = ""
        path = self.write("shorts.csv", history)
        self.assertIn("19/20", short_gate(path, "21", "7d"))

    def test_outliers_equal_to_three_count_with_one_publisher_flagged(self):
        records = []
        for group in range(3):
            target = f"T{group:010}"
            for i in range(6):
                records.append(dict(proof_id=target, role="target" if i == 5 else "peer",
                                    video_id=target if i == 5 else f"P{group:02}{i:08}",
                                    channel_id="same-publisher", format="film", window="7d",
                                    published_at=(self.origin + timedelta(days=i)).isoformat(),
                                    views=300 if i == 5 else 100, cohort_note=""))
        p = self.write("proofs.csv", records)
        self.assertIn("SUPPORTED WITH CAVEAT: 3/3", proof_gate(p)[0])
        records.append(records[0])
        with self.assertRaisesRegex(ValueError, "duplicate video"):
            proof_gate(self.write("proofs.csv", records))

    def test_zero_median_is_undefined_and_lifetime_requires_an_age_note(self):
        target = "T0000000000"
        records = [dict(proof_id=target, role="peer", video_id=f"P{i:010}", channel_id="publisher",
                        format="film", window="lifetime", published_at=(self.origin+timedelta(days=i)).isoformat(),
                        views=0, cohort_note="") for i in range(6)]
        records[-1].update(role="target", video_id=target, views=1000)
        self.assertIn("undefined", proof_gate(self.write("proofs.csv", records))[1])
        for r in records[:-1]:
            r["views"] = 10
        self.assertIn("age match", proof_gate(self.write("proofs.csv", records))[1])

    def observations(self, test):
        plan = [r for r in rows(RESEARCH/"30-video-experiments.csv") if r["experiment"] == test]
        observed = []
        for row in plan:
            observed.append(dict(release=row["release"], video_id="video-"+row["release"],
                                 platform="Instagram" if test == "P" else "YouTube",
                                 surface="Reels" if test == "P" else "Shorts feed",
                                 snapshot_age="7d", hook_or_title_arm=row["treatment"],
                                 shown_in_feed=500, reach_accounts=500, eligibility="eligible"))
        return observed

    def test_opening_signal_ignores_other_surfaces_and_holds_on_missing_data(self):
        obs = self.observations("H")
        for r in obs:
            r["stayed_pct"] = 56 if r["hook_or_title_arm"] == "Actor first" else 50
        obs.append(dict(obs[0], surface="Search", stayed_pct=100))
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "H")[0].startswith("REPLICATE"))
        obs[1]["eligibility"] = "exclude"
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "H")[0].startswith("INCONCLUSIVE"))

    def test_shares_use_accounts_reached_and_need_enough_actual_events(self):
        obs = self.observations("P")
        for r in obs:
            r.update(shares_or_sends_label="shares", shares_or_sends_count=1 if r["hook_or_title_arm"] == "Proof at 8s" else 0)
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "P")[0].startswith("INCONCLUSIVE"))
        for r in obs:
            if r["hook_or_title_arm"] == "Proof at 8s":
                r["shares_or_sends_count"] = 4
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "P")[0].startswith("REPLICATE"))
        obs[0]["shares_or_sends_label"] = "sends"
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "P")[0].startswith("INCONCLUSIVE"))

    def test_positive_cue_lift_can_fail_the_labor_guardrail(self):
        obs = self.observations("V")
        for r in obs:
            timed = r["hook_or_title_arm"] == "Timed highlight"
            r.update(retention_proof_entry_pct=75, retention_3s_after_proof_pct=78 if timed else 70,
                     edit_minutes=70 if timed else 40)
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "V")[0].startswith("KEEP CONTROL"))

    def test_longer_edit_can_fail_the_swipe_guardrail_even_with_more_watch_time(self):
        obs = self.observations("L")
        for r in obs:
            long = r["hook_or_title_arm"] == "38–40 seconds"
            r.update(stayed_pct=60 if long else 65, avd_seconds=36 if long else 22)
        self.assertTrue(results(self.write("channel-measurement-log.csv", obs), "L")[0].startswith("KEEP CONTROL"))

    def test_money_keeps_unknown_distinct_from_zero_and_subtracts_costs(self):
        line = dict(month="2026-11", currency="USD", production_hours=10, ad_cash=0, sponsor_cash=50,
                    affiliate_cash=0, product_cash=0, refunds=5, production_cost=15)
        self.assertIn("3.00 USD/h", earnings(self.write("commercial.csv", [line]))[0])
        line["ad_cash"] = ""
        self.assertIn("PENDING", earnings(self.write("commercial.csv", [line]))[0])

    def test_new_story_holds_without_evidence_and_existing_work_is_protected(self):
        story = self.folder / "one-story"
        names = ("brief.md", "topic-scorecard.csv", "proofs.csv", "shorts.csv")
        start_folder(story, names)
        self.assertIn("Film decision · HOLD", review(story, None, "72h")[-1])
        self.assertIn("DIAGNOSTIC ONLY", review(story, None, "7d")[-1])
        with self.assertRaises(FileExistsError):
            start_folder(story, names)

    def test_board_allows_one_frame_to_show_proof_but_reports_a_late_receipt(self):
        demo = TEMPLATES.parent / "examples" / "tsmc-board.csv"
        passed, report = check_board(demo, 38, "short")
        self.assertTrue(passed)
        self.assertIn("64.4%", " ".join(report))
        beats = rows(demo)
        beats[0]["proof_on_s"] = "1.5"
        passed, report = check_board(self.write("beats.csv", beats), 38, "short")
        self.assertFalse(passed)
        self.assertIn("visible when the claim is spoken", " ".join(report))

    def test_public_census_dates_show_a_two_upload_baseline_is_weak(self):
        example = TEMPLATES.parent / "examples" / "paper-billions-proof.csv"
        summary, detail = proof_gate(example)
        self.assertIn("1/3", summary)
        self.assertIn("2 peers", detail)

    def test_the_swing_uses_ten_comparisons_and_discovery_can_use_twenty(self):
        target = "T0000000000"
        records = [dict(proof_id=target, role="peer", video_id=f"P{i:010}", channel_id="publisher",
                        format="film", window="7d", published_at=(self.origin+timedelta(days=i)).isoformat(),
                        views=10 if i < 10 else 100, cohort_note="") for i in range(21)]
        records[-1].update(role="target", video_id=target, views=210)
        path = self.write("proofs.csv", records)
        self.assertIn("0/3", proof_gate(path)[0])
        self.assertIn("1/3", proof_gate(path, 20)[0])

    def test_average_percentage_viewed_above_100_is_valid_and_secondary(self):
        history = self.history()
        for record in history:
            record.update(window="72h", apv_pct=110)
        history[21].update(stayed_pct=51, apv_pct=121)
        result = short_gate(self.write("shorts.csv", history), "21", "72h")
        self.assertTrue(result.startswith("ABOVE BASELINE"))
        self.assertIn("APV 121%, prior median 110%", result)

    def test_working_forms_come_from_the_archived_research(self):
        for name in ("topic-scorecard.csv", "30-video-experiments.csv"):
            self.assertEqual(starter(name), (RESEARCH/name).read_bytes())
        fields = list(csv.DictReader(io.StringIO(starter("channel-measurement-log.csv").decode("utf-8-sig"))))
        original = rows(RESEARCH/"channel-measurement-log.csv")
        self.assertEqual(len(fields), 224)
        for copied, source in zip(fields, original):
            self.assertEqual(copied.pop("edit_minutes"), "")
            self.assertEqual(copied, source)

    def test_a_missing_template_does_not_leave_a_partial_new_story(self):
        dest = self.folder / "new"
        with self.assertRaises(FileNotFoundError):
            start_folder(dest, ("brief.md", "no-such-template.csv"))
        self.assertFalse(dest.exists())


if __name__ == "__main__":
    unittest.main()
