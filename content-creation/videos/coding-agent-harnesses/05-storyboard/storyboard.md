# Harness video — Storyboard (Gate B WAIVED by build order; internal)

- **VO:** 184 words, **65.50s** (Kokoro af_heart placeholder; words.json timings are whisper-small, beam 5; transcript ratio to check in QA).
- **Structure:** hook (failed model) → definition (brain vs harness) → PROOF 1 (Anthropic game experiment) → PROOF 2 (LangChain) → lineup (5 harnesses + T3 control surface) → payoff (free course).
- **Evidence-first rule:** every proof number lands on a visible evidence object at the same moment it is spoken. No claim floats without its proof.
- **Sync rule:** every display lands EXACTLY when the voice says the thing it shows (word-timed from words.json, never before). One display per spoken phrase.
- **Shots:** 6. Transitions never repeat consecutively. Camera movement in every shot (slow push-in, strictly monotonic). Pattern interrupt: S04 flips the stage black at ~50%.
- **Components:** ShaderBackground (aurora, persistent) · PixelfxEffect (bursts at S04 number landing + S06 repo card only) · KineticText · BigNumber · RectStamp · MonoTag · WordChip · Pop · PhotoCard (real retro arcade photo, S01) · real org-avatar logos (S05 lineup, S06 repo card) · real phone photo (S05 T3 row).
- **No source/credit text on any frame.** No "The Wrapper Economy". No star counts on screen. T3 Code framed as control surface, never a harness.

## Shot list

### S01 — HOOK (0.00–8.86s) · Beat 1
- **Voice:** "The best AI model in the world just failed a simple job. Same model, same task — with a different harness, it built a game you can actually play." (failed @ 1.88; harness @ 5.94; built @ 6.74; game @ 7.10)
- **Visual:** Cold open — hero Anton text word-pops with the VO; real retro arcade photo (a01) centre-frame below, slow push-in. At 5.94 a yellow chip "DIFFERENT HARNESS" pops over the photo; at 7.10 a green "PLAYABLE" stamp slams on it.
- **On screen:** hero text + photo + chip + stamp.
- **Transition in:** cold open (frame 1 IS the hook). **Out:** slide → S02.

### S02 — DEFINITION (8.86–19.84s) · Beat 2
- **Voice:** "The model is the brain. The harness is everything around it. The loop that keeps it working. The tools it can touch. The memory of what it did. The tests that decide when it's done." (brain @ 9.70; harness @ 10.72; loop @ 12.66; tools @ 14.46; memory @ 16.14; tests @ 17.78)
- **Visual:** Centre diagram: MODEL node (the brain) with a ring; four chips pop word-timed — LOOP, TOOLS, MEMORY, TESTS — each with its one-line job. Slow push-in.
- **On screen:** MODEL node + 4 chips.
- **Transition:** whip → S03.

### S03 — PROOF 1: THE GAME EXPERIMENT (19.84–32.82s) · Beat 3
- **Voice:** "Anthropic proved it. Same model, same prompt: build a 2D game. No harness — nine dollars, twenty minutes, broken. Full harness — two hundred dollars, six hours, a game that works. The model never changed." ($9 @ 25.12; 20 MIN @ 25.80; BROKEN @ 26.26; $200 @ 28.24; 6 HRS @ 29.18; WORKS @ 30.26; never changed @ 31.16)
- **Visual:** Split comparison cards. Left (red): NO HARNESS / $9 / 20 MIN / BROKEN stamp. Right (green): FULL HARNESS / $200 / 6 HRS / WORKS stamp. Bottom banner: "THE MODEL NEVER CHANGED" slams at 31.16.
- **On screen:** SAME MODEL · SAME PROMPT tag + both cards + banner.
- **PROOF:** $9/20min/broken vs $200/6hrs/works (Anthropic's own post, 2026-03-24; "over 20x more expensive" — 200/9 ≈ 22x).
- **Transition:** black-cut → S04 (pattern interrupt).

### S04 — PROOF 2: LANGCHAIN (32.82–40.56s) · Beat 4 · BLACK STAGE
- **Voice:** "LangChain did the same. Same model, only the harness changed — 52 to 66 percent. Top 30 to top 5." (52 @ 36.52; 66% @ 37.40; Top 30 @ 38.46; Top 5 @ 39.58)
- **Visual:** Stage flips black. Big count-up 52.8% → 66.5% lands on "66%" with a pixelfx burst; "TOP 30 → TOP 5" slams below. Mono tag: TERMINAL-BENCH 2.0.
- **On screen:** count-up + TOP 30 → TOP 5 + benchmark tag.
- **PROOF:** deepagents-cli 52.8 → 66.5, Top 30 → Top 5, model fixed gpt-5.2-codex (LangChain's own blog, 2026-02-17).
- **Transition:** slide → S05.

### S05 — THE LINEUP (40.56–54.06s) · Beat 5
- **Voice:** "So the fight isn't which model. It's which harness. Claude Code goes deepest. Codex is the safest. OpenCode is free, any model. DeepSeek made everything a plugin. T3 Code drives them all from your phone." (Claude Code @ 43.62; Codex @ 45.38; OpenCode @ 47.16; DeepSeek @ 49.44; T3 Code @ 51.40; phone @ 53.32)
- **Visual:** Five rows, each with its real logo, name, and one-line verdict, popping word-timed. T3 row carries the real phone photo and the tag "CONTROL SURFACE — NOT A HARNESS" so the framing is unmistakable.
- **On screen:** 5 lineup rows.
- **Transition:** punch → S06.

### S06 — PAYOFF (54.06–65.50s) · Beat 6
- **Voice:** "This is harness engineering — the skill everyone's chasing now. And there's a free course that teaches it: Learn Harness Engineering. Fourteen lectures, eight projects. The link's in the description." (free @ 58.08; Learn Harness Engineering @ 59.78; 14 lectures @ 61.54; eight projects @ 62.58; description @ 64.50)
- **Visual:** Repo card: real walkinglabs avatar, "LEARN HARNESS ENGINEERING", FREE stamp at 58.08, "14 LECTURES" and "8 PROJECTS" count-ups, pixelfx burst on the card. End line "LINK'S IN THE DESCRIPTION" at 64.50.
- **On screen:** repo card + end line.
- **PROOF:** walkinglabs/learn-harness-engineering, 14 lectures / 8 projects, free, MIT (verified 2026-11-09).
