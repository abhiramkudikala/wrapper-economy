---
name: local-longform-documentary
description: Long-form documentary swings for The Wrapper Economy: EarlyMan skeleton, Receipt Cut + HUD, hit doctrine, pipeline. Use when planning, scripting or building an 8-12 min documentary swing.
---

# Long-form documentary swings

The engine of the channel. One 8-12 minute long-form every 10-14 days, built to be a hit, not to fill a slot. Shorts are hook tests and trailers only; they live in `local-short-video`. This skill owns the long-form: the EarlyMan narrative skeleton, the Receipt Cut + HUD, and the hit doctrine.

First swings under this skill: the NVIDIA fear video and the coding-agents market video (ordered 27 Nov 2026, long-form, 8-12 min each).

## House rules (permanent, Abhiram's orders)

- **Gate A first.** Every script comes from his thoughts; he approves the exact script before anything is built. Hook-picking is his: propose mechanisms, he picks one per video. Never auto-pick.
- **Faceless.** No face, no talking head, no host, no photos of any person. Personal-space rule: when a story touches a real person's private life, state the reported trigger in one factual line only, no names of private individuals, no details, no speculation.
- **Real footage first (his order, 27 Nov 2026).** Stock images and stock videos related to what the VO is saying get more audience attention than built visualizations; the built visualizations were failing on the audience side. Keep a built visualization only when strongly confident it will work; otherwise use basic ones (bar chart, flow chart) to show a number or a process. When the VO names a company or brand, show its logo on screen. A physical hero object gets a real photo or press-render PNG, never a drawn vector, emoji, or SVG. Code graphics are for diagrams only.
- **Static solid stage.** Motion lives inside the stage, on the photo or diagram layer, never on the backdrop. No animated gradients, particles, or drifting texture.
- **Captions: Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box.** Default is captions on for long-form. Whether long-form goes clean documentary (no captions) is an open question for his call; do not drop captions without it.
- **Hold the mechanism, not the outcome.** The opening may show the question and the outcome in frame 1. What is withheld is HOW it works, until about 80 percent. The hero name still gets its reveal moment later.
- **Evidence-first.** Claim, then proof on screen at the exact moment the claim is spoken. Claim sheet, one row per claim, primary sources only (SEC EDGAR, company investor pages and earnings transcripts, arXiv, government program pages, Hugging Face model cards). Unconfirmed is marked "reportedly". No invented quotes, no fake screenshots, no AI-generated "proof".
- **No em dashes in any audience-visible text.** On-screen text, titles, descriptions, captions. Use commas, full stops, or restructure.
- **Zero budget.** Free and open-source tools only. No paid stack, no paid API, no paid voice.
- **Approval before scheduling.** He sees the exact text and visual before anything is queued or published.
- **No brand name in a video.** No investment-advice language, no buy or sell calls. Never present the narrator as a human analyst.
- **Voice: Kokoro af_heart, working voice, approval per video, never standing.** Chatterbox is deleted on his order (2026-11-16); do not reinstall. Gemini TTS is not in the pipeline, not tested, not adopted. Piper is untested and is not a default.
- **Loudness: about -14 LUFS integrated, true peak below -1 dB.**
- **16:9 for long-form.** Trailer Shorts are re-laid in 9:16 from the same data, never cropped from the 16:9 frame.

## The narrative skeleton (EarlyManClips, adopted 27 Nov 2026, Option A)

Source: `~/workspace/content-creation/research/earlyman-clips-2026-11-27/BREAKDOWN-REPORT.md`. Three full auto-caption transcripts analysed (TPU vs GPU, 9:22; Musk vs ASML, 10:36; PastLight rain video, 9:12). This skeleton replaces the looser long-form shape; it fits the swing format exactly.

