# TSMC pilot review

This worked example uses the existing “Who Builds NVIDIA’s Chips?” review master from 26 November 2026. It demonstrates what the workflow can decide before any audience data arrives. The Short skill records Abhi’s verdict on this pilot. Reuse its explanatory visual devices and retain the house typography and solid backgrounds.

## What the edit does

| Time | Evidence from the editable project | Editorial decision |
| --- | --- | --- |
| 0.00s | Frame one shows 208 billion transistors, an illustrative GPU and a cropped NVIDIA source. The spoken number leads. The “BUILT BY?” label begins appearing at 2.03s. | Record this as a number-first example. The next opening test compares how soon the buyer's or builder's decision is understood. Keep a sourced number on screen in both treatments. |
| 6.37–10.17s | A design drawing and factory footage appear as the narrator distinguishes the two businesses. The factory clip is labeled industry illustration. | Keep the jobs side by side. Ask a phone viewer to point to which company supplies the design and which manufactures it. |
| 15.83–23.17s | The pilot uses TSMC's FY2025 annual report for 12,682 products and 534 customers. Both figures describe TSMC's full business. | Keep that denominator visible. When performance data exists, inspect retention at the proof's entry and three seconds later. |
| 31.27s | The image and name of TSMC appear on frame 938 of 1,140, about 82.3% of the way through. The final comparison explains why competing designers can hire the same foundry. | The reveal pays off the opening question. Use the measured interval to compare retention before the reveal and after the payoff. |

Sources for the pilot's factual claims are NVIDIA's Blackwell announcement and TSMC's FY2025 annual report, section 2.1, printed page 016. [NVIDIA release](https://nvidianews.nvidia.com/_gallery/download_pdf/65f8a7843d633205563719fc/) · [TSMC annual report](https://investor.tsmc.com/sites/ir/annual-report/2025/2025%20TSMC%20Annual%20Report.E.pdf)

### The first spoken line, worked both ways

The recorded pilot opens with “Two hundred eight billion transistors. Who actually builds them?” A private board for the actor-first treatment could open with “NVIDIA designs the chip. Who gets the factory order?” Keep the chip, its verified 208 billion figure and the evidence on screen in both boards. Time both reads. Ask the same kind of viewer what decision the film will explain. This is a script exercise on an existing house topic. The six public test slots use distinct original, approved topics.

## Independent check of the delivered file

Run `python3 tools/editorial/studio.py board tools/editorial/examples/tsmc-board.csv --runtime 38 --kind short` for the writing and edit handoff. The sheet uses the existing narration and sentence times, plus proposed source-card intervals and sound cues. It has 12 beats and 99 written words, about 156 words per minute across the whole cut. The founding-principle explanation begins at 24.48s (64.4%). The name appears roughly seven seconds later at 31.27s (82.3%). Inspect both moments in the retention curve. Delaying a name further would do little for a viewer who already understood the business model.

Ran `python3 tools/editorial/studio.py cut Who-Builds-NVIDIAs-Chips.mp4 --kind short --deep` on the existing review master. The SHA-256 matched the project's saved QA record, `cf7d7d610d928cda3d5ce3418c2a99761d840b00dad014baf24430fbc649f078`.

| New measurement | Result |
| --- | --- |
| Runtime, picture and streams | 38.00s, 1080×1920 at 30 fps, H.264 video and AAC audio |
| Sound | −14.15 LUFS integrated, −1.59 dBTP true peak |
| Signal checks | Zero detected black intervals ≥0.10s and zero detected freezes ≥1.5s |

The source project's QA had already recorded 94 matching normalized transcript tokens, 13 inspected frames and the exact visual reveal. The independent run above measured the file and sound again. The full original review includes stock credits, caption timing, a purpose-built cover and the limits of the illustrative footage.

For this specific project, `composition/timeline.js` owns the shot boundaries and `composition/style.css` owns the caption rail. `scripts/narrate.py` and `scripts/align_voice.py` supply sentence audio and alignment. `scripts/mix.py` and `scripts/master_audio.py` handle sound. Its checked-in package defines `npm run prepare:assets`, `npm run render` and `npm run master`. Run those from the episode project only after an edit is approved. The workflow audit used the delivered master directly.

## The production decision

The handover records three historical topic outliers, all from Asianometry. That is one publisher. The individual proof IDs and cohort counts were unavailable in the supplied material, so this example preserves the historical result as a caveated note. The existing cut has no supplied matched-window stayed-to-watch observation or complete prior-20 baseline. The workflow therefore holds the long film. Audience demand, publication status and realized revenue remain unverified here.

If the piece has since been published, the missing evidence is the Short's ID, its first 72 hours of stayed-to-watch, and the same metric for its twenty immediately preceding comparable Shorts. A new public upload or a render would contribute no evidence to that decision.
