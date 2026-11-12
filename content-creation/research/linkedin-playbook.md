# LinkedIn Playbook (2025–2026)
*Research for Abhiram's AI content operation. Goal: 10K+ impressions in month 1. Impressions, not followers.*

## 1. The Algorithm Now
- LinkedIn replaced its old signal-based ranker with **360Brew**, a ~150B-parameter decoder-only foundation model, rolled out through 2025 (reached 40–100% of surfaces by fall 2025). It reads post text, profile metadata, and viewer context semantically rather than counting engagement rules (Source: Expandi via LinkedIn FAIT team, Aug 2026).
- **Social graph → interest graph:** distribution is driven by topic relevance, not who you're connected to. A stranger's expert post on a viewer's topic can outrank a connection's post (Source: Expandi, Aug 2026).
- **Your profile is a ranking input.** 360Brew reads headline, About, experience, and posting history as a credibility/authority signal. Topic consistency > network size (Source: Expandi, Aug 2026; Source: contentin.io, Sep 2026).

## 2. The Distribution Funnel ("Golden Hour")
- 3 phases: (1) quality/spam filter, (2) test audience of ~10% of network or ~100–500 connections for 60–90 min, (3) expansion to 2nd/3rd-degree + topic followers if Phase 2 engagement is strong (Source: GitHub linkedin-post-crafter skill, Dec 2025).
- Signal weights: **dwell time** very high/critical; **comments** very high (thoughtful, 10+ words > generic); **saves** high; **shares** high (direct > repost); **likes** weakest (Source: GitHub linkedin-post-crafter skill, Dec 2025).
- Comments of 15+ words are valued more highly than short ones; reply to every comment, ideally within the golden hour (Source: A. Wilson, LinkedIn Pulse, May 2026).
- High-performing posts keep resurfacing for days/weeks; saves extend lifespan (Source: studiobrittany best-practices, Jun 2026).

## 3. Formats That Win
- **Document/PDF carousels are the top format.** Social Insider (1.3M posts, 16,645 business pages, Jan 2024–Dec 2025): native documents 7.00%, multi-image 6.45%, video 6.00%, single image 5.30%, text-only 4.50%, polls 4.20% (Source: contentin.io, Sep 2026).
- AuthoredUp reach multipliers (personal profiles): polls 1.64x, documents 1.45x, images 1.18x, video 1.10x, text-only 0.88x. Documents win on both measures; text-only loses on both (Source: contentin.io, Sep 2026).
- Carousels win via **dwell time** — each slide flip adds read time (Source: theaisurf.com, Sep 2025). Best length ~8–10 slides; carousel reach is softening as LinkedIn penalizes low completion rates (Source: trainwithshubham linkedin-rules, Apr 2026).
- Video: impressions +73%, views +52% YoY, engagement +87% — LinkedIn is actively pushing the format (Source: Metricool via Search Engine Journal, Apr 2025). Optimal: 30–90s talking head, vertical 9:16, **captions mandatory** (85%+ watched on mute) (Source: cold-iq linkedin-algorithm, Aug 2026). But per-profile reach data is mixed — use video for trust, carousels for reach (Source: contentin.io, Sep 2026).
- **Polls are a reach arbitrage:** 206% more reach than average while being 0.00034% of posts (Source: Metricool via SEJ, Apr 2025). Max 1/week, 2–3 options (Source: cold-iq, Aug 2026). Some creators report polls were deprioritized in 2024–2025 due to low-quality abuse — data conflicts, so test (Source: cold-iq, Aug 2026).
- **Newsletters bypass the algorithm:** subscribers get push + email per publish, 30–50% open rates, Google-indexed (Source: cold-iq, Aug 2026).
- **AI-generated posts take a penalty:** ~30% less reach, ~55% less engagement vs human-authored (Source: Originality.AI, 2025). Critical for this operation — drafts must be heavily personalized.

## 4. Hook Craft (Above the Fold)
- The **first 2–3 lines decide dwell time** — that's all a mobile scroller sees before "see more" (Source: leadmagic linkedin-algorithm skill, Jul 2026).
- Lead with a number, a credibility marker, or tension — never throat-clearing (Source: leadmagic, Jul 2026).
- Curiosity-gap hooks fit perfectly here; reveal the subject late to push completion (UNVERIFIED as an algorithm claim — consistent with dwell/completion weighting logic but not directly measured).
- "See more" click-bait line-break theatrics (broetry) are now **flagged as engagement bait** — use line breaks for scannability, not as a trick (Source: trainwithshubham, Apr 2026). End every post with a genuinely easy-to-answer question (Source: asaferdman23 career-brand-plugin, Mar 2026).
- Shorter is winning: 34% of top-performing posts are now under 600 characters (up from 21% in 2024) — dwell time is weighted by **completion rate** (Source: leadmagic via Van der Blom, Jul 2026).
- Line breaks every 1–2 sentences; mobile-first, max 4–5 bullets (Source: asaferdman23, Mar 2026).

