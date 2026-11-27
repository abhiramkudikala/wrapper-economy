# The Wrapper Economy — Account Audit + Gap Analysis + Posting Times
**Date:** 2026-09-22 · **Type:** read-only research (no posting, no publishing, no account changes)

## 1. Content audit (per platform)

**Headline finding:** I could not read a single published post from any of the four brand accounts through any public channel. Everything below is what I *tried* and what it returned. No posts are described, because none were observable — nothing is invented here.

| Platform | Handle | Methods tried | Result |
|---|---|---|---|
| X | @WrapperEconomy | api.vxtwitter.com + api.fxtwitter.com user endpoints; nitter RSS probe; syndication.twitter.com embed timeline; Google `site:x.com` + `"x.com/WrapperEconomy"` searches | Both vx/fx APIs: `"User not found"`; nitter: empty reply; syndication embed: 200 but zero timeline entries; Google: zero indexed tweets. Consistent with a brand-new account not yet in caches/indexes. |
| Instagram | @wrapper.economy | instagram-cli (no linked account), social.search (0 results), direct profile fetch (login wall / fetch failed) | Unreadable without auth. The IG CLI has **no linked account** on this machine, so profile/post reads are unavailable. |
| LinkedIn | "The Wrapper Economy" (page) | Web search for the page + post content | No company page or posts indexed. LinkedIn company pages require auth to read anyway. |
| Reddit | u/WrapperEconomy | Web search `site:reddit.com`, username search | Zero results. Account too new to be indexed; no posts visible publicly. |

**Why:** per workspace memory the accounts were created **2026-09-21 evening** (~36h before this audit). Search engines do not index handles that fast, and the third-party X APIs that power unauthenticated reads haven't picked the account up either.

