# Hooks — AI bubble (scored with instagram-agent-skill hookscore.py, 2026-11-10)

| # | Hook | Score | Verdict |
|---|------|-------|---------|
| H1 (PICKED) | "Seven hundred billion dollars a year. And nobody knows if it pays." | 61.2 OK | PICKED: highest score; names no hero (hold-the-reveal safe — no Nvidia, no "AI bubble"); the very next line pays it off ("Four tech giants spent... on data centres"). "A year" = 2026 planned capex, clarified as a plan in Beat 2. |
| H2 | "Seven hundred billion dollars a year on AI. And nobody knows if it pays." | 58.5 OK | Alternate; "on AI" overstates slightly — the $700B is total hyperscaler capex, mostly data centres/chips. H1 + Beat 2 payoff is cleaner. |
| H3 | "They are spending seven hundred billion dollars a year on AI. Nobody knows if it pays." | 55.9 OK | Alternate; same "on AI" looseness as H2, longer. |
| H4 | "Five trillion dollars. One chip company. It funds its own customers." | 49.2 WEAK | Killed: STAKES. |
| H5 | "One chip company is now worth five trillion dollars. And it just put billions into its own biggest customer." | 32.7 WEAK | Killed: LENGTH — 20 words, too long for a 3-second hook. |
| H6 | "The biggest company on earth sells shovels and owns the gold mine too." | 27.2 WEAK | Killed: SPECIFICITY. |
| H7 | "Four companies are about to spend seven hundred billion dollars on AI. Is it a bubble?" | 43.9 WEAK | Killed: STAKES; also names the answer ("bubble") in the hook — hold-the-reveal violation. |
| H8 | "Nvidia is worth five trillion dollars. Its biggest customer is also its investment." | 47.8 WEAK | Killed: STAKES; also names Nvidia in frame 1 — hold-the-reveal violation. |

Note (from the skill's own README): hookscore kills weak hooks but does NOT pick winners (AUC 0.56 on good-vs-good). H1 picked on score + hold-the-reveal safety + immediate payoff in Beat 2.
