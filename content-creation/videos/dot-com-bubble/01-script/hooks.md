# Hooks — dot-com bubble (scored with instagram-agent-skill hookscore.py, 2026-11-10)

| # | Hook | Score | Verdict |
|---|------|-------|---------|
| H1 (PICKED) | "Nobody made money selling dog food online. Investors valued it at three hundred million dollars anyway." | 55.9 OK | PICKED: names no hero (hold-the-reveal safe), concrete + contradiction, pays off in Beat 4 (Pets.com). Accurate wording — "valued it at" = market cap after IPO, not cash paid in. |
| H1-loose | "Nobody made money selling dog food online. Investors paid 300 million dollars anyway." | 63.4 OK | Highest score, REJECTED on accuracy — "paid" overstates; market cap is not cash paid. Never ship the looser wording. |
| H2 | "Five trillion dollars vanished in two years. The internet didn't die — the price did." | 50.6 OK | Alternate; weakest: STAKES. |
| H3 | "The stock market lost seventy-eight percent. The internet survived anyway." | 61.2 OK | Alternate; weakest: ADDRESS. |
| H4 | "In 1999, investors paid 300 million dollars for a website selling dog food." | 59.8 OK | Alternate; same "paid" accuracy problem as H1-loose. |
| H5 | "A company that lost money on every sale was worth 300 million dollars." | 59.8 OK | Alternate; weakest: ADDRESS. |
| H6 | "The most valuable company on earth sold boxes you never see." | 45.0 WEAK | Killed: SPECIFICITY. |
| H7 | "In March 2000, the stock market peaked." | 50.6 OK | Killed as hook: STAKES; flat on its own. |

Note (from the skill's own README): hookscore kills weak hooks but does NOT pick winners (AUC 0.56 on good-vs-good). H1 picked over the higher-scoring loose version on accuracy, not on score alone.
