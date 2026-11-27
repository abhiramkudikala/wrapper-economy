# Script and produce short-form video

Two jobs, one skill: write the script, then build the video. The script's only job is to be un-skippable, and the deciding metric is watch-through, not likes.

## House rules

- Use static solid backgrounds only: white, black, or one solid colour per beat. No ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture. Keep camera movement on the photo or diagram layer, never the backdrop.

- Use one caption system everywhere: Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box. Never use the black-on-#FFD400 yellow flood box. Talking-head format uses small mono captions at the seam, with no selection box over the face.

- Narrator voice is Kokoro af_heart, the working voice since 2026-11-16. Abhiram ordered Chatterbox deleted on 2026-11-16, so ~/chatterbox-env and the weights are gone. Do not reinstall Chatterbox or attempt a Chatterbox render, and do not use Coqui XTTS or Piper as the default. Label every build with the voice used. He judged Kokoro flat and robotic before the deletion, so treat Kokoro as the working voice until he picks another, not as a locked permanent pick. Final mix is -14 LUFS. This voice is for The Wrapper Economy only. The Sakhi female voice is undecided, since it was Chatterbox Turbo and that is also deleted, so do not assume a Sakhi voice until he picks one.

- Before rendering voiceover, do not run the old Chatterbox memory check, since Chatterbox is deleted. Render with Kokoro af_heart. When Kokoro fails, stop, report the failure plainly, and get Abhiram's pick instead of silently switching voice or reinstalling Chatterbox. Fish Audio is not a ready fallback: it needs a free account and API key he has not created, and its free tier is personal use only, so do not use it for published videos without his key and his approval.

- Show real evidence as B-roll: every video with real source material must show it full-screen or large, readable, held long enough to read, at the exact moment the VO talks about it. Never let a beat that owns a real image play over a bare solid stage with only text. Rebuild a chart as our own readable component for screenshots, never just zoom one, and the rebuilt component is the B-roll.

- Every video on a newly launched model covers use cases, benchmarks with honest losses and cost alongside score, pricing per token and per task, and how and where to access it. B-rolls are proper launch images. Missing any of the four means the script is not done.

- All new builds carry the watermark @thewrapper.economy, bottom-right, Inter 700 about 30px, white 55-65 percent opacity, no box or animation, never over faces or captions. Finished videos are not rebuilt for it.

- Hold the reveal: hold the mechanism, not the outcome (reframed 2026-11-21, growth research, his go). The hook may show the question and the OUTCOME in frame 1. What is withheld is HOW it works (the mechanism), until about 80 percent. The hero wordmark, logo, and name still get their reveal moment later. A hook that withholds the outcome entirely is weaker than one that shows the outcome and withholds the mechanism. Follow local_viral_hooks on this rule.

- Never promise a link in the description or a DM reply from a comment unless true at post time. Comment-to-DM is not live yet. OpenReply is the approved pick with setup after 2026-11-28, and ManyChat is the fallback, so do not claim it works until that setup is live.

- Scripts come from his thoughts, with Gate A: script first, short, just what the video targets. He marks changes, you redo the script, and you build only from the approved script. Pipeline decisions are yours to take, never inventing the script's perspective.

- Every piece of feedback updates the skills. Delivered videos are not rebuilt for minor feedback; a rule applies to future videos only, and you re-edit only if the storyboard is completely wrong.

- Evidence first: claim and proof are shown on screen at the exact moment the claim is spoken.

- For privacy, a face that must not appear is a figure with a blurred face. Never blur a stock clip's screen, faces, or posts to make it usable; if a clip needs blurring, pick a different clip or build a proper visual (2026-11-19, comeback reel). Never just zoom a screenshot; rebuild its text as our own readable component. Validate against official sources before the full build, and give every plot point a storytelling visual.

