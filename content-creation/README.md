# Content Creation Operation — The Brain

Owner: Abhiram. Content manager: Muse (this is the standing brief).
**Where everything lives: [`STRUCTURE.md`](STRUCTURE.md)** — references, skills, videos, feedback, all mapped. **Feedback log: [`videos/FEEDBACK-LOG.md`](videos/FEEDBACK-LOG.md)** — every feedback and the rule it became.
Account name (all platforms): **The Wrapper Economy** — X @WrapperEconomy,
LinkedIn "The Wrapper Economy", IG @wrapper.economy, Reddit u/WrapperEconomy.
Fallbacks if taken: @TheWrapperEcon, @WrapperEcon, @TheMoatReport.

## Mission
One account on each platform (Instagram, X, LinkedIn, Reddit), posting daily about
AI + what's underneath the AI boom — not "GPT-7 just dropped" hype, but the
infrastructure, economics, engineering, and geopolitics beneath it.

## North-star metric
**Impressions/views, not followers.** Month-1 target: **10,000+ impressions**
across all platforms. We chase reach first; audience compounds later.

## The 5 questions every post must orbit
1. How is intelligence getting better? (models, reasoning, agents, research)
2. What does it take to run that intelligence? (compute, chips, inference, energy, data centers)
3. Who makes money from it? (companies, infra, APIs, distribution, economics)
4. Who controls it? (open source, platforms, governments, semiconductors, geopolitics)
5. What happens when it becomes cheap and widespread? (jobs, software, robotics, society, India)

## Pillars (topic tags for the calendar)
`intelligence` `infrastructure` `economics` `engineering` `open-ai` `companies`
`india` `geopolitics` `research` `robotics` `security` `energy` `building-in-public`

## House rules
- **Credibility is the brand.** No paid promos, no shilling, no invented numbers.
  Every stat needs a source; unconfirmed = labeled "reportedly". This is the
  anti-credibility-decay stance — the market gap we're exploiting.
- **Curiosity-gap writing.** Sharp hook first, build tension, reveal the subject
  at the END. Never lead with the name when the story can carry the mystery.
- **One idea per post.** Depth beats coverage.
- **Platform-native, always.** Same story, rewritten per platform — never cross-posted verbatim.
- **Daily cadence (7-day pilot, from 2026-09-22):** X 1 thread/day + 5–10 replies/day;
  LinkedIn 3x/week (human rewrite mandatory); IG 4x/week; Reddit comments-only
  warmup → 1 post/week after ~250 karma. Full plan: `calendar/PILOT_PLAN.md`.
- **Gates before scheduling:** every claim sourced or softened; LinkedIn gets
  Abhiram's human rewrite; Abhiram approves the queue; platform-native only.
- **Feedback loop:** Abhiram reviews writing, gives feedback, style adapts. The
  `content-writing` skill is the living record of what he likes — feedback log
  at the bottom of the skill file.

## Workflow
- **Pipeline (Abhiram's call, 2026-09-21):** Muse owns the full loop — scrape
  trending AI news daily → research → draft platform-native posts in the brand
  voice → load into the scheduler as scheduled drafts. Abhiram reviews everything
  inside the scheduler and hits schedule/OK (or Muse schedules, Abhiram approves).
  Reddit stays manual.
- Scheduler (re-verified 2026-09-21): **Buffer free** ($0, no card) — 3 channels
  (X + LinkedIn + IG; X IS included, unlike Metricool/Publer free), 10 scheduled
  posts per channel queued at a time (refills as posts publish — not a monthly
  cap). Muse tops up the queue daily as part of the drafting loop. Reddit stays
  manual. Paid fallback if we outgrow it: Buffer Essentials $5/channel/mo.
- **Video stack:** Remotion 4.0.541 + GSAP is the renderer for published videos.
  **Hypit** (open-source, code-rendered mode only, $0, no paid generation) is the
  reference-ingest tool: reference reel in, SVML structure template out. Skill:
  `~/workspace/custom-skills/hypit/SKILL.md`. Test: `content-creation/hypit-test/`.
- Account creation, Metricool signup, and connecting accounts are Abhiram-side
  (needs his identity/phone). Everything after that is Muse's.
1. Topic picked (by Abhiram or from calendar backlog).
2. Research: verify facts, find the non-obvious angle (the "underneath" layer).
3. Draft per platform using the content-writing skill.
4. Abhiram reviews → feedback → revise.
5. Schedule via scheduler tool (TBD — research in `research/tools-schedulers.md`).
6. Track impressions in the calendar log; weekly retro: what hit, why.

## Directory map
- `platforms/<p>/PLAYBOOK.md` — how the platform works (from research council)
- `platforms/<p>/PERSONA.md` — the account's voice on that platform
- `calendar/CONTENT_CALENDAR.md` — weekly template, best times, impression log
- `drafts/` — dated draft folders, one file per platform
- `research/` — raw research + STRATEGY_SYNTHESIS.md
- `assets/` — images/video for posts