1. **Cold open, first ~30 seconds: date + concrete number + problem, then the thesis as a question.** Interrogate the title, do not assert it. "Nvidia is never coming close to Google. Is that true? On sales, no. The line is half right."
2. **One framing device carries the whole video.** A test bench, a queue, a riverbed. Name it, return to it in every beat, close on it.
3. **One hero number is the thread.** Introduce it early ("Here is the number to hold on to"), repeat it across beats, return to it in the closer. One number the viewer carries, not a new number every beat.
4. **Mechanism by analogy, not jargon.** A TPU is a grid where numbers pass cell to cell like a heartbeat. The analogy is something the viewer already understands.
5. **One named human anchor.** Tommy the student who never pays, Ada the nurse whose pension owns the queue. A named third person makes the abstract concrete. Anchors are invented illustration characters; flag fictional characters as made up in the description (Milo in Time practice). Never present them as real people.
6. **A steelmanned counter-case ("The Other Side") before the verdict.** Four points, each given real weight. This is what makes a nuanced verdict believable.
7. **A nuanced verdict.** "The line is half right" beats a clean yes or no, and it protects the thesis while pressure-testing the claim.
8. **"What to Watch" closer.** Three concrete forward items, a checklist not a summary. It also doubles as a Shorts-hook generator for the following week.
9. **Description ends with a specific, answerable question.** "Which race matters more to you: who sells the most chips, or who makes an answer cheapest?"
10. **Chapters: 8-10, named as beats, timestamps in the description.** "The Only Door", "The Queue", "The Other Side", not dry topic labels.
11. **Public honesty box in the description (PastLight standard).** What is real, what is illustration or stand-in, what is unsettled, plus the full source list with dates. Stronger than a short source line: it is the trust device.

**Pacing: 144-159 wpm, calm documentary, about 1,300-1,900 spoken words for 8-12 minutes.** The Shorts pace (~220 wpm, Varun Mayya style) does NOT carry into long-form.

## The "X vs Y" hook-test frame

Vs/conflict framing with famous names is the strongest packaging layer in the study: all four of EarlyMan's top videos are vs-framings (TPU vs GPU, Musk vs ASML, Musk vs Nvidia, China vs Musk/Nvidia). Test it as a 30-40 second Short first, per the swing rules; the hook test picks the hook, the proof gate picks the topic. The title makes a falsifiable, argumentative claim, and the video then half-agrees with it. That contradiction engine is the same one as the Jensen Short ("board said never, then voted yes").

## The Receipt Cut + HUD (Jensen long-form, 24 Nov 2026)

Source: `~/workspace/content-creation/videos/jensen-returns-longform/VISUAL-PLAN.md`. The signature move for every factual claim, so viewers learn the grammar and trust it:

1. **Wide:** the real document, whole, slightly dimmed.
2. **Punch-in:** 0.4 second ease-out zoom to the exact line.
3. **Highlight:** amber sweep that lands on the key word as the narrator says it.
4. **Chip:** a small source chip bottom left ("SEC 8-K, Nov 12, 8:52 ET"). Fades with the cut.

**Pacing:** a visual change every 3-5 seconds in the cold open, every 6-8 seconds elsewhere. No static frame longer than 4 seconds. One idea per screen, 7 words of on-screen text or fewer per card. Numbers are huge (at least 25 percent of frame height) with a small source chip. Every act opens with a fresh visual language shift so a viewer feels progress.

**HUD (orientation without narration):** series tag top left from 0:03 (the subscribe-worthy identity); a day counter top right when the story is day-by-day; a thin price line along the bottom edge that draws left to right as the story advances, turning red or green only on closes. Silence is a cut: 0.3-0.4 seconds of black before each turn.

**Type and colour:** Inter or Archivo bold headlines, JetBrains Mono for numbers and filing text. Background near-black #0E1116 for long-form. Receipt highlight amber #FFC83D. Chip: 70 percent white on 20 percent black. Captions on for the whole video.

**Sound:** one low tension bed, about 90 BPM, ducked 14 dB under the voice. A soft tick on each number reveal and each day change. A low hit only on the four turns. A 0.25-0.4 second pause before every number and after every turn.

## The hit doctrine (27 Nov 2026, his order)

