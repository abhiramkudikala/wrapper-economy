# Harness video — VERIFICATION CORRECTIONS (checked 2026-11-09, before build)

## C2 — Anthropic game experiment: CONFIRMED in substance (no softening needed)
- Primary source: Anthropic's own post **"Harness design for long-running application development"** (published 2026-03-24, anthropic.com/research/harness-design-long-running-apps).
- What Anthropic's post itself confirms: same model **Opus 4.5**, same one-sentence prompt — *"Create a 2D retro game maker with features including a level editor, sprite editor, entity behaviors, and a playable test mode"* — run solo vs with the full harness (planner + generator + evaluator). Solo run: the game was broken — "My entities appeared on screen but nothing responded to input." Harness run: "I was actually able to move my entity and play the game… the core thing worked, which the solo run did not manage." Anthropic: "The harness was over 20x more expensive."
- Exact figures **$9 / 20 min vs $200 / 6 hrs** are the course README's reading of the post's cost/time table (the table itself renders as an image in the text fetch, not as text). They are consistent with Anthropic's own "over 20x more expensive" (200/9 ≈ 22x). Keep the VO numbers as approved; provenance note lives here and in the publish pack, NOT on screen.
- The earlier "Effective harnesses for long-running agents" post (Nov 2025) is a DIFFERENT experiment (claude.ai clone, initializer + coding agent, 200+ features) — do not cite it for the game numbers.

## C4 — LangChain: CONFIRMED against LangChain's own blog
- Primary source: LangChain blog **"Improving Deep Agents with harness engineering"** (published 2026-02-17, updated 2026-10-13, blog.langchain.com/improving-deep-agents-with-harness-engineering).
- Verbatim: "Our coding agent went from Top 30 to Top 5 on Terminal Bench 2.0. We only changed the harness." Numbers: deepagents-cli **52.8 → 66.5** (+13.7 pts), model fixed at **gpt-5.2-codex**, Terminal-Bench 2.0 (89 tasks). Keep VO as approved. (Script says "52 to 66 percent" — matches.)

## C6 — DeepSeek Harness: REPO NAME CORRECTED
- The repo is **`deepseek-ai/deepseek-harness`**, NOT `deepseek-ai/dsh` (the old `/dsh` path 404s; `dsh` is the command / npm package `@deepseek-ai/dsh`).
- Verified live via GitHub API 2026-11-09: **277,224 stars**, 33,974 forks, created **2026-08-13**, MIT, description "DeepSeek Harness: Everything is a Plugin."
- The script puts NO star count for DeepSeek on screen, so no VO change. Do NOT quote the old "~100k in 2 days / ~200k+ in two weeks" figures on screen — they were secondary; the verified-today number is 277k if a count is ever needed (publish pack may cite it as "277k stars, checked 2026-11-09").

## C7 — T3 Code: VERIFIED against the repo
- GitHub API 2026-11-09: **pingdotgg/t3code, 53,444 stars**, MIT, created 2026-02-08, latest release **v0.1.7 (2026-11-04)**.
- Frame as the **control surface / remote control** that drives installed agents from your phone — NEVER as a harness. No star count on screen.

## C8 — Learn Harness Engineering: RE-VERIFIED today
- GitHub API 2026-11-09: **walkinglabs/learn-harness-engineering, 23,970 stars**, MIT, created 2026-03-29. 14 lectures / 8 projects / 15 languages per the README (read directly). Free. Link for the description: https://github.com/walkinglabs/learn-harness-engineering

## Standing do-not-claims (unchanged)
- NEVER "95% vs 42%" as the harness number (CORE-Bench honest gap 42% → 78%; 95% includes grading fixes). Not used in this script.
- NEVER list Gemini CLI as live (shut down June 18, 2026). Not listed.
- No star count goes on screen unless verified today (see above — only the repo card in Beat 6, which carries lecture/project counts, not stars).
