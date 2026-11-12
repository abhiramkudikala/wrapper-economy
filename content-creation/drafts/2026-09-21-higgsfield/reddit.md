# Reddit — Higgsfield post (draft v1, 2026-09-21)

Technique: informative title, sourced body, discussion question. Zero promo.
Suggested subs: r/singularity or r/artificial (check rules first).

## Title
Higgsfield (reportedly raising at ~$5B) just open-sourced the production pipeline behind its 95-minute AI feature film "Hell Grind"

## Body
Some context on this one because the business model is unusual:

**What they are:** An AI video platform (founded 2023, founder previously sold an AI company to Snap for $166M). They don't train their own foundation video models — they aggregate 50+ third-party models (Sora 2, Veo, Kling 3.0, Seedance 2.5, MiniMax, Wan) behind one subscription/API, with a proprietary "reasoning engine" that keeps characters/branding consistent across generations.

**The numbers:** $8M seed (2024) → $50M Series A at $1B+ (Sept 2025) → $80M extension at $1.3B+ (Jan 2026). July reports say they're in talks for a round valuing them near $5B. Claimed 15M+ users, 4.5M daily generations, ~$500M annualized run rate (independent mid-2026 estimates).

**What's new:**
1. They open-sourced the production system behind *Hell Grind*, their 95-minute AI feature (screened at Cannes) — including the CINEDANCE prompt skill and the acting/consistency system.
2. They launched a proper API: one key, every model in their catalog, pay-per-generation in USD (no subscription), $15 free credits.
3. They're spending ~$2M on *The Cully Hill Boys* — a film built around a licensed celebrity likeness (streamer N3on; required a 2-min voice recording + photos), from a purchased Black List script, plus a $1M AI film festival with Pixar co-founder Edwin Catmull on the jury.

**Why I find this interesting:** it's arguably the purest test of the "models are commodities, distribution/UX is the moat" thesis. A wrapper with zero foundation models may soon be worth $5B.

Sources: TechJournal on the $1.3B round, WhoIsGrowing breakdown of the hypergrowth, WebProNews on the $2M film bet, Higgsfield's own API docs, OSideMedia release notes on the open-sourced pipeline.

Honest caveat: there are also critical GitHub repos alleging predatory billing/mass bans — worth knowing, I'm sticking to the verified business facts here.

**Discussion:** if the wrapper captures $5B of value while the model labs burn billions on training — who actually wins the AI video stack long-term?
