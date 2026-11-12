# Gate A script v2 — DRAFT, NOT APPROVED — Nvidia: Huang has resigned

**Status:** DRAFT prepared 2026-11-12 ~19:55 IST. The v1 script (approved 10:00 IST today)
is now factually stale because Nvidia announced Huang's resignation at 19:18 IST today.
Do NOT overwrite `gate-a-script.md` / `spoken.txt` until Abhiram approves this v2.
**Angle:** unchanged — the board decision and the leadership vacuum. No affair details anywhere.
**Word count:** 175 words (v1 was 171). The render script
`03-assets/audio/render_voiceover_chatterbox.py` asserts 171 words — update that assert
to 175 when this v2 is locked, and re-split into sentences the same way.

## Script (exact words)

The man who built the AI boom is gone.

Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately.

The board met last night. Today, Huang was out.

Huang founded Nvidia in 1993. He has run it for 33 years. He built it into the most valuable company of the AI era.

Colette Kress, Nvidia's chief financial officer since 2013, is interim CEO while the board searches for a permanent one.

Huang has said he does not believe in succession planning. Nvidia's own proxy statement warns the company is highly dependent on its longstanding executive team.

The market is already pricing it in. Shares fell about 8 percent after hours, and fell further after the announcement.

This is not a normal CEO exit. Huang is not just a CEO. He is the face of the AI boom. The man who saw it before anyone else.

Nvidia is the most valuable company in the AI era. And it now has to build a plan for a world without Jensen Huang.

## What changed vs v1, and why

- Hook: "could be gone by tonight" is now wrong. He is gone, today.
- "The board met last night, and no decision has been announced yet" is now wrong.
  The decision was announced 19:18 IST today: resignation, effective immediately.
- "And he has no successor" is now wrong. Interim successor named: Colette Kress (CFO
  since September 2013). The board is searching for a permanent CEO, internal and
  external candidates.
- Polymarket 77% line dropped: moot, he has already left.
- "Shares fell about 8 percent after hours" kept as the Nov 11 move; "fell further
  after the announcement" added without a new number in the VO. Business Today
  reported losses extended to about 10% after the announcement; if he wants the
  number spoken, add it, sourced to that report.
- Optional add, not in the draft: Harvey C. Jones was appointed Nvidia's first-ever
  Chair of the Board. Left out to hold the length; can be a visual/source pill.

## Sources (originator first)

- NVIDIA official announcement, GlobeNewswire, published 2026-11-12T13:48:12Z
  (19:18 IST): https://www.globenewswire.com/news-release/2026/11/12/3401635/0/en/nvidia-announces-ceo-transition.html
  Resignation effective immediately; Kress interim CEO (CFO since Sep 2013, ex-Cisco
  and Microsoft, ~25 years in finance); Jones first-ever Chair; board searching for
  a permanent CEO; Q3 fiscal 2027 results Nov 17 as scheduled; official statement
  gives no reason for the resignation.
- Stock: Nov 11 close $173.73, after-hours $158.81, down 8.59% (verified this
  morning, Finnhub). Business Today, 19:30 IST Nov 12: shares extended losses to
  about 10% after the announcement.
- Source pills on screen need updating: S02 board claim becomes "NVIDIA · 12 NOV
  2026" (official announcement) instead of "THE WALL STREET JOURNAL · 11 NOV 2026".

## Remaining work once he approves v2

1. Replace `01-script/spoken.txt` with the v2 text; update the 171-word assert in
   the render script to 175; update `gate-a-script.md` status and source rule.
2. Visual track needs a re-cut for the new beats, not just a VO swap: Kress interim
   CEO needs a real visual (press photo), and the S02/S07 source pills change.
   The silent track as built matches v1's beats.
3. Re-enable the `nvidia-huang-vo-retry` cron (currently DISABLED 2026-11-12 ~19:55
   IST to stop the 20:37 IST run rendering the stale v1 script) once v2 is locked,
   or render directly when memory allows. Note: disabling the cron also pauses the
   Harbor finish, which shares the same job; Harbor is unaffected by this news.
4. Memory is still blocked: MemAvailable ~1.1 GB at 19:50 IST vs ~4.5 GB needed,
   so no render is possible right now regardless.
