# Storyboard - Nvidia future after Huang

**Video:** nvidia-future-after-huang. **State:** draft (timings at 3.0 wps, 140 words, 25 sentences, VO 46.67s + 1.4s end hold = 48.07s, 1442 frames).
**Note on word count:** the task brief said 130 words; the approved script as written is actually **140 words, 25 sentences** (counted word by word from spoken.txt). The Kokoro render script assert must use 140 words / 25 sentences.
**Accent:** Nvidia green #76B900. **Stages:** dark #0B0D10 everywhere except S03 (white, the pattern interrupt at ~22%).
**Continuity device:** the Huang photo returns (S06 team-up card, S08 full-bleed close) and the closing line echoes the hook.
**Watermark:** @thewrapper.economy on every frame, bottom-right, Inter 700 30px, white 60% opacity.
**Captions:** locked system, Inter 800 word-synced, active word BOLD + green selection box. Captions sit y 1250-1450.
**Source pills:** NVIDIA · 12 NOV 2026 on S01 (board resignation) and S02 (future question); NASDAQ / FINNHUB on S03 (market numbers). No other source text on frames. TeraFab figures carry a PROPOSED tag.
**Logos:** Amazon, OpenAI, Microsoft have NO simple-icons entry in 16.32.0 (removed for trademark reasons), so S04 uses typography cards for all four chips (consistent), with the Google logo only as a small mark on the TPU card. AMD, Intel, TeraFab, Apple, Nvidia logos are real SVGs/PNGs in 03-assets/logos.

| Shot | Time | VO | Visual | On-screen | Motion | Transition |
|---|---|---|---|---|---|---|
| S01 HOOK | 0.00-5.67 | Jensen did not just quit as CEO. He quit the board too. He did not have to. | Dark stage. Kinetic Anton text, no photo, no logo, no name in frame 1 (hold the reveal). | QUIT AS CEO, then QUIT THE BOARD TOO (green) + NVIDIA · 12 NOV 2026 | pop per phrase, slow push-in | none |
| S02 QUESTION | 5.67-10.67 | His personal life is his own. But the future of Nvidia is the real question. | Dark stage. Nvidia logo reveal (green eye PNG), slow push-in. | THE FUTURE / OF NVIDIA + NVIDIA · 12 NOV 2026 | logo pop, text pop | punch |
| S03 VERDICT | 10.67-14.33 | I do not think Nvidia sustains without him. Not for long. | WHITE stage (pattern interrupt). Stock chart B-roll large (nvda-chart.png). | NOT FOR LONG + NASDAQ / FINNHUB | chart zoom punch, text pop | whip |
| S04 CHIPS | 14.33-20.00 | Everyone is building their own chip now. Amazon. OpenAI. Google already has the TPU. Microsoft is building Maia. | Dark stage. Four typography cards in a row: AMAZON / TRAINIUM, OPENAI / JALAPENO, GOOGLE / TPU, MICROSOFT / MAIA. Cards pop one per name. | EVERYONE BUILDS / THEIR OWN CHIP, then the four chip cards | card pop per name, staggered | slide |
| S05 WINDOW | 20.00-26.67 | This is the best time for AMD, Intel, and TeraFab. Shareholders are selling in panic. A strong launch now could change everything. | Dark stage. AMD + Intel + TeraFab logos in a row, then a red down arrow. | THEIR WINDOW, SELLING IN PANIC (red) | logo pop per name, arrow drop | fade |
| S06 TEAMUP | 26.67-32.33 | And Jensen? He has an old friend building chips. What if they team up? TeraFab and Jensen. | Dark stage. TeraFab site image left, Huang photo right, side by side. PROPOSED tag on the TeraFab image. | TERAFAB + JENSEN? + PROPOSED | photo pop, question mark pop | slide |
| S07 JOBS | 32.33-39.67 | History has an answer. A founder gets kicked out. Years later, the company begs him back to save it from bankruptcy. That is Steve Jobs and Apple. | Dark stage. Steve Jobs photo (iPhone 2007, CC BY 2.0) in a card, slow push-in. Apple logo small. | 1985 / KICKED OUT, then 1997 / BEGGED BACK (green) | photo push-in, year count | whip |
| S08 CLOSE | 39.67-48.07 | Jensen saved Nvidia from the brink once. No Jensen, no growth in Nvidia. | Dark stage. Huang photo full-bleed with scrim, slow push-in. Nvidia logo small. End hold 1.4s after VO. | NO JENSEN, / NO GROWTH + Nvidia logo | photo push-in, text pop | punch |

## Gaps

- VO: Chatterbox is blocked on memory (MemAvailable ~549 MB at build start, needs ~4.5 GB). Use Kokoro af_heart (same pipeline as nvidia-huang-board v2). Draft timings at 3.0 wps; re-time with lock_timings.py after the Kokoro VO lands.
- S04 uses typography cards, not logos, for Amazon / OpenAI / Microsoft (no simple-icons entry). This is deliberate and consistent.
- The TeraFab team-up is Abhiram's speculation, framed as a question in the VO ("What if they team up?"). The PROPOSED tag on the TeraFab image covers the facility status.
- The Jobs parallel is history, not a prediction. The VO states what happened (1985 ousted, 1997 returned), not that it will repeat.
- No affair details. No "Chinese spy" claim. No reason for the resignation is given anywhere.