## 5. Posting Times (IST)
- Consensus across Hootsuite, Buffer, Sprout Social, HubSpot studies: **Tue–Thu, mornings** — peak window ~8–10/11 AM local audience time (Sources: Hootsuite 2025; Sprout Social 2026; highperformr.ai, Dec 2024).
- Timezone math (Sept = EDT): India-primary slot **Tue–Thu 9:00–10:00 AM IST** (India morning scroll). US-primary slot **Tue–Thu 5:30–6:30 PM IST ≈ 8:00–9:00 AM ET** — golden hour lands in the US morning (derived from Hootsuite 8–9 AM ET; conversion calculated Sep 2026).
- Lunch (12–2 PM) and end-of-day (5–6 PM) local windows also perform (Source: ashishgurprit cookbook skill, Feb 2026). Avoid weekends (30–70% less reach) and Friday afternoons (Sources: ashishgurprit, Feb 2026; ceoimperium algorithm-2025, May 2026).

## 6. Frequency
- **Sweet spot: 3–5 posts/week** (Buffer's 4.8M-post study), min 18–24h between posts — posts closer than that cannibalize each other (Sources: trainwithshubham via Buffer, Apr 2026; ceoimperium, May 2026).
- Consistency > volume: 3x/week for 6 months beats 7x/week for 6 weeks (Source: ceoimperium, May 2026). Daily posting now correlates with reach decline if quality drops (Source: trainwithshubham, Apr 2026).
- **Operating rule for this account: 4–5/week**, never 2x/day (Source: cold-iq, Aug 2026).
- Be active 15–30 min before posting (comment meaningfully on others' posts, reply to pending comments) — "post-and-ghost" underperforms (UNVERIFIED as a direct ranking factor; practitioner consensus only).

## 7. Engagement Pods
- **Don't.** Hootsuite 2025: LinkedIn's algorithm identifies and limits artificial/pod engagement (Source: M. Mico via Hootsuite, Medium, Jun 2025). Documented shadow-bans of 60–90 days reported by practitioners (Source: trainwithshubham, Apr 2026). Pod comments (generic, reciprocal) read as inauthentic — the exact pattern 360Brew is built to discount (Source: Expandi, Aug 2026).

## 8. What Kills Reach
- **External links in the post body:** −25% to −60% reach depending on profile type (Source: leadmagic via Van der Blom, Jul 2026). "Link in first comment" workaround still wins (−5–10% vs −25–50%) but the gap is closing (Source: trainwithshubham, Apr 2026). Native articles/newsletters avoid the penalty entirely (Source: trainwithshubham, Apr 2026). Note: Metricool's company-page study found links +13.6% interactions — data conflicts with personal-profile findings; treat personal posts with the conservative rule (Source: Metricool via SEJ, Apr 2025).
- **Editing within ~10 min of posting** resets the distribution test: −30% reach (Source: ashishgurprit, Feb 2026). Proofread before publishing.
- **Reshares vs original:** reshares distribute at a fraction of original-post reach; quote-posts ("repost with your thoughts") perform better than plain reshares (UNVERIFIED — consistent with native/original preference but no 2025–2026 dataset found).
- **Hashtags:** no longer drive discovery; posts without them outperform posts with them by ~5–10% in 2025 data. If used: 1–3 max, >5 reads as spam (Source: leadmagic, Jul 2026). Creator Mode and "Talks About" were retired early 2025 (Source: trainwithshubham, Apr 2026).
- Tagging 5+ people who don't engage = spam signal; tag only responders (Source: leadmagic, Jul 2026). Engagement bait ("like if you agree") gets deprioritized (Source: A. Wilson, LinkedIn Pulse, May 2026).

## 9. Month-1 Action Plan
1. Profile first: headline names the AI topic explicitly, About says what only you can say (Source: contentin.io, Sep 2026). Interest-graph distribution starts here.
2. Mix per week: 2 document carousels (AI explainers, 8–10 slides) + 1–2 short text opinion/question posts + 1 talking-head video (30–60s, captioned) + 1 poll every other week.
3. Post Tue/Thu 9:00 AM IST; test one Tue 6:00 PM IST for US crossover. Track impressions per post in a sheet; re-test times after 4 weeks.
4. Stay online 60 min after posting; answer every comment with a question or substance.
5. Write every draft as a human — run each post past one "would I say this out loud?" pass to avoid the AI-content penalty.

---
> Related: [STRATEGY_SYNTHESIS.md](STRATEGY_SYNTHESIS.md) — unified 30-day plan, cadence table, and scheduler pick.
