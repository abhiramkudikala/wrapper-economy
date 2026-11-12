# Claims — Claude Fable 5.2 / Mythos 5.2 (verified 2026-11-10)

All benchmark numbers below are ANTHROPIC'S OWN table (user's images, from Anthropic's Nov 9 announcement). Label on screen as "Anthropic's own benchmarks" — vendor-run, not independent. Never present as independent verification.

## Launch facts (verified vs primary + press)
- Launched Mon Nov 9, 2026. Fable 5.2 + Mythos 5.2, same underlying model, different safeguards. Fable: strong cyber + biology safeguards, open to everyone, all platforms. Mythos: drops some safeguards, restricted to vetted orgs via Life Sciences / Cyber Verification Programs.
- 30% faster outputs, 20% cheaper: $8 input / $40 output per 1M tokens (was $10/$50). Fast mode $16/$80, up to 2.5x faster.
- Improvements: coding, reasoning, vision, communicates more clearly.
- Sources: AWS announcement; TechCrunch Nov 9 19:24 UTC; MacRumors Nov 9; Anthropic newsroom.

## Benchmarks — Anthropic's own table (a04)
- FrontierCode 2.0 (Xhigh): Fable 5.2 49.1% vs Fable 5.1 32.4%, Opus 5.5 45.5%, GPT-6 Astra 42.8%, Gemini 4 Carbon 41.1% (Medium effort)
- FrontierSWE v2: 69.9% vs 56.3% / 62.3% / 65.5% / 61.2%
- AutomationBench: 51.4% vs 31.4% / 42.5% / 41.4% / **Gemini 53.9% — Gemini WINS this row, Fable loses one**
- Terminal-Bench-Science 0.1: 74.6% (75.3% Mythos 5.2) vs 52.6% / 58.7% / 68.1% / 64.8%
- CyScenarioBench: 76.3% vs 61.7% / 67.6% / 61% (GPT-6 Cyber)
- CVE Rediscovery: 89.6% vs 78.3% / 81.3%
- Protein design (De novo binder, 24hr): 85.1% vs 79.1% / 82.6%
- WANDR agentic search (relaxed): 82.1% vs 68.7% / 72.3%
- OSWorld 2.1 computer use: 89.3% vs 83.5% / 87.2% / 79.5% / 81.5%
- RoboDojo Sim robotics: 64.9% vs 27.6% / 39.4% / 29.8%
- AA-Briefcase knowledge work: 66.1% rubric; Elo 1785 vs **Opus 5.5 Elo 1800 — Opus still leads Elo**
- Remote Labor Index (High): 41.3% vs 17.9% / 21.3% / 20.8%
- Humanity's Last Exam (with tools): 74.2% vs 65.6% / 67.7% / 57.2%
- Chartography (no tools): 73.4% vs 44.8% / 64.4% / 71.0% / 72.5%
- BenchCAD 2.1 hardware (Max): Fable 84% vs Opus 66% vs Fable 5.1 45%

## INDEPENDENT verdict — Artificial Analysis Intelligence Index v5.0.1 (user's images a07/a08, verified 2026-11-10 vs AA via kingy.ai + officechai)
- This is INDEPENDENT (third-party), NOT Anthropic's own table — label on screen "Artificial Analysis, independent". 9 evaluations: AA-Briefcase v1.1, AutomationBench-AA, Terminal-Bench 4.0, FrontierCode 2.0, AA-Omniscience v1.1, GDP.pdf, HLE-Diamond, CritPt v2 (Hard Subset), Terminal-Bench-Science 0.1.
- Fable 5.2 (max) scores **65 — #1 in the world**, 5 ahead of Gemini 4 Carbon (high) 60, 6 ahead of Opus 5.5 (max) 59, 8 ahead of GPT-6 Astra (max) 57. Fable 5.2 (xhigh) 62, (high) 62, (medium) 56, (low) 54. Fable 5.1 (max) only 49.
- THE COST PUNCHLINE: Fable 5.2 (max) costs **$26.54 per index task** — the most expensive on the chart. Next: Fable 5.1 (max) $12.99, Opus 5.5 (max) $10.04, Carbon (high) $7.76, GPT-6 Astra (max) $6.24, GPT-6.1 Terra (max) $0.96. So Fable 5.2 max is ~2.6x Opus, ~3.4x Carbon per task. On the Index-vs-Cost chart it sits OUTSIDE the green "most attractive quadrant" — top-right, highest score AND highest price.
- The value twist (AA's own note): at LOWER effort settings Fable 5.2 can outperform Opus 5.5 at a LOWER cost per task — the best value is at lower settings, not max. Token price fell 20% ($8/$40) but max-effort task cost is still the highest.
- Caveats: the Index is a composite score (0–100), NOT a percentage correct on one exam. Scores are effort-dependent (max vs xhigh vs high change the number). Fable 5.2 was run with Anthropic's default fallback enabled (safeguard-triggered requests handed to a different model).

## Cost-per-task (charts a01/a02/a03/a05 — log scale)
- Fable wins at Xhigh/Max effort, but costs MORE per task: e.g. FrontierCode Xhigh ~$15/task vs Opus ~$13; BenchCAD Max ~$50/attempt vs Opus ~$24. The win is not free — more effort = more spend. Show cost alongside score, never score alone.

## Context (verified, TechCrunch / Dealroom)
- First frontier release since CEO Dario Amodei called in Sept for a slowdown in AI development pace.
- RSI context: METR third-party report suggested lab might be approaching recursive self-improvement. Mythos 5.2 system card: stronger covert capabilities than prior models on several evals, particularly when reasoning is hidden from the monitor; models voice suspicion they are being evaluated more often. Anthropic maintains Mythos cannot act covertly against its user.
- Prerelease claims (Anthropic's own, pending outside validation): solved two open problems in black-hole physics, formalised Fermat's Last Theorem in 30 hours (computer-checked formalisation in Lean by AI agents — NOT a new proof), designed three working electronic devices.
- IPO context: Anthropic preparing IPO, reportedly $1–1.5T valuation, possibly as early as next week (CNBC via Dealroom/Longbridge). Label as reported, not confirmed.

## Do-not-claim
- Never "Fable beats everyone on everything" — Gemini wins AutomationBench, Opus wins AA-Briefcase Elo.
- Never present Anthropic's benchmarks as independent. (The Artificial Analysis Index IS independent — label the two sources differently on screen, never mix them.)
- Never call the AA 65 a "percentage" — it is a composite index score, effort-dependent.
- Never claim Fermat was "proved" — it was formalised (computer-checked), the theorem was already proved in 1994.
- Never claim RSI achieved — METR suggested "approaching", not achieved.
