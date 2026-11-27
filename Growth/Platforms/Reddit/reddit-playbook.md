# Reddit Playbook 2025–2026 — AI News/Content Operation

> Operator: Abhiram (IST). Beat: AI news + infrastructure/economics/engineering/geopolitics under the AI boom. Metric: impressions, not followers. Style: curiosity-gap hooks + dopamine pacing, adapted to Reddit's anti-clickbait, high-substance culture.

## 1. Karma, account age, subreddit gates

- No universal karma number. Each subreddit sets its own via AutoModerator: ~50–200 karma for niche subs, 500–2,000+ for the largest; ~100 karma unlocks many smaller communities (Source: voidmob blog, Sep 2026).
- Account age matters as much as karma: 30 days is the baseline for most filters; 90 days gives a real credibility buffer (Source: Medium/@rahul-maheshwari warm-up guide, Mar 2026).
- **Contributor Quality Score (CQS)** is Reddit's internal 5-tier behavioral rating. Low CQS blocks posts even when karma/age clear. Raised by verified email + karma from comments (not posts); check tier at r/WhatIsMyCQS (Source: voidmob blog, Sep 2026; indiehackers guide via cemini23 wiki, May 2026).
- r/LocalLLaMA (Apr 2026 mod update): 10 karma to comment, 5 *subreddit-earned* comment karma to post; auto-removes AI slop (Source: tonydzi deep-research, Jul 2026).
- Rule of thumb for month 1: 2–4 weeks of genuine commenting (target ~250 karma + 30+ day age) before any serious posting in big subs (Sources: awesome-directories warm-up guide; leadsrover.io, 2026).

## 2. Self-promotion rules (the enforced reality)

- The formal sitewide 90/10 guideline was **retired** by Reddit and replaced with a qualitative spam policy. The ratio survives in *individual subreddit rules*, where mods + AutoMod enforce it — so the answer is per-subreddit (Source: leadsrover.io, 2026 audit).
- Working standard: ~9 genuine contributions per 1 promotional mention (Source: leadsrover.io, 2026; solo-factory reddit skill).
- Only ~201 of 11,841 classified subreddits explicitly allow self-promo, **none with >1M members** (r/SideProject is the largest in that set) (Source: leadsrover.io, 2026 audit).
- AI-sub specifics: r/LocalLLaMA requires 1-in-10 ratio + affiliation disclosure, bans primarily-LLM-generated copy; r/MachineLearning bans paid-product promotion unless it's a genuine research/engineering contribution — marketing-styled posts risk **permanent bans** (Source: tonydzi deep-research, Jul 2026).
- The comment test: "answer the question completely in the comment itself; link only if the tool genuinely adds something. If your comment would be worse with the link removed, don't post it" (Source: opscanopy reddit playbook, Sep 2026).
- Always disclose affiliation; FTC disclosure requirements apply since the fall 2024 ruling (Source: solo-factory skill; xsaze reddit-marketing SKILL).

## 3. Target subreddits (sizes approximate, Sep 2026)

| Subreddit | Members | Culture / strategy |
|---|---|---|
| r/technology | ~10M | Largest tech community; AI regulation/infra news welcome Tue–Thu (Source: no-ai-act engagement plan, Sep 2026) |
| r/singularity | ~7M (UNVERIFIED — could not source a current count) | AGI speculation, memes, robotics, geopolitics; top AI posts hit 2–9.5K upvotes; best reach for frontier-model/geopolitics news (Source: liyedanpdx reddit-ai-trends, Apr–Aug 2026) |
| r/MachineLearning | ~3M | Strictest feed; research/engineering only; **comment-first, never marketing-styled** (Source: foundry-docs, Sep 2026; tonydzi, Jul 2026) |
| r/ChatGPT | ~11M | Limited promo; 100+ karma expected (Source: solo-factory subreddit catalog, Sep 2026) |
| r/LocalLLaMA | ~541K | Open-source models, hardware, deployment, LLM economics; strictest technical bar; discussion of LLM economics went viral here (Source: solo-factory catalog, Sep 2026; liyedanpdx, Jun 2026) |
| r/artificial | ~400K | General AI discussion (Source: foundry-docs, Sep 2026) |
| r/AI_Agents | ~212K | Values production failures, reliability math, honest takes over hype; product links go in comments/weekly thread (Source: solo-factory catalog, Sep 2026; tonydzi, Jul 2026) |
| r/OpenAI | ~1M+ | News & product discussion (Source: foundry-docs, Sep 2026) |
| India-relevant | — | **r/india (~2M+ UNVERIFIED), r/IndiaTech, r/IndianStartups — sizes and promo rules UNVERIFIED; verify rules + karma gates before posting. India+AI pillar lives here.** |

## 4. Titles: upvotes without clickbait