- **YouTube is a satisfaction engine, not a meritocracy.** It rewards CTR and watch time, and it pushes a video from a brand-new channel to millions of people if the video itself satisfies viewers, regardless of the channel's size or history.
- **Hits beat volume.** One hit compounds: it feeds the algorithm data, gets pushed further, and gives the next video a head start. Forty more videos without a hit add nothing. Nothing accumulates except a hit. The more frequently a creator uploads without a hit, the less likely any single video is to cross a success threshold.
- **Engineer hits, do not run a treadmill.** Each swing is one engineered asset: proof-gated topic, packaged before scripting, hook-tested, built to a retention plan, reviewed at 48 hours, iterated deliberately.
- **Packaging is the product.** Title plus thumbnail decide the click; the script decides the watch. Package before scripting (10 titles, 3 thumbnail concepts, he picks). 48-hour review: low CTR swaps the thumbnail first, then the title, one change at a time. A retention cliff in the first 30 seconds gets logged and fixed in the next video.
- **Hook in the first 30 seconds, receipt in frame 1.** Date plus number plus problem, thesis as a question, first receipt on screen immediately. The first spoken line is 10 words or fewer. No "in this video", no channel intro. Delete the first sentence and check whether the video starts better; it usually does.
- **Front-loaded value.** The first payoff lands fast. Every beat opens a small loop into the next beat. One payoff per beat.
- **Re-engagement cadence.** Visual change every 6-10 seconds in long-form. A pattern interrupt every 60-120 seconds: the counter-case, a dialogue vignette, an analogy, a contradiction split. No static stretch, no sagging middle.
- **Deliberate iteration.** Test a hook, read the retention data (CTR at 24 and 48 hours, retention at 0:30 and at the halfway mark, subs per 1,000 views), refine the next script from the signal. Log every swing in the swing log. After 6 swings, double down on the format of the best one. One variable per video.
- **Format reference only: Paper Billions (@PaperBillionsTV), "Money stories, drawn on paper".** A tight faceless narrative format with an unmistakable promise; the lesson is the consistent promise and the hit-first cadence. Verified counts (snapshot 27 Nov 2026): 9 films, channel joined Sep 2022, median 178,172 views, largest 3.31M, smallest 19,218. It is Overnight's demonstration channel (madeovernight.com credits it for research, writing, design, sound) with a professional production operation behind it, so it is NOT a fair solo-creator comparison; the hit-driven doctrine stands, the comparison carries that caveat. Never cite the pasted counts (6 films, new channel, median ~10K).
- **Crayon Capital already proved the same point in this operation (22 Nov 2026):** outlier-driven, not volume-driven; median gap 15 days, about 2 videos a month, each heavily produced; value in the long tail and search, not in posting frequency.

## Compatible devices (cross-reference, do not duplicate)

- **TSMC 9-beat mechanism arc** (hook number frame 1, question, physical system, two jobs, blueprint, into silicon, scale with counters, trust question, reveal at ~80 percent, business payoff): `local-content-writing` §3e.
- **Obssia problem-solution chain** (chain problem to solution to new problem about six times; false victory then the catch; name every mechanism and label it on screen; one recurring hero object; withhold the hero name until ~80 percent): `local-content-writing` §3f.
- **Crayon long-form formula, 13-17 min** (hook 0:00-0:30 outcome first, pivot plus time jump, four chronological acts, one analogy per concept, dialogue vignette every 60-120 seconds, "but" pivots, numbers as punctuation): `local-content-writing` §3b. The swing cut (8-12 min, 1,300-1,900 words) is §3c.
- **Swing hook formulas** (famous name wrong assumption, wrong number, hidden dependency, contradiction, the bill, unseen number): `local-viral-hooks`, "Swing hook formulas".
- **The Receipt Cut + HUD** above is the Jensen implementation of the evidence-first rule; the TSMC evidence cards and the Obssia labels are compatible devices for the same beats, not replacements.

## Do NOT adopt (hard rules)

