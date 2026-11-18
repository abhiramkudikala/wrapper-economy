---
name: raw-to-script
description: Turns the user's raw, messy thoughts (often dictated speech) into a high-retention spoken script for a 45-60s faceless tech/explainer video, with scored hook options, beat structure, on-screen text and B-roll notes. Use whenever the user shares raw thoughts, a news angle, a topic, or a draft script to improve, asks for a better hook, or wants a script "worth millions of views". Also use to critique an existing script's flaws.
---

# Raw thoughts to script

## 1. Intake
- Read `00-raw/thoughts.md`. Extract: the story spine (one sentence), the claims, the emotion the user wants (awe, outrage, curiosity), and the audience (default: devs, builders, founders, tech-curious).
- Fix dictation errors from context; flag uncertain entities.
- State the spine back as: "Everyone X. Meanwhile Y did Z. Because W." If it can't be said that way, the story isn't ready; sharpen it first.

## 1b. House rules that shape the script (permanent, Abhiram's orders)
- **Scripts come from HIS thoughts + Gate A** (upload-61/63, 2026-11-09): the script is written from his thought/perspective, never invented by the pipeline. "Take decisions on your own" covers pipeline decisions, NEVER inventing the script's perspective. Draft the script SHORT, just what the video is going to target, for Gate A; he marks changes, redo from his feedback, build only from the approved script.
- **Evidence-first** (upload-48): every claim gets its proof shown on screen at the exact moment it is spoken, write each proof beat around a named evidence visual, not a bare assertion.
- **Build it before the video talks about it** (upload-57/58): if the video talks about a thing he built, the real thing must work and its how-to doc must exist first, flag it if it doesn't; don't script around a vapourware demo.
- **Validate before the full build** (upload-49): bold claims are checked against official sources before scripting them as fact; carry the verifier's qualifiers into the VO.
- **Hold the reveal** (upload-69): see §3, hero never named/shown in the hook.
- **Promise rule** (upload-70): see §4, no "link in the description" / "comment X and I'll DM you" unless true at post time.
- **DeepSeek v1** (2026-11-08): NEVER "The Wrapper Economy" name in the video (VO or on-screen); first 3 seconds a top-notch showstopper; visuals must LOOK like the thing; every plot point gets a storytelling visual.
- **Continuity + moving numbers** (v35–v39, 2026-11-10): videos >~90s need a continuity device (persistent nav/pipeline bar or recurring proof object); a number that changes over time is written as a TICKING counter, never a printed number.
- **Talking-head** (v39 Nickson): if he films himself, script for the split screen, evidence top ~55% / host bottom ~45%, closer face-to-face with B-roll killed.
- **Physical hero = real photo/press-render PNG** (upload-37): if a physical object is the hero of a beat, the script's visual note names the real image, never a drawn vector/emoji/SVG.
- **Feedback → skills + no-rebuild** (upload-72/73): feedback becomes a rule for future videos; delivered videos are NOT rebuilt for minor feedback.
- **House defaults:** 9:16 1080×1920 30fps; Inter 800 captions; −14 LUFS; no source/credit text on any frame; originality, style/format/grammar only, never copy a reference creator's topic/title/hook/script. Backgrounds are static solid only (upload-77), a beat's visual lives on the photo/diagram layer, never on a moving backdrop. Watermark is a build-stage rule (video-pipeline: "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, on all NEW builds, 2026-11-10 03:40), the script keeps the bottom-right clear of any beat-critical visual.

## 2. Structure (45-60s, ~2.5 spoken words/sec, 110-140 words)
| Time | Job |
|------|-----|
| 0-3s HOOK | Stakes + one striking visual, but NEVER name or show the hero/subject in the hook; the viewer stays blind about what it is until the reveal beat. 12 words max. |
| 3-15s PROBLEM | Why this matters / what everyone is stuck with |
| 15-30s TURN | The move, surprise or contradiction |
| 30-45s PROOF | Scale and evidence (shown, not just said) |
| 45-55s IMPLICATION | What changes because of it |
| 55-60s CLOSER | One quotable line that closes the hook's loop |

Put a new fact or visual shift near the midpoint (a pattern interrupt), not a filler phrase.

### New-model videos, the four-part checklist (PERMANENT RULE, Abhiram's direction 2026-11-10 04:42 IST)
Every video about a newly launched model must cover all four, in the script, not just in the claims file: (1) **what people will use the model for** (the use cases, in plain words); (2) **the benchmarks** (with the honest losses, never score alone, show cost alongside score); (3) **the pricing** (per-token rates AND cost per task where it matters); (4) **how and where you can access it** (who can use it, where, API, platform, waitlist, restrictions). If any of the four is missing from the script, the script is not done. B-roll for these videos must be proper launch images, from the announcement blog, X, and other launch sources, shown as B-roll at the exact moment the VO talks about them (see video-design-system B-roll rule).

## 3. Hook (write 5, score, pick 1; keep 2 as alternates)
Types: **Contrast** ("Everyone waits. He won't."), **Scale** ("Ten times the size of..."), **Contradiction** (a belief flipped), **Stakes question** (only if the answer is a payoff, not "did you know?"), **Countdown/clock**, **Ticking number** (v42, Prince Gupta, 2026-11-11: open on a dark stage with a 3D thesis object and a giant number counting up to its target while the VO states the impossible claim; the number moving IS the hook).
Rules: no throat-clearing ("In this video", "Today we'll"), no name-dropping a company the viewer has to decode, first frame already moving, never promise what the video doesn't deliver, never name or show the hero in the hook, the reveal comes on its own beat later (permanent rule, his Astryx feedback, voice note upload-69).
Score each 0-2: curiosity gap, specificity, stakes, clarity to a stranger with no context, visual-ability. Pick the highest; below 7/10 means rewrite.

## 4. Writing rules
- Spoken English: sentences up to ~12 words, short-short-long rhythm. Read it aloud; if you run out of breath, cut.
- One idea per beat. At most 2 numbers per beat, and every number gets a comparison ("ten times Giga Texas" beats "100 million sq ft").
- Explain jargon in one clause or drop it ("wafers", "terawatt" must be translated or cut).
- Active verbs. Banned: "So" chains, "game-changer", "revolutionary", "insane" as filler, "let's dive in", "but wait".
- On-screen text adds a new beat of information; it never repeats the VO word for word.
- Awe comes from specifics: scale, speed, money, stakes, contrast with everyone else. Show the bold move, not adjectives about the person.
- **Show a moving number, don't print it (v37).** If a number changes over time (stars, price, votes), the script's beat is written around it *ticking* on screen, the counter is the proof.
- **Speak the script before writing it (v39).** If a script reads stiff, talk it out loud first (Nickson voiced his script to Claude on the drive, then filmed), the spoken draft is the script. Conversational beats ("this gets insane", "our boy Jensen") survive; written-formal ones don't.
- **A theory beat gets a metaphor image, and a fairness beat gets visual proof (v39).** Speculation is carried by a metaphor photo (the 4D-chess photo), not an evidence screenshot; a denial/fairness beat is shown with the denial article on screen, not just said.
- Attribute bold claims ("Musk calls it..."). Carry qualifiers from the verifier ("up to", "proposed", "reportedly") into VO or on-screen tags.
- The closer is one short, repeatable line and echoes the hook visually/verbally.
- **Write so the storyboard stays very clear:** every beat names its ONE visual (one object, one diagram, one number) and the beat's single idea, if a beat needs two visuals to make sense, split the beat. (Permanent rule, his feedback, voice note upload-77, 2026-11-10.)
- **Script carries the visual plan (his order, 2026-11-18).** Every beat names its visual type (VIDEO / IMAGE / VISUALIZATION) and what it shows, written as: this is the script, and this is the editing style, here we use videos, here we use visuals, here we use images. No beat without a visual plan.
- **Mixture, never one visual type alone (his order, 2026-11-18).** A video mixes stock images, stock videos, and built visualizations, each where it fits best. A person named in the VO gets shown (image or video). A number named in the VO gets shown as a visual. Eyes and ears work simultaneously.
- **Forced two-option trap (v12, 2026-11-11 refresh).** Prove both obvious options bad before revealing the third; the twist is shown before it is named.
- **A day in the life before the mechanism (v25, 2026-11-11 refresh).** A concrete story with a specific number and a deadline comes before the abstract term.
- **Validation before mechanism (she-3, 2026-11-11 refresh).** Defend the viewer before teaching her; only where the audience has actually been dismissed.
- **Time reversal (she-2, 2026-11-11 refresh).** Kill a folk theory by moving earlier than it (the effect predates the blamed cause).
- **Indictment close (she-3, 2026-11-11 refresh).** Two system-blaming evidence beats, then a one-sentence two-half verdict.
- **Verbal hold (she-1, 2026-11-11 refresh).** A spoken promise of one more twist, placed after the main answer.
- **End where you started (v12, 2026-11-11 refresh).** The closer returns to the opening place and objects.
- **The catch sandwich (v42, 2026-11-11 refresh).** Claim, mechanism, reassurance, THEN the catch, then an honesty footnote, then a reframe that turns the weakness into the thesis. Or the catch before the comparison (v25). Either way, the downside is stated, never hidden.
- **Verdict first, evidence second (v21, 2026-11-11 refresh).** Open with the charge, then earn it; the ending can turn on the viewer.
- **Don't end on a stat (v17, 2026-11-11 refresh).** After the evidence peak, re-open with a complication, then land the callback payoff.
- Never promise what posting can't deliver: no "link in the description" unless that link actually goes in the description at post time; no "comment X and I'll DM you the link" until comment-to-DM automation is actually live (ManyChat + Business/Creator, not live yet). (Permanent rule, his voice note upload-70, 2026-11-09.)

## 5. Output format (`01-script/script.md`)
```
### HOOK (0-3s)
- VO: "..."
- On-screen: "..."
- B-roll: ...
- Evidence: claim ids

### BEAT 1 - NAME (3-15s)
...
### CLOSER (55-60s)
...
## Production notes
- VO word count, est. duration
- Claim ids still unverified
```
Also write `hooks.md`: the 5 hooks, scores, pick, why.

## 6. Critique mode
When asked to improve an existing script, first list its flaws (factual risk, vague hook, number overload, monotone cadence, jargon, repeated on-screen text, weak closer), then rewrite. Keep flaws to the 5-7 that matter.

## 7. Self-check before handing off
Read the hook to a stranger in your head: do they know the stakes in 3 seconds? Is any sentence unsourced? Any 4-second stretch with no new idea? Does the last line stand alone? Is the hero still hidden in the hook, nothing named or shown that gives away the answer?
