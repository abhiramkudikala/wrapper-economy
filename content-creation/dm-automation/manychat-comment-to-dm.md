# Comment-to-DM automation — the free plug-in (no building needed)

**His order (voice notes upload-57/58, 2026-11-09):** find a FREE connector/plug-in for "comment to get link" DM automation — do NOT build the automation ourselves. Have it working BEFORE it goes into a video. Documentation first, video second.

## The answer: ManyChat (free plan)

ManyChat is the plug-in for this. It is an official Meta Business Partner — it works through Instagram's official API, so it is the approved route, not a sketchy bot. There is **no ManyChat connector in Muse**; you use ManyChat itself (sign up, connect Instagram). No code, no building.

**Free plan — verified Nov 9, 2026 against manychat.com/pricing (via multiple pricing trackers, all reading the live page Oct–Nov 2026):**
- **$0, no credit card.** 25 Active Contacts a month, up to 4 live automations, any 2 channels (Instagram + TikTok / Messenger / Telegram), 1 user, 1 inbox seat.
- First DM to each contact carries a "Powered by ManyChat" line (removed on paid plans).
- Comment-to-DM works on the free plan. The limit you will hit is the 25 contacts, not the feature.
- **Warning — old tutorials lie about this:** before March 2, 2026 the free plan carried 1,000 contacts. Under the current model it is 25. Any tutorial quoting 1,000 is describing the old model.
- **What 25 contacts means:** enough to prove the mechanic on a small post. One post that outperforms empties the pool in a day. This is a testing budget, not an operating one.
- When it grows: Pro is $39/month ($29 billed annually) for 2,500 Active Contacts.

## How the flow works
1. Someone comments a keyword (e.g. "LINK") on your post or reel.
2. ManyChat posts a public reply under their comment.
3. ManyChat sends them a private DM with the link.
4. Trigger fires only on a user's first comment under that post/reel. You choose: any comment, or only selected keywords.

## Meta's hard rules (private replies)
- The DM must go out **within 7 days** of the comment.
- **One** private reply per commenter.
- Follow-ups only if the person responds — and only within 24 hours of their response.

## Setup (to switch it on for his account)
1. Instagram account must be **Business or Creator** (not Personal). Switch in the Instagram app: Settings → Account type → Switch to professional account.
2. Sign up at ManyChat (free plan, no card) and connect that Instagram account. This is his sign-in — I cannot connect his Instagram for him.
3. In ManyChat: **Automation → New Automation → Start From Scratch.**
4. Trigger: **Instagram → "User comments on your post or reel"** → pick the post/reel → set the keyword (e.g. LINK) → choose "any comment" vs "specific keywords".
5. Add two steps: (a) public auto-reply under the comment; (b) DM with the link.
6. Test it from a second account before announcing it anywhere.

## Alternatives (one line each — ManyChat wins for this job)
- **Chatfuel** — free tier exists, but Instagram is not its strength anymore; pricing/limits shift often.
- **SendPulse** — free plan has an Instagram chatbot with limited subscribers; clunkier than ManyChat for comment triggers.
- **Self-hosted (n8n + Instagram API)** — free software, but needs hosting, a Meta developer app, and app review. Heavy; not a plug-in.
- **Building it ourselves** — ruled out by him (upload-58). Do not build.

## Scale + scheduling (his follow-up, voice note upload-59, 2026-11-09)

**His bar: even 10,000 comments must be manageable.** The honest split:

- **Scheduling + posting, free: Buffer.** Free plan verified Nov 9, 2026: $0 forever, 3 channels, 10 scheduled posts per channel at a time — a refillable queue, NOT a monthly cap (a published post frees its slot). 1 user, 100 saved ideas, AI assistant, 30-day analytics. Instagram auto-publish needs a Business/Creator account. Buffer is already in his saved logins. Alternative that is completely free with no stated cap: **Meta Business Suite** (schedule 20 min to 29 days ahead, Facebook + Instagram).
- **Buffer does NOT do comment-to-DM automation.** It schedules and posts; it does not watch comments and DM links. That half is still ManyChat.
- **10,000 comments: no free tool handles it.** ManyChat's ladder (verified): Free $0 = 25 contacts/month; Pro $39 = 2,500; Business $99 = 7,500; Advanced $199 = 25,000. So 10,000 commenters needs Advanced ($199/month). The only $0 route at that volume is self-hosted (n8n + Instagram API): free software, hosting cost only — but needs a Meta developer app, app review, and lives under Meta's rate limits.
- **The practical setup:** Buffer (free) for scheduling/posting + ManyChat (free) for comment-to-DM. Prove the mechanic on free; pay only when a post actually blows up.

## The standing principle (his order, upload-57)
**Build it before the video talks about it.** For anything a video talks about, first make the real thing work and write the how-to documentation — then put it in the video. Astryx is the example: a hands-on how-to doc for using Astryx (CLI + MCP server, actually scaffolded and verified) belongs with the video, not a rewrite of their README. That Astryx doc is queued, not yet written — it needs real hands-on verification.