**Discrepancy to resolve:** the task brief asserted the accounts "already exist and have posts," but no public evidence of any post exists yet. Two possibilities: (a) posts exist but are invisible to public tools (e.g., protected/private, or posted within the last hours), or (b) the accounts have no public posts yet. **Recommendation:** Abhiram shares 2–3 post links per platform (or confirms which topics he's posted) so the next audit can ground on real content instead of hunting ghosts.

## 2. Voice notes

**Observed voice: not observable** (no posts readable). **Intended voice** per `~/workspace/content-creation/voice.md` (v0, pending his line edits):
- Open with tension, never context; withhold the subject name when the mystery carries it.
- Numbers over adjectives ("4.5M videos/day", "280x cheaper in 18 months").
- Fact → implication pacing, one idea per beat; reveal the name + takeaway at the end.
- Mandatory "underneath" angle — never post the news, post what's beneath it.
- Register: X driest (threads like short essays, 0–1 emojis, no em-dashes); LinkedIn calm engineer-founder, India-aware, story → numbers → "so what"; IG fastest ("the friend who watched 6 hours of AI news"); Reddit peer researcher, sources in body, zero promo smell.
- Hard rules: every stat sourced, "reportedly" in the same sentence for unconfirmed numbers, talks ≠ closed, no verbatim cross-posting, nothing ships without his review.

**Caveat:** until real posts are readable, this is doctrine, not voice. The first audit that can actually read posts should check whether his real posts match the v0 (they may be punchier/looser than the doc suggests).

## 3. Gap analysis — pillars vs the pilot queue

Pillars: intelligence, infrastructure, engineering, economics, ownership, energy, security, robotics, India, geopolitics.
Pilot queue (2026-09-22) covered: Harvey $550M/$15.5B (economics/ownership), RUM–Anthropic $13.7B GPU deal (infrastructure), DeepSeek V4.1-Flash memory economics (engineering/economics), token-price fall vs inference-spend rise (economics), Adobe/Rilo + Navana.ai (India), Paper2Agent/MCP (engineering/agents), SAARTHI (India, build-in-public).

Five concrete gaps, each with the one-line why:

1. **Energy — the power behind the GPUs.** Named pillar, zero queue coverage. Data-center PPAs, SMR/nuclear bets for AI loads, grid interconnection queues, and *India's* power angle (cheap renewables + grid constraints) are the most underpriced story in AI economics right now.
2. **Ownership/IP law — who owns the intelligence.** Named pillar, zero queue coverage. Training-data lawsuits, copyright rulings, and who owns model outputs/agent work-product decide the moat question for every AI company he writes about.
3. **Security — chips, weights, supply chains.** Named pillar, zero queue coverage. Export controls, chip smuggling networks, model-weight theft, and AI supply-chain attacks are the geopolitics pillar's sharpest edge.
4. **Robotics/embodied AI.** Named pillar, zero queue coverage. Humanoids and physical AI are where the inference-economics story collides with atoms — a natural extension of his cost/margin lens.
5. **India's sovereign compute stack.** India is covered (Navana, Adobe/Rilo) but not the state-level story: the IndiaAI Mission, empanelled GPU capacity (Yotta, CtrlS, Nxtra, etc.), Bhashini, and what "sovereign AI" actually costs — the single most on-thesis India topic for this brand.

## 4. Recommended daily posting slots (IST)

One slot per platform, evidence-backed, all times IST. Research delegated to a parallel agent; sources below.

| Platform | Recommended daily slot (IST) | Evidence | Backup slot |
|---|---|---|---|
| **X** | **9:30 AM** | Social Champ (Sep 2026, 3.5M posts analyzed): India/South Asia peaks **9–11 AM** and **6–9 PM** weekdays, mid-afternoon weak — already local-time figures. SocialPilot's 2026 India breakdown (50K+ accounts) corroborates mornings 8–11 AM (Tue/Wed 8 AM, Thu 11 AM, Fri 10 AM). An Indian proptech analysis (May 2026) independently cites 9–10 AM for Indian tech accounts. | 6:30–7:00 PM (inside the 6–9 PM window) |
| **LinkedIn** | **8:30–9:00 AM** | JigsawKraft 2026 guide (engagement analysis of 10,000+ posts from Indian professionals): **8–9 AM is the #1 window** (commute/before-work check), then 12:30–1:30 PM lunch, then 5:30–7 PM end-of-day; worst: 5–7 AM and after 9 PM; best days Tue–Thu. | 6:00 PM (end-of-workday window) |
| **Reddit** | **6:30 PM** | socialagechecker 2026 regional breakdown: **Asia (IST) 4–7 PM** peak activity. Cross-check: r/technology (closest large proxy for this audience) peaks 9 AM–12 PM EST = **6:30–9:30 PM IST** (EST = UTC−5, +10.5h). India's +5.5 offset is a distinct growing Reddit engagement hub per a recent arXiv crawl study. | 5:00 PM (early-mover into the peak; Reddit rewards replying to comments in the first 15–30 min) |

**Verdict on his current 6:00 / 9:00 IST habit:**
- **9:00 AM — VALIDATED** for X and LinkedIn (inside both platforms' #1 India windows). Keep.
- **6:00 AM — DROP.** Every source flags early morning as weak (LinkedIn lists 5–7 AM among worst times; X data has nothing before ~8 AM).
- **6:00 PM — VALIDATED** as X's evening peak and LinkedIn's end-of-day window; ideal backup slot and Reddit's lead-in.

**Caveats:** sources conflict mildly on X's second window (Social Champ 6–9 PM vs RecurPost 1–3 PM IST); Reddit timing is regional-plus-converted-US data, not direct Indian-user numbers. All benchmarks, not certainties — Social Champ itself recommends A/B testing his own account across morning and evening slots for 2–3 weeks via Buffer/X analytics, since the account is new with no baseline.

## 5. Operational notes for the parent

- **The "continue his existing content" instruction is currently unverifiable.** Without readable posts, new drafts risk diverging from whatever he's already published. Get 2–3 post links per platform from him, or have the audit re-run after accounts age past index latency (~1–2 weeks) with a logged-in browser read.
- **IG reads need a linked account.** `instagram-cli accounts` returned empty; connecting his IG (via Meta Accounts Center connect flow) would unlock read-only profile/post audits without the browser.
- Reddit is still in comments-only warmup per `calendar/REDDIT_WARMUP.md` — the 6:30 PM slot applies to posts once the warmup ends; evening timing also suits comment engagement.
- Peak times assume his current daily-slot model. If he moves to the pilot cadence (X 3 threads/week, LinkedIn 3/week, IG 4/week), the same slots apply — just not every day.
