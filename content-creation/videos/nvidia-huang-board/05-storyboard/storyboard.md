# Storyboard - Nvidia board / Jensen Huang (v2)

**Video:** nvidia-huang-board. **State:** draft (timings at 3.0 wps, 175 words, VO 58.33s + 1.4s end hold = 59.73s, 1792 frames).
**Accent:** Nvidia green #76B900. **Stages:** dark #0B0D10 everywhere except S08 (white, the pattern interrupt at ~57%).
**Continuity device:** the Huang photo returns (S04 reveal card, S09 full-bleed) and the closing line echoes the hook.
**Watermark:** @thewrapper.economy on every frame, bottom-right, Inter 700 30px, white 60% opacity.
**Captions:** locked system, Inter 800 word-synced, active word BOLD + green selection box. Captions sit y 1250-1450.
**Source pills:** NVIDIA · 12 NOV 2026 on S02 (resignation, official announcement) and S05 (Kress), NVIDIA on S04 (tenure), NVIDIA PROXY STATEMENT on S07, NASDAQ / FINNHUB on S08 (market numbers). No other source text on frames.
**v2 changes vs v1:** hook is now "is gone" (he resigned today); S02 is the official Nvidia announcement, not the WSJ report; new S05 Kress interim-CEO shot with a real photo; succession and proxy are separate shots (S06, S07); the Polymarket 77% beat is removed entirely; S08 adds "FELL FURTHER / AFTER THE ANNOUNCEMENT" with no new number; close is now "BUILD A PLAN FOR A WORLD".

| Shot | Time | VO | Visual | On-screen | Motion | Transition |
|---|---|---|---|---|---|---|
| S01 HOOK | 0.00-3.00 | The man who built the AI boom is gone. | Dark stage. Kinetic Anton text, no photo, no logo, no name in frame 1 (hold the reveal). | THE MAN WHO BUILT / THE AI BOOM, then IS GONE (green) | pop per phrase, slow push-in | none |
| S02 ANNOUNCEMENT | 3.00-8.33 | Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately. | Dark stage. Evidence card, paper, with the official Nvidia announcement quote. Source pill lands on "Nvidia" (0 local). | "Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately." + NVIDIA · 12 NOV 2026; RESIGNED in green | card pop, marker sweep on "resigned" | punch |
| S03 MEETING | 8.33-11.33 | The board met last night. Today, Huang was out. | Dark stage. Two big Anton tags, staggered. | MET LAST NIGHT, then HUANG WAS OUT (green) | pop per tag, slow drift | slide |
| S04 TENURE | 11.33-19.33 | Huang founded Nvidia in 1993. He has run it for 33 years. He built it into the most valuable company of the AI era. | Dark stage. HERO REVEAL: Huang photo in a card, slow push-in. Big number 33 count-up with YEARS label. Source pill "NVIDIA" on "founded" (0.33 local). | 33 YEARS (count-up), FOUNDED 1993 | photo push-in, count-up 0.9s | whip |
| S05 KRESS | 19.33-25.67 | Colette Kress, Nvidia's chief financial officer since 2013, is interim CEO while the board searches for a permanent one. | Dark stage. INTERIM CEO REVEAL: Kress photo in a card (verified Commons portrait), slow push-in. Source pill "NVIDIA · 12 NOV 2026" on "Kress" (0.33 local). | COLETTE KRESS, INTERIM CEO (green), CFO SINCE 2013 | photo push-in, pop per tag | fade |
| S06 SUCCESSION | 25.67-29.00 | Huang has said he does not believe in succession planning. | Dark stage. Mono tag, centred. | DOES NOT BELIEVE IN / SUCCESSION PLANNING | pop, slow drift | slide |
| S07 PROXY | 29.00-34.00 | Nvidia's own proxy statement warns the company is highly dependent on its longstanding executive team. | Dark stage. Evidence card with the proxy quote, highlight sweep on "highly dependent". | "highly dependent on the services of our longstanding executive team" + NVIDIA PROXY STATEMENT | card pop, marker sweep | punch |
| S08 MARKET | 34.00-40.67 | The market is already pricing it in. Shares fell about 8 percent after hours, and fell further after the announcement. | WHITE stage (pattern interrupt). Stock chart B-roll large (nvda-chart.png). Big number -8.6% (red) and "FELL FURTHER / AFTER THE ANNOUNCEMENT" with no new number. Source pill "NASDAQ / FINNHUB · 11 NOV 2026" on "Shares" (2.33 local). | -8.6% AFTER HOURS, FELL FURTHER / AFTER THE ANNOUNCEMENT | chart zoom punch on the after-hours point, count-up | whip |
| S09 FACE | 40.67-50.33 | This is not a normal CEO exit. Huang is not just a CEO. He is the face of the AI boom. The man who saw it before anyone else. | Dark stage. Huang photo full-bleed with scrim, slow push-in. | THE FACE OF / THE AI BOOM, THE MAN WHO SAW IT / BEFORE ANYONE ELSE | photo push-in, text pop | slide |
| S10 CLOSE | 50.33-59.73 | Nvidia is the most valuable company in the AI era. And it now has to build a plan for a world without Jensen Huang. | Dark stage. Closing text + Nvidia logo reveal (green eye PNG). End hold 1.4s after VO. | BUILD A PLAN / FOR A WORLD, WITHOUT JENSEN HUANG + Nvidia logo | logo pop, slow push-in | punch |

## Gaps

- VO is blocked on memory (MemAvailable ~519 MB at build start). Draft timings at 3.0 wps; re-time with lock_timings.py after the Chatterbox VO lands.
- Kress photo licence: the Commons file page returned 403 at build time, so the exact licence tag is NOT verified. The file is hosted on Wikimedia Commons (free-licence repository) and is the live Wikipedia infobox image; re-verify the licence tag before publish. See 03-assets/manifest.json.
- The resignation is confirmed from Nvidia's own announcement (GlobeNewswire, 12 Nov 2026, 19:18 IST). No reason for the resignation is given in the announcement and none is claimed in the video.