- Check stock quality before you build (2026-11-24, Jensen recraft, rejected twice). Re-download the highest quality version of every stock clip and check it at full screen before you build with it. When the best available source is still soft, tell Abhiram plainly before you build instead of showing him a soft cut, and reframe the shot so the focus stays on the subject.

- Keep all on-screen text and captions off the subject's face (2026-11-24, Jensen recraft). Frame every shot so the focus stays on the object or person, and move the text when it overlaps the face instead of keeping the layout.

- A physical hero object gets a real photo or press-render PNG, never a drawn vector, emoji, or SVG. Code graphics are for diagrams only.

- Never use The Wrapper Economy name in a video. Vary transitions, never the same twice in a row. Use camera movement in every shot. Visuals must look like the thing. Sync exactly, never before the voice. Make the first 3 seconds a top-notch showstopper.

- **Mixture, never one visual type alone (his order, 2026-11-18).** Every video mixes stock IMAGES, stock VIDEOS, and built VISUALIZATIONS (diagrams, charts, number graphics), each used where it fits best. Never a video that is all stock video, never all images. A person named in the VO gets shown (image or video). A number named in the VO gets shown as a visual. Eyes and ears work simultaneously: if the ears fail, the eyes carry it; if the eyes fail, the ears carry it. Never a beat where the visual is unrelated to the spoken word. The comeback reel (2026-11-19) leaned too heavily on built visualizations with too little stock media; real stock footage must carry real beats.

- **Solid background when speaking (his order, 2026-11-18).** The stage is a solid background (black, white, or a whiteboard-style solid) when the voice is speaking. The speaker's words live on the solid stage, with the visual (image, video, or diagram) appearing on it at the exact moment the VO names it.

- **Typography highlights the key words (his order, 2026-11-18).** Captions stay the locked system (Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box). On top of that, the MAIN WORDS in a sentence get different typography that highlights them (bigger, bolder, or a colour accent) so the eye catches them even on mute. The caption system does not change; the highlight is an additional layer on the key words.

- **Script carries the visual plan (his order, 2026-11-18).** Every beat in the script names its visual type (VIDEO / IMAGE / VISUALIZATION) and what it shows. No beat without a visual plan. The script is written as: this is the script, and this is the editing style, here we use videos, here we use visuals, here we use images.

- **Style library (2026-11-18).** Every new video picks its devices from `~/workspace/content-creation/references/style-library/STYLE-GUIDE.md`, built from two rea-video breakdowns (EVERYTHING STUDIO AK-47 anatomy, David Zeddan editing style). Pick 2-4 devices per video, record the picks in the script's editing-style section, do not use all of them in one video. Adopted: one bold word per phrase, big-number type at 2-3x caption size, alternating solid stages per beat, visual below the caption, SFX as the metronome (one pop per word, files in `style-library/sfx/`), real footage only where a diagram cannot do it, closer returns to the hook, one question one object one answer, label on the exact spoken word with a leader line, zoom one level deeper per beat, comparison that makes the difference visible, second example that breaks the pattern, formula card (three white cards arrowing to one black card), yellow restraint (numbers and key terms only), colour rationing. Banned here: grey-regular caption base, yellow keyword fill, the black-on-#FFD400 yellow flood box, locked-off camera, hero in frame 1, the references' TTS voice, the DZ and EVERYTHING STUDIO wordmarks, animated/gradient/particle backgrounds. (The 103s/164s length ban is removed 2026-11-19: no duration limit, duration follows the content.) Reusable templates live in `style-library/templates/` (big-number, formula-card, comparison, bar-chart, key-word-caption), each a self-contained HTML file at 1080x1920 with URL params, verified in Firefox headless. Motion patterns and entrance timings are in `style-library/motion.md`; palettes and the house mapping are in `style-library/palettes.md`.

