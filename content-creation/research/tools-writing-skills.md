# Writing Resources — Copywriting / Hooks / Playbooks

Research date: 2026-09-21. Goal: steal the best hook frameworks and prompt packs, adapt into our own content-writing skill.

## Concrete resources

1. **github.com/jakeolschewski/viral-hook-formulas** — 20 open-source hook formulas with psychology breakdowns + examples (pattern interrupt, curiosity gap, bold claim, contrarian take…). *Adapt: lift verbatim as the hook-generation module; add an "AI-news" formula set (valuation numbers, open-sourced drops, insider quotes).*
2. **github.com/jeremygdm/imagineclip-content-toolkit** — curated creator toolkit: hook formulas, engagement tactics (questions, carousels, reply-first-30-min), posting-time notes, content calendars. *Adapt: mine for the persona's engagement rules section.*
3. **github.com/trananhtung/viral-content-skills** — viral-content **evaluator** skill in Anthropic skills format: scores content on Simple/Unexpected/Concrete, Practical Value, Story vehicle, Public; fatal-flaw checks (buried lede, curse of knowledge, gimmick surprise, valueless virality). *Adapt: use as the QA gate — every draft must pass before scheduling.*
4. **github.com/timdevai/proteus — _prompts/content-creation.md** — faceless-AI content prompts: Faceless Content System Designer, Viral Hook Generator (20 hooks: 5 curiosity gaps / 5 contrarian / 5 numbers / 5 "how I" stories). *Adapt: closest template to our operation — rewire variables for AI-news pillars.*
5. **github.com/zion369369/awesome-prompting-hacks — cheat-sheets/marketing.md** — TikTok Hook & High-Engagement Script Creator (3 hook options + visual instructions + text-overlay copy + hashtag clusters). *Adapt: adopt as the short-form script template (hook → overlays → hashtags).*
6. **github.com/stevewoz1234567890/awesome-elegant-prompts — social-media-manager-mode** — 8 prompts: 30-day strategy, viral content factory (hook + 3-step storyline + caption + CTA + visual), caption/copywriting engine, competitor domination. *Adapt: feed the "viral content factory" structure into our calendar pipeline.*
7. **github.com/lxfater/Awesome-GPTs — prompt/Viral-Hooks-Generator.md** — scroll-stopping hook generator persona prompt (10yr copywriter, 10M followers framing). *Adapt: persona framing for the hook-writing agent.*
8. **WEDGE Method — wedgemethod.gumroad.com/l/free-hooks** — free 1,500+ viral hooks, categorized by platform/niche. *Adapt: build a swipe-file training set for the writing skill; categorize which hook types fit AI-news.*
9. **WEDGE AI Prompt Library — wedgemethod.gumroad.com/l/zdevut** — 500+ creator prompts by platform/content type (paid/UNVERIFIED — link dead-check before buying).

## Hook frameworks to encode (from these sources)

- **Curiosity gap / open loop**: tease without revealing — *our core doctrine, reveal-at-end maps here*
- **Pattern interrupt**: "Stop scrolling" cold opens
- **Bold claim with numbers**: "$5B valuation talks" style specifics
- **Contrarian take**: challenge the consensus narrative
- **Negative avoidance**: "The #1 mistake 90% of X make"
- **Story vehicle test**: the payoff must be retellable in one actor–action–outcome sentence with the subject un-removable — *this is the test for whether our reveal-at-end actually lands*

## Gap noted

No mature **Anthropic "skills"** repo exists specifically for AI-news social writing — closest is trananhtung/viral-content-skills (evaluator side). This is our build: combine the hook formulas (1, 8) + generator prompts (4, 5, 7) + evaluator gate (3) into `~/workspace/skills/content-writing/SKILL.md`.

## Sources

All links verified via GitHub search results, crawled Sep 2026: jeremygdm/imagineclip-content-toolkit; jakeolschewski/viral-hook-formulas (via imagineclip); trananhtung/viral-content-skills; timdevai/proteus; zion369369/awesome-prompting-hacks; stevewoz1234567890/awesome-elegant-prompts; lxfater/Awesome-GPTs.

---
> Related: [STRATEGY_SYNTHESIS.md](STRATEGY_SYNTHESIS.md) — unified 30-day plan, cadence table, and scheduler pick.