- The first hour decides ~90% of ranking; the Rising section is the gateway — optimize for it, not Hot (Source: Medium/@barronqasem 10,000-post experiment, Dec 2025).
- **Use statements, not questions.** 1,000-post study: question-style titles = −16% upvotes (Source: upvote.net via usawire, 2026). Stanford-linked analysis of 53,000 Reddit posts: question titles got 53.7% fewer upvotes, 71.6% fewer comments (Source: sciencesays, Jul 2026).
- Text posts outperform link posts: +78% median upvotes (Source: upvote.net via usawire, 2026). For Abhiram: lead with substance in text, put the source link in the body/comments.
- Subreddit size is the strongest predictor of score: 10M+ subs median 7,578 upvotes vs 1,236 for <500K subs (Source: upvote.net via usawire, 2026). Same post, big sub first — once karma gates are cleared.
- Formula: [personal/grounded context] + [specific number or tech] + [result or learning]; slightly-odd numbers read real (25 users, $55 burn), round numbers read fictional (Source: ai-brand-factory reddit-growth-playbook).
- For AI news: title = the specific fact with a number ($, %, benchmark), or the sharpest line from the article — accurate, never Buzzfeed bait; Reddit punishes bait and rewards precision (Source: thebetterwebmovement; 1kitap1 summary).
- Curiosity gap, Reddit-safe: name the payoff, hide the mechanism ("A 13B model trained only on pre-1931 data just beat…"), and always pay off in the body (Source: Medium/write-a-catalyst ethical hooks, Oct 2025).

## 5. Posting times (converted to IST)

- Reddit's audience is US-heavy, so schedule for US mornings. Best window: **9 AM–12 PM EST = 7:30–10:30 PM IST** (median 6,479 upvotes vs 783 for 9 PM–midnight EST; Source: upvote.net via usawire, 2026; socialagechecker, Sep 2026).
- 5–8 AM EST = **3:30–6:30 PM IST** also tested high (small sample) (Source: upvote.net via usawire, 2026).
- r/technology sweet spot: Tue–Thu mornings EST (Source: socialagechecker, Sep 2026).
- **Note:** EDT (UTC−4, Mar–Nov) = 9 AM EDT = 6:30 PM IST; EST (UTC−5, Nov–Mar) = 9 AM EST = 7:30 PM IST. Shift times by 1 hour with the season.
- Post slightly *before* peak so early votes accumulate ahead of competition, and stay online 15–30 min to reply to first comments (Source: socialagechecker, Sep 2026).

## 6. Comment strategy (karma + views engine)

- Sort by **Rising**, answer questions within the first 2 hours — early comments on threads that blow up collect thousands of upvotes (Source: indiehackers guide via cemini23 wiki, May 2026).
- For new accounts, **comments > posts**: safer, build karma faster initially; target 10K–100K-member niche subs where helpful answers upvote consistently with less scrutiny (Source: link-assistant/npprteam via cemini23 wiki, May 2026).
- First week: **text-only, zero links**; a first comment with a link in a new sub is routinely caught by the spam filter (Source: opscanopy playbook, Sep 2026; solo-factory skill).
- Avoid generic praise ("Great post!") — reads as bot behavior; write sentences that add information or a new angle (Source: Medium warm-up guide, Mar 2026).
- Pace: ~3 quality comments/day; keep 5+ min between comments to avoid rate limits; never retry a "doing that too much" throttle immediately (Source: Medium warm-up guide, Mar 2026; solo-factory skill).
- Drive views to posts: substantive top-level comments on rising threads (data, benchmarks, context); link a breakdown only where allowed and after adding full value in the comment itself (Source: opscanopy playbook, Sep 2026).

## 7. Removal & shadowban landmines

- **Sitewide permabans:** vote manipulation (asking for upvotes anywhere), brigading, multiple accounts from one device/IP, ban evasion, spam, harassment/doxxing, hate speech — no warnings (Source: celina-create x-studio high-risk-actions, 2026).
- Silent removal is the norm for self-promo violations: the post vanishes, often with no notification, while the sub looks normal from your side — you can post into a void for weeks (Source: leadsrover.io, 2026).
- Post visible only to you = CQS/spam filter or shadowban; verify at r/ShadowBan, not by reposting (Source: voidmob blog, Sep 2026).
- Never buy karma or accounts (bannable, detectable), never post identical content across subs without rewriting each, never argue with mods — modmail for removals, accept and move on (Source: Publixion guide; solo-factory skill).
- **Do not automate posting:** Reddit detects and bans promotional accounts; bans can be domain-wide, blacklisting your domain across every subreddit (Source: opscanopy playbook, Sep 2026).

---
> Related: [STRATEGY_SYNTHESIS.md](STRATEGY_SYNTHESIS.md) — unified 30-day plan, cadence table, and scheduler pick.