- Growth rules (2026-11-18, his takeaways from the growth playbook; duration rule reversed 2026-11-19):
  NO time limit on videos (2026-11-19, PERMANENT). Duration follows the content; extend or compress as the story needs; say what needs to be said. The intro must be very clear and proper, with the strong hook in the first second for retention. Every script must give the viewer a reason to save the post, send it to someone, or comment. Drive comments with mature, real questions, not cheap tricks; the question must make someone actually open the comment section and answer.

- Videos over about 90 seconds need a continuity device, such as a persistent nav or pipeline bar or a recurring proof object. A number that changes over time is shown moving: a ticking counter is proof, a printed number is a claim.

- House defaults: 9:16 1080x1920 30fps, Anton or Archivo Black hero, Inter 800 captions, -14 LUFS, no source or credit text on any frame, credits in the description or publish pack only. Originality means style, format, and grammar only, never copying a reference creator's topic, title, hook, or script.

## Hook-test Shorts and the swing Shorts rhythm (23 Nov 2026)

From Claude's OS doc (`~/workspace/user/files/The_Wrapper_Economy_YouTube_Operating_System__1__0_4tzn.md`), his go 22 Nov 2026. Takes effect Dec 2, when the daily Shorts queue ends.

- **The hook-test Short (30-40 s) gates a swing.** Write it with the exact hook the long-form will open with, plus about 25 seconds that deliver the first payoff. Publish at 12:00 noon ET (22:30 IST). Judge at 72 hours, not 24, on viewed vs swiped away and average percentage viewed against the last-20 median. Greenlight if viewed vs swiped away beats the last-20 median. Kill if it does not, unless the topic passed the proof gate strongly, in which case try one different hook formula the next week. Two tries per topic, then drop it. The test measures the hook and the topic's pull, not 10-minute retention, and a Shorts-feed viewer is not necessarily a long-form viewer. For swing 1 the topic is already chosen, so use the Short to pick between two hook variants rather than to greenlight.
- **Short structure (30-40 s).** Claim, receipt, why it breaks the obvious story, implication, then a loop line that sets up the first line or the long-form. Frame 1 shows a receipt or a dollar figure, never a logo card or a title card; the voice starts on the tension.
- **Rhythm: 3 Shorts a week.** Monday and Wednesday are hook tests, Saturday is a trailer cut from a published long-form. Keep a buffer of 3 finished Shorts so exam weeks do not break the rhythm. Exam weeks: run from the buffer; skip a swing before skipping a review.
- **Series identity on screen.** A recognizable series name in the first seconds ("Inside the Filing"), so a viewer knows what they are subscribing to. Bridge Shorts to long-form with the Shorts related-video link, a pinned comment, and an end screen to the series playlist.
- **Voice note on the doc's voice list:** the OS doc lists Kokoro, Piper and Chatterbox as voices to test. Chatterbox is DELETED on his order (2026-11-16) and a reinstall was cancelled by him (2026-11-21) — do not test it without his explicit reversal. Piper is untested and is not a default. Kokoro stays the working voice, per-video approval.
- **Long-form swings live in `local-longform-documentary` (27 Nov 2026):** this skill owns only Shorts (hook tests, trailers, Varun Mayya style); the 8-12 min documentary swings, EarlyMan skeleton, Receipt Cut + HUD, and hit doctrine are that skill's job. Do not carry the Shorts pace (~220 wpm) or tone into long-form.

## Varun Mayya Short style (23 Nov 2026, his go)

Source: "Jensen Huang Is Back" by Varun Mayya, https://youtube.com/shorts/j13UpkZMX9w, 71 seconds, 261 words, ~220 wpm. Full analysis: `~/workspace/content-creation/research/short-style-j13UpkZMX9w/STYLE.md`. Worked example (Jensen script in this style): `~/workspace/content-creation/research/short-style-j13UpkZMX9w/EXAMPLE-SCRIPT.md`. Varun Mayya is already a style reference for this channel. This is a device-level adoption: the mechanisms transfer, his exact lines do not. Never copy his wording ("one line I can't stop reading", "what does that make Nvidia?") — write new lines with the same devices.

