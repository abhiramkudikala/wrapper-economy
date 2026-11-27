# Midterms × AI Race — storyboard (Gate B, LOCKED to VO timings)

**VO:** Kokoro af_heart, 68.79s, 170 words. Transcript exact 170/170 (words.json).
**Style:** v20 speedy_devv + v30 Tenbō Labs. Black stages = diagrams/numbers, white stages = evidence.
**Captions:** top band y 240–420, Inter ExtraBold, active word = selection box (v20). Every display lands exactly on its word.
**Pattern interrupt:** S10 at 35.34s (51%) — stage flip + zoom punch + hit on "The ban backfired."
**Transitions:** hard cut default; whip ×2 (S06, S12); stage flips mark act changes. Never the same non-default twice in a row.

| Shot | Time | VO (spoken) | Visual | On-screen (lands on its word) |
|---|---|---|---|---|
| S01 HOOK | 0.00–2.14 | You think China beat America. It was Singapore. | Black. Gold chip + route line drawing in from frame 1 | NOT CHINA. @0.26 · SINGAPORE. @1.84 |
| S02 STAKE | 2.88–6.50 | On November 3rd, America voted, and the AI race just got a new referee. | White. Capitol photo card, push-in | NOV 3 @3.02 · NEW REFEREE @6.18 |
| S03 B1 | 7.12–10.92 | Democrats took both chambers. House: 228 seats. | White. House chamber card + count-up | HOUSE 228 @9.84 |
| S04 B1 | 10.92–15.44 | Senate: 54. Seven Republican seats flipped in one night. | Black. "54" count-up; 7 seat icons flip red→blue | SENATE 54 @12.20 · 7 SEATS FLIPPED @13.14 |
| S05 B2 | 16.08–19.56 | Voters were angry about prices, tariffs, AI data centers, and the Iran war. | White. Data-center card; word-chips pop per grievance | PRICES @17.22 · TARIFFS @17.96 · AI DATA CENTERS @18.62 |
| S06 B2 | 19.56–22.50 | AI was on the ballot. | Black. Ballot slip, "AI" ticks | AI WAS ON THE BALLOT @21.22 |
| S07 B3 | 22.98–26.80 | Since 2022, America has banned its best chips from China. | Black. Gold chip + red BANNED stamp | 2022 @23.16 · BANNED @25.24 |
| S08 B3 | 26.80–29.14 | But the chips don't fly straight to Beijing. | White. Route diagram; straight line visibly BENDS | — (the bend is the visual) |
| S09a B3 | 29.14–32.20 | They go through Singapore, Malaysia, Thailand, | White. Route nodes light up one per word | SINGAPORE @30.28 · MALAYSIA @31.08 · THAILAND @31.90 |
| S09b B3 | 32.20–34.58 | and Singapore doesn't enforce American rules. | White. Singapore port panorama card | NO US RULES HERE @32.46 |
| S10 B4 ★ | 35.34–41.06 | The ban backfired. Nvidia lost the China market, a $4.5 billion write-off. | Black. H200 board render; $4.5B count-up | $4.5B WRITE-OFF @38.94 |
| S11 B4 | 41.06–45.98 | Six hundred thousand H200 chips are sitting in Hong Kong, unsold. | Black. 600,000 count-up; chip wall builds | 600,000 CHIPS STUCK @41.76 · UNSOLD. @45.48 |
| S12 B4 | 45.98–50.06 | Huawei shipped 812,000 of its own Ascend cards last year. | White. Ascend 910 launch photo card; 812,000 count-up | HUAWEI 812,000 @47.16 |
| S13 B5 | 50.54–54.66 | Now the new Congress writes the next rules. The two big bills are bipartisan, | White. Capitol + two bill document cards | BIPARTISAN @54.20 |
| S14 B5 | 54.66–59.72 | a Republican and a Democrat, together. Keeping China two generations behind. | Black. R + D chips converge → TOGETHER; generation bars | TOGETHER @56.68 · 2 GENERATIONS BEHIND @58.40 |
| S15 PAYOFF | 60.34–65.66 | America didn't lose to China. It lost to the gap in its own rules. And Asia is filling it. | Black. Route diagram returns — a GAP in the line fills gold | THE GAP IS THE STORY @62.98 |
| S16 LOOP | 66.24–68.58 | Singapore. Follow for what happens next. | Black. Echo of S01 frame 1 — chip + route, Singapore glowing | SINGAPORE. @66.24 |

★ = pattern interrupt.

## Recurring objects (v30 rule: one object per claim, it changes state)
- **Chip-route diagram (a07):** S01 teaser → S08/S09a full route with nodes → S15 the same route with a GAP that fills gold.
- **Capitol photo (a01):** S02 election result → S13 Congress writes the rules.

## Gaps (honest list)
- No real video/B-roll — all motion is code-rendered (Remotion + GSAP). Matches the v20 style (70% code/template); the diagrams ARE the motion.
- No usable Senate chamber photo (only 946×367 found) — Senate 54 is carried by the count-up (S04).
- No Hong Kong stockpile photo exists publicly — 600,000 is a reported figure, shown as count-up + chip wall (S11).
- No Malaysia/Thailand imagery — the route diagram carries all three hub countries as nodes.
- Huawei photo is the 2019 Ascend 910 launch, not the 910C — used for the Ascend line as a whole; must not be captioned 910C.
- Music bed: one flat low ambient bed, chosen at build. SFX: pop/ding/whoosh/hit per the shot list.

## Questions for Gate B
1. The video runs **~69s** (VO is 68.79s, slower than the 62s beats.py estimate). Script is final — OK to ship at 69s, or do you want a tighter VO re-read?
2. **S12 photo:** the Ascend 910 launch photo (2019) is the best real Huawei image available. OK to use it for the Ascend line, or prefer a code-rendered chip instead?
3. **Hook frame:** S01 opens on a code-rendered gold chip + bent route on black. No real photo in frame 1 — the diagram IS the hook. OK?
