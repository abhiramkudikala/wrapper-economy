---
name: local-scheduling-and-queue
description: Approval-first bridge from finished post to scheduled post: Buffer queues, approval rules, and cadence. Use when scheduling or queueing content.
---


# Scheduling & Queue

The bridge between a finished post and a post that actually goes out. The
approval rule (Abhiram's 2026-09-29 ruling: approval before scheduling is mandatory
for EVERYTHING — the old pre-authorized breaking-news exception is revoked):

> **Standard posts: never schedule, publish, or delete anything without
> Abhiram seeing exactly what will happen and saying yes.**
>
> **Breaking-news rule (revised 2026-09-29): for tier-1 AI moments ONLY — a
> frontier model release (OpenAI/Anthropic/Google/xAI/Meta), >$1B AI
> funding/IPO, landmark AI law or regulation, a major AI safety incident, or
> Stargate-scale infra news — Muse drafts immediately and messages Abhiram at
> once with the topic + drafts + proposed times, then queues ONLY after his
> explicit approval. Nothing is scheduled without him seeing at least the
> topic first. When in doubt whether a moment is tier-1, it isn't: draft it
> and wait for approval.**

## Our stack (2026-09-22; Instagram added 2026-11-10 — X + LinkedIn + IG reels)

- **Buffer free (account `abhyyy559`)** — Instagram (`@thewrapper.economy`,
  Creator account) + X (`AbhiAbhyyy559`) + LinkedIn (`Abhiram Kudikala`):
  Asia/Kolkata timezone. **3/3 channels full — no spare channel.** The
  Wrapper Economy runs on the Instagram account, and as a personal-brand
  series on X and LinkedIn. Queue: **10-post cap per channel** (refills as
  posts publish — not a monthly cap). Connected by Abhiram; Muse loads via
  the Buffer API connector, not the browser — EXCEPT media upload: **the
  Buffer API has NO upload endpoint. Reel/video files are uploaded via the
  Buffer dashboard only; never claim an API upload happened.**
- **LinkedIn CSV (SocialTargeter)** — fallback only, if Buffer LinkedIn fails.
  Human rewrite mandatory before upload.
- **Instagram** — queued through Buffer like the other channels since
  2026-11-10, when Abhiram ordered daily posting to @thewrapper.economy.
  The old never-queue-IG rule is superseded. **Reels: `shouldShareToFeed:
  true` is required.**
- **Reddit** — PARKED until Abhiram says otherwise.

No WoopSocial, no FeedHive, no auto-posting tools. No paid scheduler without
Abhiram's explicit approval.

## Cadence

- **Instagram reels (@thewrapper.economy) — 365 days / 365 videos, one a
  day, 19:00 IST daily** (verified 2026-11-10). Time-sensitive / trending
  ("GenC") posts go out IMMEDIATELY when real; explainers go later.
  Posting time/frequency within that is Muse's call — the 19:00 IST daily
  reel slot is the standing default.
- TWO posts per day per platform (X + LinkedIn): 9:00 AM IST flagship + 8:00 PM IST signal, per the weekly format mix in `content-creation/calendar/CONTENT_CALENDAR.md`.
- Default slots (Asia/Kolkata): 9:00 AM flagship, 8:00 PM signal, both platforms; 19:00 IST daily IG reel. Breaking news drafts go ASAP but still queue only after his approval.
- X: ≤280 chars, short and sharp. LinkedIn: ≤3000 chars, native long-form.

## Step 0 — Check the connection first

Buffer: check the connection with the Buffer connector first and confirm
which channels are connected before loading anything. If a channel
disconnected, say so plainly — never claim a post was queued when it wasn't.

## Step 1 — Gather the inputs

- **Finished content** — text + media, approved. If it's incomplete or
off-brand, stop and route back to the content skills.
- **Targets** — exact accounts/platforms.
- **Timing** — schedule time or "add to queue". **Always pin the timezone:**
Asia/Kolkata. "9am" is ambiguous.

## Step 2 — Validate before committing

Per platform: X thread length/breaks, IG carousel image specs, LinkedIn text
limits, no em-dashes in X cuts, every hard number sourced. Fix or flag every
failure. **Promise rule (upload-70):** reject any post promising "link in the
description" or "comment X and I'll DM you the link" unless true at post
time — comment-to-DM is NOT live (ManyChat not connected).

## Step 3 — Confirm (the safety contract — never skip)

Before scheduling anything, show: **what** (preview of each post, per-platform
variants), **where** (exact accounts), **when** (date, time, timezone). Get an
explicit yes. Then schedule, and report back exactly what was queued with
timestamps.

## Step 4 — Keep the queue topped up

Part of the daily drafting loop: keep Buffer ≥3 days ahead. When the queue
drops below 3 posts on a channel, that's the signal to draft the next batch.
## Available connectors

- [Buffer](~/workspace/custom-connectors/custom.buffer/CONNECTOR.md) for
  listing channels, checking the queue, and scheduling posts through the
  Buffer API instead of the browser.

Use `muse.connector_search` to find the current connector docs before following
recovered instructions.
