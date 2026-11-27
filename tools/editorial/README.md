# The Wrapper Economy editorial workflow

Spend the first production hour finding the fact that makes a viewer care. A pitch needs Abhi's angle, someone with something at stake, a newly answerable question and a receipt the editor can show. Preserve the edit hours for pitches that earn them. This directory connects those decisions to the existing production skills and the results of the finished film.

Start from the repository root with Python 3.10 or later. On Windows, `py -3` can replace `python3`. Editorial commands use the standard library. The optional encode checks use the existing `ffprobe` and `ffmpeg` on the editor's PATH.

```sh
python3 tools/editorial/studio.py cycle content-creation/calendar/december-swing
python3 tools/editorial/studio.py new content-creation/videos/first-pitch/00-raw/editorial
python3 tools/editorial/studio.py review content-creation/videos/first-pitch/00-raw/editorial
```

`cycle` creates the 30-release plan, measurement log and actual-cash ledger. `new` creates one story brief, the weighted scorecard, a beat sheet and the two evidence sheets. Both accept a new destination of your choice. The three research CSVs come from the [dated research kit](../../content-creation/research/creator-performance-2026-11-27). The working log adds edit minutes for the cue test. Keep the original thought in `00-raw/thoughts.md`, the approved script in `01-script/`, claims in `02-claims/`, the board in `05-storyboard/` and the signed-off QA in `07-qa/`. The supplemental brief links to those files.

## Who does what

| Stage | Working decision and output |
| --- | --- |
| Research | Start with a thought from Abhi or a research lead he selected. Record who pays, who benefits, the release date of the new evidence, a rival explanation and one comparable failure. Check US-facing demand. Record promising and rejected pitches. Refer to creators for visual grammar and storytelling structure only. |
| Shortlist | Score 13 factors from 0–4 with evidence. A score of 75/100 makes a pitch worth reviewing, 60–74.9 calls for revision and below 60 parks it. A high score cannot supply the three comparison videos or Abhi's topic decision. |
| Package and script | For a film, develop ten titles and three covers first. Write from Abhi's angle. Put the biggest defensible number on frame one. Give the audience a decision in the first five seconds. Pair every spoken factual claim with a visible receipt, then reveal the hidden mechanism around 80% and pay off the opening. Use the story's beat sheet for timing. Save the exact script revision that passes Gate A. Present the storyboard and assets for Abhi’s Gate B approval before rendering. |
| Board and edit | Select the matching existing style and skill from the repo's skills index. Use a timed board to decide when a viewer sees the transaction, the comparison and the reveal. Each cut should answer a question or introduce evidence. The brief links to the exact spoken cue, source asset and sound cue for the Gate B board. |
| Review the actual encode | Run the media checks below. Complete the nine-point review in the episode's existing QA folder. Give Abhi the final cut, purpose-built cover, exact text and the known limits. Allow the handover’s 48-hour rough-cut review. Record final approval against the reviewed revision. At 48 hours after publication, review CTR and retention separately. |
| Learn and earn | Capture 24h, 48h, 7d and 28d by platform. Compare comparable traffic at equal ages, then record one decision. Count actual income, refunds, costs and hours at month end. Revisit the film format after six swings. |