- **AI-generated illustrations as the main visual carrier.** Reverses his 26 Nov ASML real-footage call and conflicts with real-footage-first.
- **AI caricatures of real people on thumbnails or covers.** Musk tearing a chip, Pichai vs Huang face-off. We have never put an AI-generated face of a real person on a cover.
- **2.7 videos a day cadence.** High volume without a hit; it produced 26 sub-3,000-view videos on the reference channel and breaks the swing strategy.
- **Loose sourcing.** The 295k-view TPU video lists zero sources in its description and leans on "one industry estimate" phrasing. Keep our claims system; every number traces to a claim-sheet row.
- **The calm 144-159 wpm tone for Shorts.** Shorts stay ~220 wpm Varun Mayya style; their two ~60 second videos got 57 and 43 views.
- **"Lemo-Opuscar engines (MIT)".** Unverified, appears nowhere in the pulled metadata; never cite, never adopt.
- **Gemini TTS.** Not in the pipeline, not tested, not free at scale. Voice stays Kokoro unless he picks another.
- **Quote only verified counts.** Paper Billions (snapshot 27 Nov 2026): 9 films, joined Sep 2022, median 178,172 views, largest 3.31M, smallest 19,218, Overnight's demonstration channel. EarlyManClips (27 Nov yt-dlp pull): 30 films + 4 Shorts, joined 17 Nov 2026, median 268.5 views, largest 302,473, 1,350 followers. The pasted counts (Paper Billions 6 films/new channel/median ~10K; EarlyMan 50 videos, 628 subs, 267K views) are WRONG; never cite them.

## Pipeline (one swing)

1. **Proof gate (20 min per topic).** Search the topic's famous name on YouTube, sort by views and by upload date. For 6-10 results, divide each video's views by that channel's median views on its last 10 uploads. Three at 3x or better passes. Record in the Sheet with the date.
2. **Packaging.** 10 titles and 3 thumbnail concepts; he picks one, then the script pays off that promise. A video whose packaging you cannot get excited about does not get made.
3. **Hook test Short (30-40 s)** with the exact hook the long-form will open with, plus about 25 seconds that deliver the first payoff. Publish at 12:00 noon ET (22:30 IST). Judge at 72 hours on viewed vs swiped away and average percentage viewed against the last-20 median. Greenlight or kill; two tries per topic, then drop it.
4. **Gate A.** Script from his thoughts; he approves the exact script first. Hook-picking is his.
5. **Claim sheet.** One row per claim: source URL, date, where the number sits, status confirmed or reportedly. Primary sources only.
6. **Build.** Receipt Cut + HUD, real footage first, SFX on reveals, captions Inter 800 word-synced. QA gate before he sees it.
7. **Publish Thu or Sat 9:00 am ET (19:30 IST).** 48-hour review: CTR, retention at 0:30 and halfway, subs per 1,000 views, US share. Log in the swing log. One variable fixed in the next video.

## Creator Performance Research (28 Nov 2026)

Source: `content-creation/research/creator-performance-2026-11-27/Creator_Performance_Research.pdf` ("Why nine films reached millions", snapshot 27 Nov 2026) plus the kit CSVs in the same folder. Reports A-E plus appendices. This section is additive; it does not change the hit doctrine, the swing cadence, or the EarlyMan skeleton above.

**Verified counts (use these, never the pasted ones).** EarlyManClips: 30 films + 4 Shorts, joined 17 Nov 2026, median 268.5 views, mean 13,530, smallest 44, largest 302,473 (TPU vs GPU, 26 Nov); 1/30 over 100K, 0/30 over 1M; top 3 films = 90.4% of all views. Paper Billions: 9 films, joined 21 Sep 2022, median 178,172, mean 728,596, smallest 19,218, largest 3,307,514 (How a Chinese Spy Got Inside Nvidia, 10 Nov); 5/9 over 100K, 3/9 over 1M; first four films = 93.5% of total views. Paper Billions credits Overnight (madeovernight.com) for research, writing, design and sound; Overnight calls the channel its own demonstration of its production system. Staffing, acquisition spend, conversion and attributable effect on reach remain private. Original vs sequel: the NVIDIA dinner story did 3.31M; the chip sequel did 94,232 (35.1x gap); Reuters covered the allegations one day before the original.

