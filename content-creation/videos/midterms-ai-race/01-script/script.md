# Midterms x AI Race — draft script (Gate A)
Topic: US midterm elections 2026 and the AI race. 60s Instagram reel.
Style: AI explainer niche (v20 speedy_devv flagship) + v30 Tenbō Labs national-security grammar.
Hook formula: #22 Contrarian Flip, improved to second person. hookscore 79.4 STRONG.
All numbers map to claims.json (C1–C12). No invented facts.

## Hooks (3, scored with hookscore.py)
- A #23 Statistic — "Seven seats flipped in one night. That is how America just handed the AI race to Asia." — 42.6 WEAK (STAKES 20). REJECTED.
- B #22 Contrarian Flip — "America did not lose the AI race to China. It lost it to Singapore." — 62.1 OK. REJECTED for the stronger variant.
- C #17 Head to Head — "America banned the chips. China built its own. Guess who is winning." — 61.2 OK. Backup.
- WINNER (B, second-person rewrite, shortened): "You think China beat America. It was Singapore." — **80.8 STRONG** (8 words, 2.9s — inside the 3s hook window).
  On-screen hook: "NOT CHINA. SINGAPORE."

## Spoken script (170 words, ~62s at 165 wpm — beats.py)
HOOK 0:00-0:02 — "You think China beat America. It was Singapore."
STAKE 0:02-0:08 — "On November 3rd, America voted, and the AI race just got a new referee."
BEAT 1 0:08-0:14 — "Democrats took both chambers. House: 228 seats. Senate: 54. Seven Republican seats flipped in one night."
BEAT 2 0:14-0:20 — "Voters were angry about prices, tariffs, AI data centers, and the Iran war. AI was on the ballot."
BEAT 3 0:20-0:31 — "Since 2022, America has banned its best chips from China. But the chips don't fly straight to Beijing. They go through Singapore, Malaysia, Thailand, and Singapore doesn't enforce American rules."
BEAT 4 0:31-0:44 — "The ban backfired. Nvidia lost the China market, a $4.5 billion write-off. Six hundred thousand H200 chips are sitting in Hong Kong, unsold. Huawei shipped 812,000 of its own Ascend cards last year."
BEAT 5 0:44-0:53 — "Now the new Congress writes the next rules. The two big bills are bipartisan, a Republican and a Democrat, together. Keeping China two generations behind."
PAYOFF 0:53-0:58 — "America didn't lose to China. It lost to the gap in its own rules. And Asia is filling it."
LOOP + ASK 0:58-1:02 — "Singapore. Follow for what happens next."

## Tool checks
- beats.py: 170 words, ~61.8s. Hook 2.9s (inside 3s). Beats 2, 3, 4, 8, 14 run past 4s — fix at storyboard with a frame change inside each (on-screen text + visual change), not a script cut. Last beat loops "Singapore" from the hook (second watches = free reach).
- humanize.py: em dashes → commas, clean. detect.py: HUMAN SCORE 68.9 REVIEW (FINGERPRINT 100, SPECIFICITY 100, SLOP 100; VOICE 51.2 — low because it's a factual news explainer, not a personal story; acceptable for the format).

## On-screen text (separate from spoken; one card per beat, max 6 words)
- Frame 1: "NOT CHINA. SINGAPORE."
- Stake: "NOV 3 · NEW REFEREE"
- Beat 1: "HOUSE 228 · SENATE 54" / "7 SEATS FLIPPED"
- Beat 2: "AI WAS ON THE BALLOT"
- Beat 3: "SINGAPORE · MALAYSIA · THAILAND" / "NO US RULES HERE"
- Beat 4: "$4.5B WRITE-OFF" / "600,000 CHIPS STUCK" / "HUAWEI 812,000"
- Beat 5: "BIPARTISAN" / "2 GENERATIONS BEHIND"
- Payoff: "THE GAP IS THE STORY"
- Loop: "SINGAPORE."

## Claim map
- Hook: C8 (Singapore transshipment hub) + C12 (framing correction).
- Stake: C1 + C3 (Nov 3, divided government).
- Beat 1: C1, C2, C3 (228 / 54 / 7 flips).
- Beat 2: C6 (voter anger: prices, tariffs, AI data centers, Iran war).
- Beat 3: C7, C8 (2022 controls; Singapore/Malaysia/Thailand; Singapore prosecutes fraud, not US controls).
- Beat 4: C10, C11 ($4.5B write-off; 600,000 H200 in Hong Kong; Huawei 812,000 Ascend).
- Beat 5: C9 (OVERWATCH Act Banks-Warren; Chip Security Act Cotton-Warren; neither is law yet).
- Payoff: synthesis of C8 + C12 (the gap, not the enemy, is the story).

## Thesis corrections baked into the draft (his voice note's garbled readings, stated openly)
- The "ruling party" (Republicans) LOST Congress — the video says so plainly (Beat 1), not the other way round.
- AI chip controls are BIPARTISAN (Beat 5 names a Republican + a Democrat together) — the draft does not blame one party for wanting to "ban AI".
- Singapore's advantage is as a transshipment hub (Beat 3) — a gap in enforcement, not a policy Singapore set to beat the US.
- "ban RSA" in the auto-transcript is unreadable; the draft uses the verified thing instead: the 2022 export controls + the two live bills (neither is law yet).
- Pending: local whisper re-run of upload-31.ogg (blocked by RAM — the breakdown coordinator's workers are running whisper now). If the verified transcript changes the thesis, the script gets corrected before the build.
