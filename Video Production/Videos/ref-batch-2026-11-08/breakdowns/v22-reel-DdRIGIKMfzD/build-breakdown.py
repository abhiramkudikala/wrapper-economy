import json
from collections import Counter

idx = json.load(open("shots-index.json"))
labels = {
1: ("live_action", "Jensen Huang keynote, black stage, caption 'Nvidia'"),
2: ("live_action", "Jensen walking stage, caption '86X'"),
3: ("live_action", "Jensen close, caption word (inferred 'times')"),
4: ("live_action", "Jensen, caption 'revenue'"),
5: ("live_action", "Jensen holding chip, caption 'chips'"),
6: ("composite", "Top-down desk: marble, clipboard, notebook 'AI MODELS PEOPLE POSSIBILITIES', plant, laptop, magazine 'The Next Chapter in AI'"),
7: ("composite", "Document close-up: count-up $12,80,65,22,050 -> $12,90,00,00,000, green VERIFIED stamp, Jensen Huang signature, OCT 2025"),
8: ("code_render", "White card 'Started in' -> giant 'in 2016.' panning"),
9: ("code_render", "Giant 'in 2016.' continues panning"),
10: ("screen_capture", "Dark UI screen recording: file upload 'Drop your files here'"),
11: ("screen_capture", "Dark UI: 'Files uploaded'"),
12: ("code_render", "GitHub mark fades in on dark"),
13: ("screen_capture", "Hugging Face model list screen recording, '2 million models'"),
14: ("code_render", "White cards: 'And here's why this' -> 'And here's why this deal is insane.'"),
15: ("code_render", "Giant 'in 2023' panning"),
16: ("screen_capture", "The Verge headline screenshot, '$4' blue highlight, rest blurred, Aug 24 2023"),
17: ("code_render", "Google 'G' logo node on cream grid"),
18: ("code_render", "NVIDIA eye logo node on cream grid"),
19: ("code_render", "Node diagram: Hugging Face centre, Google/Microsoft/NVIDIA nodes"),
20: ("code_render", "White card 'Then last year,'"),
21: ("composite", "Cartoon-sky table scene: hooded figure, face = black circle + Hugging Face logo"),
22: ("composite", "POV clipboard 'INVESTMENT PROPOSAL $500 million / $7 billion', slow push-in"),
23: ("composite", "Hugging Face figure, palm out, captions 'said.' / 'No.'"),
24: ("code_render", "White card 'Now, months'"),
25: ("composite", "Two logo-face figures (NVIDIA eye vs Hugging Face) in office with skyline"),
26: ("composite", "Clipboard close-up: 'NVIDIA is back offering $12.9 billion.' yellow highlighter, slow push-in"),
27: ("code_render", "White card 'Why would they do that?'"),
28: ("screen_capture", "Hugging Face Spaces UI screen recording ('about / It's / survival')"),
29: ("code_render", "White card 'Right now,'"),
30: ("code_render", "OpenAI logo on black card"),
31: ("live_action", "Google Gemini phone commercial (hand + Pixel, 'Press to imagine')"),
32: ("live_action", "Chip macro close-up, caption 'chips'"),
33: ("live_action", "Jensen with laptop on stage, caption 'Nvidia.'"),
34: ("composite", "NVIDIA-eye figure in library, caption 'Nvidia'"),
35: ("composite", "NVIDIA-eye figure holds white Hugging Face circle, caption 'Face,'"),
36: ("live_action", "CNBC news clip: OpenAI CEO speaks to CNBC"),
37: ("live_action", "Jensen on blue stage, captions 'Nvidia' / 'wins.'"),
38: ("live_action", "Jensen dark stage, caption 'not an'"),
39: ("live_action", "Flash cut: Jensen garden, caption 'it's'"),
40: ("live_action", "Flash cut: Jensen stage, caption 'insurance.'"),
41: ("live_action", "Jensen stage continues, 'insurance.'"),
42: ("live_action", "Jensen stage, Microsoft logo visible in background"),
43: ("composite", "Clipboard 'cheap.' $500 million / $7 billion, caption 'cheap,' overlaid"),
44: ("composite", "Hugging Face figure, palm out, caption 'rejected.'"),
45: ("screen_capture", "Hugging Face Spaces UI, caption 'forced'"),
46: ("screen_capture", "Hugging Face Spaces UI, 'entire H3-World' / 'ecosystem'"),
47: ("screen_capture", "Hugging Face Spaces UI continues, 'ecosystem'"),
48: ("code_render", "Giant 'billion.' on white, panning"),
49: ("composite", "Suited Hugging Face figure, NYC skyline window, 'Question is' / 'say no again?'"),
50: ("film_clip", "Jim Carrey typing (Bruce Almighty), letterboxed, caption 'accepted'"),
51: ("film_clip", "Jim Carrey typing continues, caption 'this'"),
52: ("film_clip", "Vintage anime clip begins, letterboxed, caption 'proving'"),
53: ("film_clip", "Vintage anime clip, captions 'chips / things / light' to end"),
}
shots = []
for sh in idx["shots"]:
    n = int(sh["id"].split("_")[1])
    lab, desc = labels[n]
    shots.append({**sh, "label": lab, "description": desc, "still": "shots/" + sh["id"] + ".jpg"})