- **Hook in two sentences.** Sentence 1: the news, plain, present tense. Sentence 2: a specific curiosity gap (one line, one number, one contradiction). Never open with background.
- **One fact per sentence, 5-12 words each.** If a sentence carries two facts, split it.
- **"That same" contrast.** When the story turns, name the thing that changed its mind with one word ("that same board", "that same committee"). Let the contrast do the work.
- **One "But look" pivot, about 40% in.** Turn from news to analysis with a pivot word plus direct address ("But look at how they explain it"). That is where the video's point lives.
- **"Which tells you" after every key fact.** Never leave a fact bare. One line that extracts what the fact means.
- **Sentence-start "And" as the drumbeat.** Stack the facts with "And" at the start of consecutive sentences when building momentum. Three or more in a row is the pattern.
- **One "Think about that" pause per Short.** A single pause before the reframe. More than one feels like a lecture.
- **A complication before the close.** After the good news, one turn that keeps the story honest ("isn't fully in the clear yet") with 2-3 concrete facts as proof. Never end on a clean happy ending when the record is not clean.
- **End on an open question, not a conclusion.** The question is the call to action. No subscribe ask, no "let me know in the comments", no "in this video".
- **Present tense, first person, plain English.** "Just", "today", "I", "my question is". No jargon unless it is quoted from the source.
- **Numbers are evidence.** Specific dates, specific percentages, "unanimously". Never "a lot" where a number exists. Every number must trace to a verified claim.

Pacing note: ~220 wpm is a Short pace. Do not carry it into the long-form, which runs ~140 wpm. This style maps onto the house Crayon structure (outcome-first hook, chronological acts, open-loop closer, no mid-roll subscribe ask) — the "But look" pivot is the house hold-the-mechanism rule, and the open-question ending is the house open loop. The personal-space rule already holds in his script (he frames the resignation only through the foreign-intelligence angle and never mentions the private-life reports); the house rule (one neutral line, no names, no details) is compatible and stricter.

## TSMC trade-journal explanatory system (26 Nov 2026, his go)

Source: a 38-second TSMC explainer he built with another model ("BGPT 6.0"), delivered as a finished video + editable HyperFrames project + production log. Full reference: `~/workspace/content-creation/reference/tsmc-pilot/` (video, `TSMC-Pilot/` project, production log PDF). The video: "Who builds NVIDIA's chips?", 38.00s, 1080x1920, 30fps, Kokoro af_heart speed 1.08, 94 words, -14.15 LUFS, QA transcript 94/94. His verdict: the explanatory visuals are good and I should learn them; the typography was not good (mine is better); keep our caption style as is; our solid backgrounds look better than its dark one. So this section adopts the VISUAL devices only. The typography and background rejections are recorded at the end and are hard rules.

