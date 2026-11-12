# Harness video — TARGET (Gate A, for his corrections)
Status: target presented 2026-11-09, awaiting his marks. NOT a full script. No build until he approves.

## Target (the whole video in 4 lines)
The model isn't the agent. The harness is.
A model alone answers one question and stops. The harness — the loop, the tools, the sandbox, the memory — is what turns it into something that writes code.
Proof: same model, different harness, wildly different result.
Then the lineup: Claude Code (deepest), Codex (safest), OpenCode (free, any model), DeepSeek Harness (the open runtime — everything is a plugin), T3 Code (one screen that drives them all from your phone) — and the rest flash by in the lineup card.

## The lineup (expanded per his order, 2026-11-09 19:45 IST — "T3 code harness, DeepSeek harness and others also included")
- **Claude Code** (deepest) · **Codex** (safest) · **OpenCode** (free, any model) — as before.
- **DeepSeek Harness (`dsh`)** — DeepSeek's own MIT runtime, launched Aug 13, 2026. "Everything is a plugin": model adapter, tools, sandbox, session log, even the agent loop itself, on the Cordis framework. Multi-provider (Anthropic, OpenAI, Bedrock, Azure, Gemini, any OpenAI-compatible). Default model V4 Flash (V4 Pro stronger). ~100k stars in ~2 days; ~200k+ within two weeks. Web UI on 127.0.0.1:3080 + headless CLI. Developer preview, no security audit; CVE-2026-82533 sandbox escape fixed in >=0.1.2-alpha.2. Sources: composio.dev, automater.ai, pinggy.io, selfhostpilot.com — SECONDARY, verify star counts + dates against GitHub/npm before scripting.
- **T3 Code** — NOT a harness: an open-source "agent harness control surface" (MIT) by Theo Browne's T3 Tools team. One app (desktop/web/iOS/Android + `t3` server on port 3773) that drives the agents already installed on your machine — Claude Code, Codex, Cursor, Grok Build, OpenCode, Antigravity, Pi — from your phone. Free; you keep paying your existing subscriptions. ~50k stars Nov 7, 2026, v0.1.7 stable Nov 4. Very early ("expect bugs"); new threads default to Full access. Sources: andrew.ooo, aifrontierpost.com, continuumcode.ai — SECONDARY, verify.
- **Others (lineup card only):** Cursor, Grok Build, Google Antigravity, Qwen Code, Goose, Aider, Zed, Pi, Hermes Agent, Kilo Code, OpenHands. (Gemini CLI shut down June 18, 2026 — the "harness die-off" — do NOT list it as live.)
- Structure note: a 60–70s video cannot give every name a full beat. Three get one line each, DeepSeek gets the "new arrival" beat, T3 gets the "one screen" beat, the rest flash in the lineup card. He marks this if he wants a different split.

## Evidence behind the target (to verify against primary sources before the full script)
- Same model, 95% vs 42%: Claude Opus 4.5 scores 95% on CORE-Bench Hard inside Claude Code's harness, 42% in a naive Hugging Face Smolagents setup. Source: Rajiv Shah (OpenHands) talk, rajivshah.com — SECONDARY, verify against the CORE-Bench source before scripting.
- LangChain 30th -> 5th on Terminal-Bench 2.0 with the SAME model, harness only. Source: Faros blog (May/Jul 2026) — SECONDARY, verify.
- Same models, same pass rate, up to 3x cost across harnesses (Shandong University study, Oct 2026: Claude Code 2.1 vs OpenCode 1.18 vs mini-SWE-agent, SWE-bench Verified). One task: $126 in one harness vs $9.59 in another (LiteLLM's Ishaan Jaff — prompt caching 0% vs 96% hits). Source: maximem.ai — SECONDARY, verify.
- The three (context.dev comparison, checked vs official docs Oct 18, 2026): Claude Code = Opus 5.5 default, 1M context, $20 Pro; Codex CLI = Apache-2.0 Rust, sandbox network-off by default, $20 Plus; OpenCode = MIT, 75+ providers + local models, free + your model (Go $10). OpenCode v2.1 shipped Oct 20, 2026.
- Formula: Agent = Model + Harness. Harness engineering = phase 3 of AI engineering (after prompt engineering, context engineering) — Faros.

## What this video is NOT
- Not a Harness Inc. company video (that one was deleted — wrong topic).
- Not a model ranking. The point is the layer around the model.
