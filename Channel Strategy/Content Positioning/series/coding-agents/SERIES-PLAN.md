# Coding Agents Series: Plan (from Abhiram's 2026-11-12 voice note)

Framed from his own words, 2026-11-12 19:19 UTC: cover the best coding agents
(OpenCode, T3 Code, Cursor, Windsurf, Devin and the rest), the harnesses,
what features each one has, and the personal AI systems (MuseBot, OpenBot,
Hermes, OpenClaw). Not just naming the tools, but what they are, how they
work, the architecture and tech stack behind a 24-hour agent that works for
you anytime. The gap he named is the point of the series: everyone lists the
tools, nobody shows how to actually use them.

## His framework (permanent, 2026-11-12)

Every best-of topic covers four cuts, not one list: best quality, best cheap,
best closed source, best open source. Applies to coding agents, video models,
image models, voice models, all of them.

## Format rule (his call, 2026-11-12)

Reels for the explainers (MuseBot how it works is a visual story).
Carousels for the comparisons (best 5 open vs best 5 closed is a list people
save). Puzzles and crosswords as a separate weekly engagement post, where the
answers are the tools and concepts the series taught.

## Episodes, in order

### 1. MuseBot, explained (REEL, first)
What it is, background, how it works. Important distinction: in his operation
"MuseBot" is his name for Muse, the agent that runs the whole content
operation as the single management layer (research, scripting, verification,
storyboarding, building, QA, scheduling, publishing). It is NOT a public
product to download. The reel explains the setup: one agent, working 24 hours,
with skills, memory, and a pipeline, and what it actually does at each step.
Gate A first: short script from his thought, he marks changes, then build.
Verify before scripting: nothing to verify against an outside source, this is
his own operation. He confirms the description is right.

### 2. Best 5 open-source coding agents (CAROUSEL)
Candidates, verified against the comparisons checked 2026-11-13:
OpenCode (MIT, any model, free plus your model), Codex CLI (Apache-2.0, OpenAI
models only), Cline (Apache-2.0, VS Code extension), Aider (Apache-2.0, git
commits), Goose or Pi (free, open source). Pick 5 at Gate A, do not lock the
fifth here.
Sources to check per agent before scripting: each project's own repo/docs and
pricing page. Comparison base: context.dev (checked Oct 18, 2026) and
dbggr.dev (Oct 23, 2026).

### 3. Best 5 closed-source coding agents (CAROUSEL)
Candidates: Claude Code (Anthropic, Claude only, from $20/mo Pro, closed
source), Cursor (editor, cloud agents), Codex cloud (OpenAI), Antigravity
(Google), Devin (autonomous, now Devin Desktop). Pick 5 at Gate A.
Note: Windsurf as a standalone product is now Devin Desktop (per getorchestra,
2026). Do not list Windsurf and Devin as two separate live products until
verified against the vendor. Same for Cursor pricing, which changed in Oct
2026 (now via the X Subscription). Verify every price against the vendor page
on the day of scripting, prices change fast in this category.

### 4. The harness video (ALREADY DONE, slot it in, do not rebuild)
"The Model Isn't the Agent. The Harness Is." Finished 2026-11-09, 65.5s,
QA 35/35, Gate A approved. NOT published, NOT queued. It is episode 4 in this
series, the proof that the layer around the model is what matters. File:
~/workspace/content-creation/videos/coding-agent-harnesses/

### 5. Personal AI systems: OpenClaw and friends (REEL)
What a personal bot is: a 24-hour agent that lives in your chat apps and does
things, not just answers. OpenClaw, verified 2026-11-13: open source (MIT),
self-hosted, built by Peter Steinberger, launched Nov 2025 as Clawdbot, renamed
Moltbot then OpenClaw. A Gateway process routes messages from WhatsApp,
Telegram, Discord, Slack and more to a model you configure, runs tools, keeps
memory in Markdown files, works on a schedule. It is not a model, it connects
to one. Sources: datacamp.com/blog/what-is-openclaw, operator.io/blog/what-is-openclaw.
Open questions for him before scripting: Hermes Agent (listed as a free
open-source agent in the paradev comparison, details unverified) and "OpenBot"
(his word in the voice note, no public product identified yet, do not guess
which one he meant). Ask him in one line which OpenBot he means.

### 6. How to actually use them (REEL or CAROUSEL, his pick)
The payoff episode. One real task, done end to end in one agent, showing the
setup, the prompt, the harness doing the work, and what it costs. This is the
episode that closes the gap he named. Topic and task picked at Gate A.
Per his permanent rule: build the real thing first and document the how-to,
then put it in the video.

### 7. Puzzles, weekly (ENGAGEMENT POST)
A crossword (or reel quiz, his pick) where the answers are the tools and
concepts the series taught. One per week, after the episodes it draws from.
Format pick still open: crossword image vs reel quiz.

## What is NOT in this plan

No post copy is drafted here, and nothing is queued. Each episode goes through
Gate A (short script first, he marks it) before any build, per his permanent
rule. No em dashes in any audience-facing text. Real media first, credited.
Every claim verified against the official source before the build.

## Decisions still his

1. Episode 1 first, yes or a different order?
2. Which OpenBot did he mean in the voice note?
3. Crossword image or reel quiz for the weekly puzzle?
4. Best-5 lists: confirm the 5 open and 5 closed picks at Gate A for
   episodes 2 and 3, prices verified on the day.
