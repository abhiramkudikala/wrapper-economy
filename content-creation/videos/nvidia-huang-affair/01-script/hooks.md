# Hooks — NVIDIA / Jensen Huang video

Scored with `~/workspace/custom-skills/local-ig-reel/hookscore.py` (stdin). Tool is a kill-list, not a picker — it under-rates confession/quote hooks (STAKES detector finds no tension markers in a quote).

| # | Hook | Score | Verdict |
|---|---|---|---|
| 1 | "$4.5 trillion company. One confession. One alleged spy." | **62.6 OK** | **WINNER** — LENGTH 100, SPECIFICITY 100, STAKES 70, FRONTLOAD 100 |
| 2 | "I was unfaithful to my wife, wrote the CEO of a $4.5 trillion company." | 53.2 OK | Backup — first-person quote, ADDRESS 70 |
| 3 | "Jensen Huang admitted the affair Sunday. Congress wants him November 18." | 42.0 WEAK | Killed — STAKES 20 |
| 4 | "NVIDIA's CEO confessed to an affair with an alleged Chinese spy." | 37.8 WEAK | Killed — STAKES 20, FRONTLOAD 30 |
| 5 | "The most powerful CEO in AI just admitted the affair. The board is investigating something much bigger." | 31.2 WEAK | Killed — 17 words, STAKES 20 |
| 6 | "I was unfaithful to my wife. The CEO of NVIDIA wrote that himself." | 40.6 WEAK | Killed — STAKES 20, FRONTLOAD 30 |
| 7 | "He runs a 4.5 trillion dollar company. Sunday night, he confessed to an affair with a woman US intelligence calls a Chinese asset." | 30.6 WEAK | Killed — 24 words, LENGTH 0 |

Winner delivered split: "$4.5 trillion company." + "One confession. One alleged spy."