**Ranked findings (Report E, highest leverage first).**
1. Protect the typical upload from weak ideas: keep an idea ledger including losing ideas; judge by the rolling same-age median; share results above 10K with and without the largest hit.
2. Put the unresolved decision on screen: test two opening forms across three pairs; keep the fact that advances the story in both versions.
3. Look for the first newly answerable question in a news cycle: timestamp when the receipt became public; ask what genuinely changed since the last film; compare 7-day demand fresh vs follow-up.
4. A production system can have its own business case: reuse receipt, comparison and prop scenes; track median labor, factual errors and comprehension per film.
5. A result on one surface is a hypothesis for another: separate denominators per surface; judge films by film watch time and returning audience.
6. Familiar art is available to winners and losers: compare the timing of one evidence cue; invest in more complex animation only after watched hours per person-hour persists across multiple topics.
Debunked: nine equal wins; more uploads caused A to fail; secret paid traffic, fake views, inherited audience; same software; always lead with the biggest number; a comparison beat guarantees saves; 50K subs means steady income.

**Topic scorecard (Report D).** 13 factors, weighted 0-100: audience demand 14, proven topic performance 12, brand alignment 8, novelty 8, low saturation 7, curiosity gap 8, emotional stakes 5, hook specificity 9, story potential 6, visual potential 7, shareability 8, production feasibility 4, value for effort 4. Rate each 0-4; score = sum(weight x rating/4). Thresholds: 75+ shortlist, 60-74 revise, below 60 park. Recalibrate after 12 decisions. Blank scorecard: `content-creation/research/creator-performance-2026-11-27/topic-scorecard.csv`.

**Measurement protocol (Report D).** Snapshot every upload at 24h, 48h, 7d, 28d. Label missing, suppressed and genuinely zero separately. One record per platform, surface and age. Report the rate AND the numerator (e.g. IG shares per 1,000 accounts reached + absolute shares). Blank log: `content-creation/research/creator-performance-2026-11-27/channel-measurement-log.csv`.

**Weekly search (45 min).** 0-10 min: collect dated questions. 10-25: find three relevant public films vs up to 20 prior same-format releases. 25-35: saturation search, exact premise + 2 synonyms, previous 14 days. 35-45: score, draft 10 titles + 3 cover sketches for the best.

**Approval and learning.** Evidence + originality ledger; the audience promise in one line; packaging desk test (5 target viewers, fewer than 4 identify the question -> revise); script/storyboard (one claim per beat, counterevidence, mechanism label, checkable comparison); Short-to-film gate (30-40s Short must exceed the last-20 comparable Shorts' stayed-to-watch median); QA 9 checks; after release, 7d one-sentence falsifiable explanation + closest counterexample; 28d revise the next brief.

**Next 30 videos (Dec 2 2026 - Jan 29 2027).** 26 Shorts + 4 conditional films. Full plan: `content-creation/research/creator-performance-2026-11-27/30-video-experiments.csv`. Tests: H openings, P proof timing, V evidence graphic, L duration, R holdout, F gated films with native title tests. Minimums: 500 eligible feed offers per Short or 500 accounts reached per Reel; 24h/48h read, 7d evaluation, 28d persistence check.

**December opening experiment (Test H, PLANNED, not executed).** Number-first vs actor-decision-first openings, 6 Shorts, 3 pairs; primary metric YouTube stayed-to-watch (percentage points); advance when the median beats +5pp and at least 2 of 3 pairs win. Needs his story pick before it runs.

**First decision (the report's words):** keep the existing renderer; put the next production hour into two storyboard openings for one approved story, measured across three pairs of original Shorts in December.

**Zero-budget production (unchanged).** Keep HyperFrames (Apache-2.0); GSAP $0 standard licence / Remotion; Inkscape, Audacity, Kokoro-82M, FFmpeg, Blender/Three.js selective, Manim/Motion Canvas. Time estimates: ~2-4.5 hands-on hours per Short, 9-21 hours per film.

**Economics (Report C).** YPP India gates: 500 subs + 3,000h or 3M Shorts views; full ads 1,000 subs + 4,000h or 10M Shorts views (Gate 2 from Feb 1 2027: 1,000 subs + 8,000h or 20M Shorts views; see the strategy skill OS section). At 100K eligible monthly film views and $2 net RPM, about $200/month.