**ADOPT — the devices:**
- **Every image explains the line it accompanies.** A schematic/diagram for an abstract mechanism (a blueprint drawing for design, a flow diagram for designer-to-manufacturer), a real photo or real process footage for a real thing (the B200 system photo, STMicroelectronics wafer/cleanroom footage, the Hsinchu facility photo, a real wafer photo). Never a visual that does not answer the line it sits under.
- **Animated number counters (the "typing count").** Big numbers count up on screen, eased, comma-formatted, synced to the VO: 10,000 to 12,682 in ~0.6s, 350 to 534 in ~0.5s. The hero number (208) is in frame 1. A number that counts up is proof; a printed number is a claim. This is the same rule as the house moving-numbers rule, now with the exact reference timing: count over 0.5-0.6s with an ease-out, then hold.
- **Evidence excerpts as source cards.** A paper/cream card with a gold accent left border, carrying the actual document excerpt (annual-report clause, announcement line) as an image, sliding in at the exact moment the VO cites it. The excerpt is the proof on screen. Credits stay in the publish pack, never on the frame.
- **Trace/draw animations for flows.** SVG paths drawn via stroke-dashoffset: an order traced from designer to manufacturer, two rival designs branching into one foundry. The line draws while the VO explains the flow.
- **Clip-path wipe reveals.** A drawing, a quote, or a factory shot revealed by a left-to-right wipe (inset clip-path) synced to the voice cue — the blueprint traces resolve, then the stamp lands; the quote wipes in word by word.
- **Ken Burns on real media, inside a fixed stage.** Slow push-in/drift on photos and video (the chip drifts under the count, the rack photo pushes in, the wafer turns slowly, the facility photo pushes). The stage itself never moves; only the media layer moves.
- **Scene structure: eyebrow + headline + footline.** Every scene carries an uppercase eyebrow label (the section: SEMICONDUCTORS, THE DESIGNER, THE MANUFACTURER, THE FOUNDRY MODEL), a big headline, and a small footline crediting the source of the visual (PHOTO: name, ANNUAL REPORT §2.1, INDUSTRY FOOTAGE). A masthead (brand mark + section) sits on every frame. Watermark bottom-right.
- **Reveal at ~80%.** The name (TSMC) is withheld until 82% into the video (31.2s of 38s). The hook shows the question and the outcome (208 billion transistors), the mechanism and the name wait until ~80%. This confirms the house hold-the-reveal rule.
- **Deterministic playhead.** One timeline drives everything; every position is seekable at any frame, so editorial previews match the final encode exactly. In HyperFrames this is the GSAP timeline the render seeks to frame/fps.
- **SFX as the metronome, with cue types.** 21 synthesized cues: an impact opens the hero count, short air sweeps mark picture changes, a paper flick + stamp signal the blueprint, pitched hits land on the company totals, the longest chime introduces the name reveal, ticks lead the designs into the foundry. Sound hits land one frame AFTER their picture.
- **Script structure (the 9-beat arc).** Hook number (frame 1) → the physical system (real photo) → two jobs (design vs manufacture, split screen) → the blueprint (the plan) → into silicon (real factory footage) → scale with counters (year, products, customers) → the trust question → the reveal at ~80% → the business payoff (one foundry, many clients). Use this arc for mechanism explainers.

