# Storyboard — Oracle AI risk (draft → locked after VO timings)

**Duration:** 72.20s (VO ends 70.80s + 1.4s end hold). 13 shots, contiguous.
**Style:** financial documentary. Dark stage #0B0D10; white stage flip S09 (FCF beat, ~57%).
**Accent:** Oracle red #C74634. Good green #3DDC97, bad red #FF4D4D.
**Watermark:** @thewrapper.economy on every frame (white 60% on dark, dark ink on white stage).
**Continuity device:** cash-flow diagram INVESTORS → ORACLE → INFRASTRUCTURE → CUSTOMERS → PAYMENTS, built across S03 → S08 → S13.
**Transitions (vary, never same twice in a row):** cut, slide, whip, punch, fade, cut, slide, punch, fade, cut, whip, slide, fade.
**Camera:** slow push-in/drift on the photo/diagram layer in every shot.

| Shot | Time | VO | Visual | On-screen | Evidence |
|---|---|---|---|---|---|
| S01 HOOK | 0.00–5.27 | The AI boom could create one of the biggest winners — and one of the biggest financial risks. | Datacenter photo full-bleed + dark scrim, slow push-in | BIGGEST WINNER? / BIGGEST RISK? (kinetic, pop on "biggest" x2) | — |
| S02 REVEAL | 5.27–7.67 | The company at the centre of it is Oracle. | Dark stage, Oracle logo pops at "Oracle" (1.69 local) | ORACLE logo + "THE COMPANY AT THE CENTRE" | — |
| S03 WHY RENT | 7.67–12.53 | AI needs enormous compute. Most companies would rather rent it than build it. | Cash-flow diagram nodes 1–2: CUSTOMERS → RENT COMPUTE | WHY RENT? tag | — |
| S04 ORDERS | 12.53–17.18 | So Oracle is building the datacenters — and the orders are already signed. | Datacenter photo 2 (Amravati) push-in | ORDERS SIGNED chip at "signed" | — |
| S05 RPO | 17.18–23.83 | Six hundred thirty-eight billion dollars of contracted future revenue. Up three hundred sixty-three percent in one year. | $638B count-up (lands 0.15 local) + evidence card | $638B + RPO card, +363% tag | c1, c2 |
| S06 PROMISED | 23.83–28.67 | But that money is promised, not paid. Oracle builds first — and pays now. | Balance visual: PROMISED $638B bar vs PAID NOW (empty) | PROMISED, NOT PAID | c1, c11 |
| S07 HARDWARE | 28.67–33.37 | Seventy-five billion of the hardware is prepaid by customers, or supplied by them. | Evidence card $75B, highlight sweep at 0.15 | $75B PREPAID / SUPPLIED | c3 |
| S08 FINANCING | 33.37–41.35 | Even so, Oracle raised forty-three billion in debt last year, plus five billion in equity. Next year, about forty billion more. | Evidence card + INVESTORS → ORACLE node | $43B DEBT + $5B EQUITY / ~$40B FY2027 | c4, c5 |
| S09 CASH FLOW | 41.35–48.05 | Free cash flow: negative twenty-three point seven billion. Operating cash flow: thirty-two billion. | WHITE stage. FCF −$23.7B red vs OCF $32B green split card | −$23.7B / +$32.0B | c6 |
| S10 CAPEX | 48.05–54.43 | Capex hit fifty-five point seven billion — a hundred and seventy-four percent of operating cash flow. | Reuters evidence card + OCF vs CAPEX bars (grow at 0.89) | $55.7B / 174% | c7 |
| S11 BULL | 54.43–59.31 | The bull case: ninety billion in revenue next year turns the bet into a machine. | Bull card, green | BULL CASE / $90B FY2027 | c8 |
| S12 BEAR | 59.31–65.35 | The bear case: if demand slows, the debt stays — and the datacenters still need paying for. | Bear card, red; bull/bear split | BEAR CASE / DEBT STAYS | — (conditional) |
| S13 CLOSER | 65.35–72.20 | Six hundred thirty-eight billion promised. What is it worth after the building, the borrowing, and the wait? | Full cash-flow loop diagram + $638B restated | $638B PROMISED + the question at 2.55 | c1 |

## Gaps
- Reuters evidence screenshot could NOT be captured (Reuters bot-blocks Firefox here — empty DOM). The S10 card is rebuilt from the verified browser.open text (c7); capture failure recorded in QA report. Not a blocker: the card is our own component, never a zoomed screenshot.
- No Oracle datacenter press photo exists publicly (Oracle doesn't publish OCI hall photos); the datacenter photos are real CC-licensed server-hall photos (NERSC/Amravati), credited in the manifest — they show the thing (datacenter hardware), not a specific Oracle facility. No claim on screen says they are Oracle's.