**The scope of the competitor finding.** On 27 November 2026, all nine visible Paper Billions releases were long-form. The top three earned 89.8% of its film views. The channel credited Overnight, an established production operation. The useful transfer is separating research, packaging, writing, editing and review into distinct decisions. The Short experiments below test whether any technique transfers to our audience. [Channel credits](https://www.youtube.com/post/UgkxDzlvUxzEQD1tW8s1Fc6bC6iseVHVys-k) · [Studio](https://www.madeovernight.com/)

**First live pitches.** The [long-form skill](../../custom-skills/local-longform-documentary/SKILL.md) already records the NVIDIA fear story and the coding-agents market story as Abhiram’s first swings. Start with his original angle for one of those, check the existing episode inventory and verify evidence for that exact question. The research leads in the experimental calendar can be replaced by an approved topic with comparable conditions. Record the actual assignment before release.

## The two film gates

**Comparable public outliers.** Enter one row per video in `proofs.csv`. In each group, `proof_id` is the 11-character YouTube ID of the target video. Enter it once as `target`, then add the immediately preceding comparable videos as `peer`. The swing gate uses the latest ten. The weekly discovery check can use up to 20 with `proof --cohort-size 20`. Each row carries its own video ID, the same channel ID, the format (`film` or `short`), publication timestamp with offset, observation window and views. If the public listing exposes only dates, use YYYY-MM-DD for the whole group and restrict peers to strictly earlier dates. Reconstruct the watch link as `https://www.youtube.com/watch?v=VIDEO_ID`. Use the same observation age within each group and record where the data came from. A pitch needs three distinct targets at or above 3× their own cohort median. Several may come from the same channel. The readout flags publisher concentration. A cohort with fewer than five usable comparisons counts with a weak-baseline flag. A zero median makes the ratio undefined. For lifetime counts, state the age-matching method in the target's `cohort_note`. Those comparisons are provisional.

Run `python3 tools/editorial/studio.py proof tools/editorial/examples/paper-billions-proof.csv` for a real calibration. The NVIDIA dinner film had 3,307,514 public views in the research snapshot, but only two preceding public films. It clears 3× against those two films and counts as one caveated outlier. One famous hit still leaves two more proofs to find.

**Own audience signal.** Add the test Short and its immediately preceding comparable YouTube Shorts to `shorts.csv`. Enter the publication timestamps with timezone and their first-window stayed-to-watch percentages on a 0–100 scale. Include all twenty predecessors, including those with missing measurements. Keep unobserved percentages blank. For the swing decision use the first 72 hours on the Shorts feed for the pilot and its predecessors. Also review APV at that window. During an approved opening experiment the paired performance read is at seven days. Never replace a missing recent observation with a better older Short. The test must strictly exceed the median. A tie holds. The audience signal, proof and editorial score are printed separately.

```sh
python3 tools/editorial/studio.py review content-creation/videos/first-pitch/00-raw/editorial --short YOUR_VIDEO_ID --window 72h
```

Other windows are available as diagnostics. Only the 72h read can qualify the Short for a film. Capture this additional hook-test snapshot in `shorts.csv` beside the four standard measurement-log windows. Eligibility for editorial review is a decision prompt. Abhi selects the angle, approves the exact script at Gate A, approves the storyboard and visuals at Gate B, and approves the finished package before scheduling. These commands read local files and have no publishing or scheduling integration.

## Use the production stack you already have

Before rendering, run the beat sheet against the planned duration. Enter one row per timed line. Mark a factual assertion or inference with a source, precise locator, the time the claim is spoken and the interval its proof is visible. Mark the earliest explanation of the mechanism once. The check reports pacing, a late or missing receipt, the marked reveal, and any missing visual or sound plan. It cannot tell whether the cited document proves the line. An editor verifies that directly.

```sh
python3 tools/editorial/studio.py board tools/editorial/examples/tsmc-board.csv --runtime 38 --kind short
```

The sample combines the existing pilot's narration and sentence timing with a proposed edit board. It distinguishes the start of the explanation at 24.48s from the name reveal at 31.27s.

| Work | Existing stack and specific edit check |
| --- | --- |
| 2D, typography and receipts | HyperFrames, GSAP and the episode's SVG/HTML assets. Build one reusable receipt crop and one to-scale comparison. Animate the word, object or axis that changes the explanation. Keep the backdrop fixed. |
| Long-form and 3D | Use the established Remotion project where appropriate. Prefer related real footage or a press render for a physical hero. Use Blender selectively for an approved explanatory object or camera relationship. Check a low-resolution board before a full CPU render. Reuse assets and render one project at a time. |
| Voice and sound | Render approved Kokoro `af_heart` sentences. Align faster-whisper word times to the approved script and check names, dates and amounts by ear. Use original or cleared SFX at the evidence reveal. Listen on a phone speaker. |
| Captions and cover | Inter 800, a maximum of two lines, active-word styling and the bottom-right handle on every frame. No captions over faces or receipts. Design a separate cover. Check readability at phone size with sound off. |
| Final file | Technical format, transcript, loudness/peak, black frames, freezes, sampled frames, reveal timing, caption sync and original cover make up the nine-point QA. Save exact exceptions, such as a deliberate black cut, and inspect the relevant frames. Record the release asset revision and distinct approval. |

**Skills already documented in the channel handover.** For public discovery use the existing YouTube setup of Agent Reach or enter the public watch-page evidence manually. Use the existing rea-video workflow when you need to inspect an accessible reference shot. Record what its composition teaches, then design a new shot for Abhi's own claim. Stickman Video Director's local Code Engine (Mode B) is an optional fit for an original actor-and-prop illustration. Log the editing minutes and test comprehension before expanding that style. For documentary receipts, adapt the existing Receipt Cut or HUD treatment only where the source changes how the viewer understands the decision. Use the [main account’s routing table](../../accounts/wrapper-economy/skill-routing.md), [skills index](../../SKILLS-INDEX.md), [long-film skill](../../custom-skills/local-longform-documentary/SKILL.md), [Short skill](../../custom-skills/local-short-video/SKILL.md) and [QA gate](../../custom-skills/video-qa-gate/SKILL.md) for the active rules and render route. For swings, follow the real-footage-first, faceless treatment and the currently approved house captions and backgrounds.

```sh
python3 tools/editorial/studio.py cut path/to/final.mp4 --kind short --deep
```

Use `--kind film` for horizontal work. The command decodes the supplied file. Picture, codec and signal problems return status 1 for review. Invalid input or missing tools return 2. The loudness review band is ±1 LU around the house target of −14 LUFS and the true peak target is below −1 dBTP. Black events of at least 0.10s and freezes of at least 1.5s are reported with timestamps. Human checks still need an editor. [Worked TSMC pilot review](examples/tsmc.md)

## Use the first 30 releases to make four editing decisions

The supplied calendar is a proposed experiment starting 2 December 2026. It includes 26 original Shorts, reused as Reels, and four conditional films. The six opening-test releases are 1, 2, 3, 4, 6 and 7. Release 5 is a conditional film slot. Defer an unqualified film. Two distinct story leads form a pair. Give both a verified number on screen, match their audience, news age, unit, duration, voice and quality, and alternate assignment order. A treatment cannot justify changing a factual value.

| Block | Challenger and control | Seven-day decision for a fresh holdout |
| --- | --- | --- |
| H · opening | Actor's decision spoken first versus number spoken first | Median +5 percentage points in YouTube stayed-to-watch, at least 2/3 pair wins. Inspect 10s retention for a promise the opening failed to deliver. |
| P · proof | Comparison around 8s versus around 20s | Median +2 Instagram shares per 1,000 accounts reached, at least 2/3 wins and at least ten observed shares across the six releases. |
| V · cue | Timed evidence highlight versus static emphasis | Median +5 points in the change in retention from receipt entry to three seconds later, at least 2/3 wins and at most 20 extra minutes in any compared edit. |
| L · duration | 38–40s versus 30–32s | Median +10% in feed watch seconds per offer, at least 2/3 wins, and no pair loses more than 3 points of stayed-to-watch. Predeclare `--duration-metric avd` when only comparable feed AVD is available. |

Fill the existing rows in `channel-measurement-log.csv`. Assign the actual video ID, observed arm, platform, age and surface. Use `Shorts feed` on YouTube and `Reels` on Instagram. Use platform-reported reach on Instagram, shown-in-feed on YouTube, and the literal label `shares` for the sharing test. Mark `eligibility` as `eligible` only for a comparable, recommendation-eligible, organic observation. Record differences in news, timing, asset quality or promotion in the confounders column. Exclude a compromised pair and collect a replacement prospectively. For the cue test, enter measured hands-on edit time in `edit_minutes` for both arms. Keep `hours_worked` for total production labor. Older logs can add the `edit_minutes` column when starting this test. Enter explicit zeros for measured zeros.

```sh
python3 tools/editorial/studio.py results H content-creation/calendar/december-swing/channel-measurement-log.csv --plan content-creation/calendar/december-swing/30-video-experiments.csv
python3 tools/editorial/studio.py money content-creation/calendar/december-swing/commercial.csv
```

The comparison requires 500 feed offers or 500 reached accounts per arm. All thresholds are local decision rules. Small samples remain inconclusive. Confirm the best result on the two reserved original stories using the winning block's metric and guardrails. For eligible films, compare two titles on the same thumbnail using the platform's concurrent test. Record the watch-time outcome or “inconclusive” at completion. Watch 30s retention, Browse and Suggested separately, and returning viewers at 28d. Compare series after six qualified films using equal ages and watch hours per production hour.

## Judge the money separately

Enter one row per month and currency in `commercial.csv`. Enter actual cash received for ads, sponsors, affiliates and products. Deduct refunds and actual production costs, then divide by recorded production hours. Use the same currency and a consistent cash accounting basis. Blank means unknown. Zero means the account was checked and earned or spent zero. A sponsor inquiry, verbal quote, estimated Studio payout or subscriber count belongs in the notes until cash arrives.

At the monthly review, put actual revenue/hour next to returning viewers, film watch hours per production hour, and paid conversions attributable to a specific offer. Sponsor activity remains subject to the owner’s existing commercial policy. This shows whether the channel is developing repeat demand and whether more editing time pays for itself. Reinvest only against a measured bottleneck. The 50K–60K subscriber goal is tracked separately.

After modifying the editorial rules, run `python3 -m unittest discover -s tools/editorial -p test_workflow.py` from the repository root. The regression cases cover the prior-20 boundary, missing data, provisional proof, edit time, receipt timing and cash accounting.