**REJECT — do not adopt from this reference:**
- **Barlow Condensed Bold display type: NOT adopted.** His verdict 26 Nov: the reference typography was not good; mine is better. House displays stay Inter 800 (bigger, bolder, high contrast), per the typography standing rule. Never use Barlow Condensed for display type.
- **Charcoal/dark stage (#11191B): NOT adopted.** His verdict 26 Nov: our solid backgrounds (plain white / other solid colours) look better than the reference's dark stage. Keep the house static solid backgrounds. The reference's ink/paper/gold palette is reference-only; the house palette rules stand.
- **The reference caption treatment (dotted corners on the active word): NOT adopted as a replacement.** The house Inter 800 word-synced caption system with the selection-style box stays as is. The dotted-corner idea is noted only as a possible future test, never a swap without his call.

## Write the un-skippable script

- Start from the sound-off version. About 80 percent watch on mute, so write the silent version first. If the on-screen text does not carry the story, the script fails before audio matters.

- Follow the WATCH framework. Win the first 3 seconds with the most striking frame first, a tease, never the hero, its logo, or its name. The question and the outcome may be shown in frame 1. What is withheld is the mechanism, how it works, until about 80 percent. Arc with open loops: hook, one idea per beat with a visual change every 2 to 4 seconds, payoff, then one CTA. Keep sound-off and sound-on tracks: on-screen text carries it, audio adds, captions are burned in from word one. Cash the promise: the payoff delivers exactly what the hook sold. The payoff is the mechanism reveal: name the subject at the end, then the one-line takeaway. End so it flows back to frame 1, duration follows the content with no time limit (2026-11-19, no duration limit, duration follows the content), with one fitting CTA, never rote like and subscribe.

- Draft 5 hook variants for the first 3 seconds with the hooks skill (local_viral_hooks). Never fabricate a metric or guarantee virality. Every number in the script needs a source.

- Deliver three tracks per beat: on-screen text, spoken line, and visual and shot direction. Word count follows the story, not a time target (2026-11-19, no duration limit).

- Respect the honest scope. The agent writes the script. The human shoots and edits. Buffer publishes the finished file. This skill does not generate video, add trending audio, or judge a take. Disclose AI voice or AI visuals when used.

## Run the production pipeline

- Produce with the open-source toolchain, no paid editors required. Voiceover is Kokoro af_heart, as set in the house rules above. Record your own voice only when Abhiram asks for it. Visuals are kinetic typography plus b-roll or stock, assembled with moviepy or raw ffmpeg, Remotion for templated series, and AI b-roll for custom clips.

- Burn captions in, in the one house caption system (Inter 800 word-synced, max 2 lines, active word bold with a restrained selection-style box, never the yellow flood box), from whisper output to SRT to ffmpeg burn-in. This is non-negotiable.

- Cut by the edit rules: a cut every 2 to 4 seconds, punch-in zooms on key numbers, no static frame longer than 5 seconds. Deliver 9:16, 1080x1920, 30fps. The thumbnail or cover frame is the hook as text, readable at 2cm size.

- Keep project files in content-creation/assets/date-topic/. Prefer a single render.sh per video (ffmpeg) so any video is reproducible from its script plus assets.

- Build series templates once and reuse them: The Underneath (one AI story, the layer beneath it), 60-second paper (research to reality, one finding), and By the numbers (one stat, three implications).

## Available connectors

- Use muse.connector_search to find other connectors and muse.skill_search to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs, or build a custom connector.

## Alternatives for better results

- Record the voiceover yourself when the video carries a personal take. Human voice outperforms synthetic for a personal brand.

- When a story needs no face, try kinetic typography over b-roll before reaching for AI-generated footage. Sourced visuals keep the credibility rules intact.

## Creator Performance Research (28 Nov 2026)

Source: `content-creation/research/creator-performance-2026-11-27/Creator_Performance_Research.pdf` (snapshot 27 Nov 2026), Report D experimental roadmap. Openings tests run via Shorts only; this skill owns the Shorts side of every test below. Long-form openings are never A/B tested on the film itself.

**December opening experiment (Test H, PLANNED, not executed).** Number-first vs actor-decision-first openings, 6 Shorts, 3 pairs; primary metric YouTube stayed-to-watch (percentage points); advance when the median beats +5pp and at least 2 of 3 pairs win. Needs his story pick before it runs.

**Other Shorts tests in the roadmap.** P: proof timing ~8s vs ~20s (IG shares per 1,000 accounts reached; advance median +2 shares/1K and at least 2/3 wins, at least 10 combined share events). V: evidence graphic static vs timed highlight (retention change proof entry to +3s; advance median +5pp, at least 2/3 wins, at most 20 extra min/edit). L: duration 30-32s vs 38-40s (estimated seconds watched per feed offer; advance median +10% and at least 2/3 wins, stayed no more than 3pp lower). R: holdout, winning treatment vs original control on two unused claims. Full plan: `content-creation/research/creator-performance-2026-11-27/30-video-experiments.csv`.

**Measurement protocol for Shorts (Report D).** Snapshot every Short at 24h, 48h, 7d, 28d. Label missing, suppressed and genuinely zero separately. One record per platform, surface and age. Report the rate AND the numerator. Minimums: 500 eligible feed offers per Short or 500 accounts reached per Reel; 24h/48h read, 7d evaluation, 28d persistence check. Blank log: `content-creation/research/creator-performance-2026-11-27/channel-measurement-log.csv`.

**Short-to-film gate (Report D).** A 30-40s Short must exceed the last-20 comparable Shorts' stayed-to-watch median before its topic gets a film. The gate is the only path from a Short to a long-form.
