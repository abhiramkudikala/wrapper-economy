---
name: local-audience-research
description: Research the audience by jobs-to-be-done and build a language bank from their real words. Use when defining who the content is for or when copy misses the reader.
---

# Audience Research

Two ideas drive it:

1. **Jobs-to-be-done beat demographics.** "22-year-old CS student in India"
tells you little. "Wants to understand AI infra well enough to sound smart
in interviews and build real things" tells you everything.
2. **Mirror their language, not our jargon.** Collect the **voice of the
audience** — real phrases from real sources — into a language bank the
content skills draw from.

## When to use

- After `brand-profile`, when the audience sketch isn't enough.
- Before `content-pillars` or a big batch (audience pains feed both).
- When engagement is flat and the suspicion is "we're talking past them."

**When NOT to use:** if a current audience section exists in `voice.md`, load
it, summarize, and move on unless Abhiram wants to revisit.

## Step 1 — Gather evidence (don't invent)

Mine real words and problems from: competitor/peer account comments and
replies; **Reddit** (r/singularity, r/LocalLLaMA, r/artificial — where our
audience actually talks); search queries / "people also ask"; DMs and replies
once the accounts are live. Where evidence is thin, **flag the gap and mark
assumptions as hypotheses** — never fabricate audience language or pains.

**Guardrails (permanent):** private DMs are evidence for *understanding*,
never content — no private DM (his or anyone's) is quoted, paraphrased, or
published in a post unless Abhiram explicitly approves it. Audience phrases
in the language bank are the audience's own words about their problems;
lifting a *creator's* topic, title, hook, or script is banned by the
originality rule — audience language is not a licence to copy a creator.
Topics/scripts still come only from Abhiram's own thought/view (Gate A,
upload-61/63); audience research informs the angle, it never invents his
perspective.

## Step 2 — Define sharp segments (1–3)

Our working segments (validate against evidence):
- **AI-curious builders** (students, early engineers): want the "underneath"
layer to learn and to reference.
- **Founders/operators**: want the economics — what it costs, who gets
squeezed, where the margin is.
- **India tech audience**: wants the India angle — what's happening here,
what it means for them.

## Step 3 — Capture the content-relevant dimensions

Per segment: jobs-to-be-done (functional, emotional, social), pains, desires,
what they already believe, objections, where they are (platform + mindset),
who they follow, sophistication level. Demographics only where they change the
content (region matters for the India angle).

Output: an `Audience` section appended to `voice.md` with the language bank —
verbatim phrases the audience uses for their problems.
## Available connectors

Use `muse.connector_search` to find the current connector docs before following
recovered instructions.