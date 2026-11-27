# Harness video — CLAIMS (verify before build)
Project: coding-agent-harnesses. Status 2026-11-09: claims gathered, repo + CORE-Bench verified against primary sources; Anthropic game experiment + LangChain still to confirm against their own posts at build time.

## C1 — Agent = Model + Harness
Formula from LangChain (Vivek Trivedy, "The Anatomy of an Agent Harness", Mar 2026) and Faros ("Harness Engineering", 2026). Concept, widely attested. Status: VERIFIED (concept).

## C2 — Anthropic game experiment (Beat 3 proof)
Same model (Opus 4.5), same prompt ("build a 2D retro game editor"). No harness: $9, 20 min, app opened but entities didn't respond to input (broken). Full harness (planner + generator + evaluator): $200, 6 hours, core gameplay worked. "The model didn't change. The harness did."
Source: walkinglabs/learn-harness-engineering README (read directly 2026-11-09), which attributes the experiment to Anthropic. Status: SECONDARY — confirm against Anthropic's own engineering post before build.

## C3 — CORE-Bench harness gap (NOT in script; backup proof)
Opus 4.5 on CORE-Bench Hard: CORE-Agent scaffold 42.22% vs Claude Code scaffold 77.78% (95.5% with manual validation — grading fixes, NOT the harness). Honest harness number: 42% → 78%.
Source: PRIMARY — Princeton HAL leaderboard (hal.cs.princeton.edu/corebench_hard), read 2026-11-09. Status: VERIFIED. Correction recorded: the talk's "95% vs 42%" conflates grading fixes with the harness — never use 95% as the harness number.

## C4 — LangChain Terminal-Bench 2.0 (Beat 4 proof)
deepagents-cli 52.8% → 66.5% (+13.7 pts) on Terminal-Bench 2.0 (89 tasks), model fixed at GPT-5.2-Codex, Feb 2026 write-up; Top 30 → Top 5.
Sources: sobalabs.ai, zenml.io, explainx.ai, scalevp.com — all agree. Status: SECONDARY, consistent — confirm against LangChain's own post (blog.langchain.com/improving-deep-agents-with-harness-engineering) before build.

## C5 — The three (Beat 5)
Claude Code = deepest tooling (Opus 5.5 default, 1M context, $20 Pro). Codex = safest defaults (sandbox, network off by default, $20 Plus). OpenCode = MIT, 75+ providers + local models, free + your model (Go $10). OpenCode v2.1 shipped Oct 20, 2026.
Source: context.dev comparison, checked vs official docs Oct 18, 2026. Status: VERIFIED (pattern).

## C6 — DeepSeek Harness (Beat 5)
`dsh`, MIT, launched Aug 13, 2026. Everything is a plugin (model adapter, tools, sandbox, session log, even the agent loop) on the Cordis framework. Multi-provider. Default model V4 Flash (V4 Pro stronger). ~100k stars in ~2 days; ~200k+ within two weeks.
Sources: composio.dev, automater.ai, pinggy.io. Status: SECONDARY — verify star counts/dates against GitHub before build.

## C7 — T3 Code (Beat 5)
Open-source "agent harness control surface" (MIT) by T3 Tools (Theo Browne's team). Drives installed agents (Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi) from desktop/web/iOS/Android + `t3` server (port 3773). Free; you pay existing subscriptions. ~50k stars Nov 7, 2026; v0.1.7 stable Nov 4. Very early ("expect bugs"). NOT a harness itself.
Sources: andrew.ooo, aifrontierpost.com, continuumcode.ai. Status: SECONDARY — verify against the repo before build.

## C8 — Learn Harness Engineering repo (Beat 6 payoff)
walkinglabs/learn-harness-engineering. Free, MIT. 14 lectures, 8 projects, 15 languages. ~23.6k stars (Nov 8, 2026). Created Mar 29, 2026. Five subsystems: Instructions, State, Verification, Scope, Session Lifecycle. Frontier breakdowns: Pi, Claude Code, Codex, DeepSeek. Core refs: OpenAI harness-engineering post, Anthropic effective-harnesses + harness-design posts.
Source: PRIMARY — repo README read directly 2026-11-09. Status: VERIFIED.

## C9 — Harness engineering is the trending skill (Beat 6 frame)
Phase 3 of AI engineering maturity: prompt engineering → context engineering → harness engineering (Faros, 2026). Mitchell Hashimoto's principle: "Anytime you find an agent makes a mistake, engineer a solution so it never makes that mistake again."
Source: Faros blog. Status: SECONDARY (framing, not a number).

## Dropped / do-not-claim
- "95% vs 42%" as a harness comparison — WRONG (grading fixes included). Use 42→78 if needed.
- Gemini CLI as a live harness — it shut down June 18, 2026. Do not list as live.
- Any star count not re-checked at build time — stars move daily; re-verify.