c = Counter(s["label"] for s in shots)
dur = {}
for s in shots:
    dur[s["label"]] = dur.get(s["label"], 0) + s["dur"]
print(dict(c))
print({k: round(v, 1) for k, v in dur.items()})

bd = {
 "video": {"file": "reel-DdRIGIKMfzD.mp4", "source": "Instagram @asylum_decoded",
  "duration_s": 74.35, "size": "1916x1078", "fps": 60, "codec": "VP9",
  "aspect": "16:9 landscape", "likes": 77612, "comments": 160},
 "method": "MANUAL FALLBACK: rea-video decompose OOM-killed (exit 137) after 1h56m in the sample-collection loop (79 shots detected, packaging OCR completed); manual frame-by-frame breakdown instead. 1fps frames (74), ffmpeg scdet cuts, whisper-tiny transcription with word timings, numpy/scipy audio forensics, thresholded glyph measurement.",
 "cuts": {"raw_scdet_hits": 69, "merged_cuts": 52, "shots": 53, "cuts_per_min": 42.0,
  "mean_shot_s": 1.40, "median_shot_s": 1.18, "min_shot_s": 0.33, "max_shot_s": 3.95,
  "note": "rea-video detected 79 shots (over-segmentation of flash frames); merged scdet clusters <0.30s apart"},
 "shots": shots,
 "audio": {
  "voice": "male narrator, continuous, EN (whisper-tiny, lang prob 1.0)",
  "music": "dark cinematic underscore bed, no clear beat; onset-autocorrelation best candidate ~99 BPM (acf 0.05, unreliable); key indeterminate from mixed track, weak best fit D minor (r=0.41) - to confirm",
  "rms_db_median": -18.2, "peak": 0.741, "onsets_total": 213,
  "onsets_within_0.15s_of_cut": 57, "cuts_with_onset_within_0.15s": "42 of 52",
  "sfx_note": "213 spectral-flux onsets are voice+music+SFX mixed; dedicated SFX count cannot be isolated without stems - to confirm. Audible design: whoosh/impact on cuts and on display-card entrances."},
 "transcript_source": "whisper-transcript.txt (whisper tiny, word timestamps)",
 "typography": {
  "caption": "white high-contrast serif italic (Playfair-Display-like), one content word at a time, centred mid-frame, cap height ~16-19%H (x-height ~8%H), no outline/pill/shadow",
  "display": "same serif, black on white, cap height ~50-55%H, cropped by frame edges, horizontal pan",
  "card": "same serif italic, black on white, ~12-16%H",
  "highlight": "yellow marker box behind '$12.9 billion.' on clipboard; blue highlight behind '$4' in Verge headline",
  "document": "black serif on paper, offer number ~11-20%H on cream highlight strip"},
 "colour": {
  "grade": "alternating near-monochrome black/white acts (hook lum 0.17, white cards 0.64-0.71, punchline 0.14); saturation very low (0.02-0.10) except purple Spaces UI and blue cartoon sky; cool-blue cast in offer/thesis acts",
  "palette": ["#000000 black stage/cards", "#FFFFFF white cards", "#F5F1E8 cream paper/grid",
   "#FFD400 yellow highlighter", "#76B900 NVIDIA green", "#00C853 verified-stamp green",
   "#2E5BFF Verge blue highlight"]},
 "verdict": {
  "mix": {
   "live_action": "~40% runtime (Jensen keynotes, CNBC, Gemini ad, chip macro)",
   "screen_capture": "~20% (Hugging Face site, GitHub, Verge, Spaces UI)",
   "composite_photo_graphic_ai": "~25% (desk top-down, clipboard POVs, logo-face figures; flat cartoon sky + too-perfect desk read as AI-generated stills, hands/office/skyline photographic - judgement, moderate confidence)",
   "code_render": "~10% (white cards, giant years, node diagram, logo cards)",
   "film_anime_clip": "~8% (Bruce Almighty typing, vintage anime, letterboxed)"},
  "confidence": "moderate-high for the mix; the AI-image component is the uncertain part (desk/clipboard plates and cartoon sky: AI still vs staged photo undecidable from pixels alone after Instagram recompression)",
  "not_ai_video": "This is NOT primarily an AI video. It is a mixed-media documentary explainer assembled from real footage, screen captures, staged composites and code-rendered graphics."},
 "story": {
  "hook": "0-5s 'Nvidia is paying 86 times revenue for a company that doesn't even make chips.'",
  "arc": "hook 0-5s -> reveal $12.9B document 5-11s -> origin 2016/GitHub analogy 11-18s -> 2023 $4.5B valuation 18-25s -> $500M/$7B offer rejected 25-32s -> $12.9B return offer 32-40s -> thesis: survival, rivals building own chips 40-49s -> 'insurance' reframe 49-56s -> 'tried to buy it cheap, got rejected' 56-64s -> question 64-68s -> twist: deal accepted 68-70s -> punchline 'light speed' over meme clips 70-74s"},
 "fact_check": {
  "central_claim": "NVIDIA agreed to buy Hugging Face for $12.9B - VERIFIED by web search: The Information Aug 24 2026, Reuters, NVIDIA confirmation Sep 3 2026 ($12.93B = $11.9B + ~$1B retention), close expected H1 2027, DOJ inquiry Oct 28 2026",
  "supporting": "86x multiple = $12.9B / ~$150M ARR (The Information); $4.5B Aug 2023 Series D (Verge headline genuine); $500M investment at $7B valuation turned down late 2025 (Futurum/Bloomberg); '2 million models' in video vs ~3M in late-2026 reporting - video figure is older/rounded"},
 "strength": "storytelling",
 "strength_evidence": "Hook states the absurd multiple in 5s; the offer escalates $4.5B -> $7B (rejected) -> $12.9B ('almost double'); the 40s thesis flip ('isn't about a website, it's about survival') reframes the whole deal as 'insurance' (54-56s); the twist ('deal was accepted while we were making this video', 68s) lands on a meme clip; the punchline ('aren't the only things operating at light speed', 70.5-74s) pays off the chip motif from 0s.",
 "build_rules": {
  "framing": "16:9 landscape. Desk shots: straight top-down (90 deg), subject centred, props in all four corners (plant top-left, laptop top-right, notebook left, magazine bottom-right), dark marble. Clipboard POV: hands bottom corners holding clipboard centre-frame, subject's logo-face across the table. Logo-face figures: black circle (logo) over the head, torso centre-frame, skyline/office background.",
  "captions": "one content word at a time, white serif italic, centred, cap height 16-19%H, appears exactly on its spoken instant, replaced by next word; function words skipped",
  "display_type": "giant black serif on white, 50-55%H, wider than frame, slow horizontal pan with motion blur at edges, fine horizontal scanline texture inside glyphs",
  "cut_pacing": "42 cuts/min, mean shot 1.40s, median 1.18s; longest holds are the evidence shots (clipboard 3.28s, document 3.38s, anime end 3.95s); 42/52 cuts land within 0.15s of an audio onset",
  "music": "dark unmetered cinematic bed under continuous narration; no beat to cut to - cut on narration syllables/onsets instead",
  "sfx": "whoosh/impact on cuts and display-card entrances (count not isolable from mixed track - to confirm)",
  "evidence_device": "documents as proof: every money claim appears as a physical document (count-up offer, VERIFIED stamp, clipboard proposal, Verge headline) before the narrator states it"}
}
json.dump(bd, open("breakdown.json", "w"), indent=1)
print("breakdown.json written")
