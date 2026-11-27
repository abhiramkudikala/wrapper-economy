#!/usr/bin/env python3
"""Fill review_answers.json for v2 Telugu reels system breakdown (visual review)."""
import json, re

OUT = "/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v2-telugu-reels-system"
tasks = json.load(open(f"{OUT}/review_tasks.json"))
ans = json.load(open(f"{OUT}/review_answers.json"))

SHOTS = {
 "shot_001": {
  "label_probs": {"anim_2d": 0.55, "screen_capture": 0.25, "code_render": 0.15, "still_motion": 0.05},
  "image_source": "screenshot",
  "evidence": [
   "Real Instagram insights screenshots of @dan.ai.telugu reels embedded (views counter animates 145K -> 191K, likes 3,087) - genuine phone screenshots, not generated.",
   "Avatar is a flat vector cartoon (thick black outline, flat fills, no shading gradients); pose changes are discrete swaps (pointing -> hands up), no morphing, no texture boiling, no finger/face deformation.",
   "Background is flat warm cream with faint radial rays; purple circle wipe transition at ~2.7s into shot_002.",
   "No camera noise, no 3D perspective, no photographic texture anywhere in the frame."
  ],
  "description": "Hook / proof (0-2.8s): top caption 'Na recent reel ki almost 2 lakh views vachayi' with giant '2 LAKH VIEWS'; two overlapping Instagram insights screenshots slide in; cartoon avatar host bottom-centre points up, then raises both hands as the counter climbs 145K to 191K.",
  "embedded_assets": [
   {"kind": "screenshot", "is_real_material": True, "what": "Instagram insights screenshots of @dan.ai.telugu reels (views 145K/191K, likes 3,087)"}
  ],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16 vertical: warm cream background, a cartoon bearded man with curly black hair and grey-brown hoodie pointing upward bottom-centre, two dark Instagram insights phone screenshots floating top-left, bold black text '2 LAKH VIEWS', purple accent, clean thick outlines, no shading",
   "video_prompt": "The views counter on the screenshot ticks up from 145K to 191K, the avatar raises both hands, then a large purple circle wipes in from the right edge",
   "video_prompt_en": "The views counter on the screenshot ticks up from 145K to 191K, the avatar raises both hands, then a large purple circle wipes in from the right edge"
  }
 },
 "shot_002": {
  "label_probs": {"anim_2d": 0.70, "code_render": 0.30},
  "image_source": "graphic",
  "evidence": [
   "Same flat vector avatar and cream background as shot_001; character identical in every frame (same line art, same hoodie), pose swaps only.",
   "Cards are crisp vector UI: black 'the system' card, calendar card showing '3 months', growth-chart card - all drawn graphics with perfect geometry, no photographic texture.",
   "Text is vector type with highlight-colour keyword swaps (THE SYSTEM in blue), no OCR garbling."
  ],
  "description": "The promise (2.8-13.7s): 'the system' black card centre-left, avatar reacts with hands on cheeks; calendar card ('3 months') and growth chart slide in; step labels '// 02 - the system' and '// 03 - early' top; ends on 'EARLY DAYS' growth chart with 'anni oka prompt nunchi' and a '1 PROMPT' stamp; the persistent 'THE SYSTEM - CARD No. 0002' checklist card sits bottom-right throughout.",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, cartoon bearded man in grey-brown hoodie with hands on cheeks in surprise, black rounded card reading 'the system', small checklist card bottom-right, bold black and blue typography, purple accents",
   "video_prompt": "Calendar card and growth-chart card slide in from the right, the avatar lowers his hands and points, keyword text highlights turn blue one by one",
   "video_prompt_en": "Calendar card and growth-chart card slide in from the right, the avatar lowers his hands and points, keyword text highlights turn blue one by one"
  }
 },
 "shot_003": {
  "label_probs": {"anim_2d": 0.60, "code_render": 0.40},
  "image_source": "graphic",
  "evidence": [
   "Crowd is a grid of identical faceless vector person icons - a drawn pictogram, not people, not AI faces.",
   "Counter '0%' -> '1%' ticks up beside a phone mockup; the phone is a flat vector drawing.",
   "Avatar pose swap (hand on chin -> pointing); no deformation or flicker across the 2.9s."
  ],
  "description": "Scarcity beat (13.7-16.6s): 'NOBODY KNOWS' keyword; a grid of identical faceless crowd icons fills the middle with a phone mockup; a small progress pill counts 0% to 1% ('idi possible ani kuda teliyadu' - hardly anyone even knows this is possible).",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, grid of identical faceless grey person icons, a flat smartphone mockup top-right, bold text 'NOBODY KNOWS', small '0%' progress pill, cartoon bearded avatar bottom",
   "video_prompt": "The progress pill ticks from 0% to 1%, the avatar raises one finger",
   "video_prompt_en": "The progress pill ticks from 0% to 1%, the avatar raises one finger"
  }
 },
 "shot_004": {
  "label_probs": {"anim_2d": 0.65, "code_render": 0.35},
  "image_source": "graphic",
  "evidence": [
   "Seat-map graphic (rows of purple dots) and 'No. 0001 YOU' ticket are flat vector drawings, not a real venue.",
   "'AI SLOP' rubber-stamp and the 2x3 grid of blank ai_reel thumbnails are drawn UI; thumbnails are empty grey placeholders, not real video frames.",
   "Avatar identical line art throughout; 'FIRST COME, FIRST SERVED' is a vector stamp that slams in."
  ],
  "description": "Urgency + contrast (16.6-28.0s): '// 05 - first come' with a seat-map graphic and 'No. 0001 YOU' ticket, 'FIRST COME, FIRST SERVED' stamp; then '// 06 - slop vs mine': a 2x3 grid of grey ai_reel thumbnails stamped diagonally 'AI SLOP' ('chusthe cheap ga kanipistayi'), contrasted with the creator's own phone mockup labelled 'MINE' and a black 'system' card.",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, dark seat-map graphic of purple dots, purple ticket reading 'No. 0001 YOU', bold text 'FIRST COME, FIRST SERVED', cartoon bearded avatar pointing up",
   "video_prompt": "The 'FIRST COME, FIRST SERVED' stamp slams in with a pop, then the scene wipes to a grid of grey video thumbnails stamped 'AI SLOP'",
   "video_prompt_en": "The 'FIRST COME, FIRST SERVED' stamp slams in with a pop, then the scene wipes to a grid of grey video thumbnails stamped 'AI SLOP'"
  }
 },
 "shot_005": {
  "label_probs": {"anim_2d": 0.55, "code_render": 0.30, "screen_capture": 0.15},
  "image_source": "graphic",
  "evidence": [
   "'HOOK PATTERNS' rules card is a drawn checklist UI ('1 hook lands in < 1.5s, 2 a visual on every stressed word, 3 nothing still > 1.2s') with radio circles - vector graphics.",
   "Four small phone thumbnails under the card look like real reel thumbnails (embedded screenshots, low detail at this size).",
   "Avatar pose swaps (pointing -> hand on chin -> thumbs up); background unchanged flat cream."
  ],
  "description": "Step 1/6 hooks (28.0-30.8s): 'Viral reels study chesi teesina hook patterns' - a 'HOOK PATTERNS' card lists the three rules (hook lands in <1.5s; a visual on every stressed word; nothing still >1.2s) with four reel thumbnails beneath; avatar cycles poses.",
  "embedded_assets": [
   {"kind": "screenshot", "is_real_material": True, "what": "Four small reel thumbnails under the HOOK PATTERNS card (appear to be real reel frames)"}
  ],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, white checklist card titled 'HOOK PATTERNS' with three numbered rules, four small phone thumbnails below it, bold text 'HOOK', cartoon bearded avatar bottom-right",
   "video_prompt": "Checklist rows tick in one by one, the avatar points up",
   "video_prompt_en": "Checklist rows tick in one by one, the avatar points up"
  }
 },
 "shot_006": {
  "label_probs": {"code_render": 0.55, "anim_2d": 0.45},
  "image_source": "graphic",
  "evidence": [
   "The three panels are easing-curve graphs (Zoom kick / Whip pan / Bounce) with drawn bezier curves and dials - pure vector motion-graphics, no 3D geometry or material.",
   "Avatar is the same flat vector character; the 'ZOOM KICKS' title and step tag 'STEP 2/6' are vector type.",
   "Panel slides in with a horizontal blur whip (motion blur is a post effect, not camera motion)."
  ],
  "description": "Step 2/6 motion (30.8-34.1s): 'Prathi cut ki zoom kicks, smooth bounce motion' - a dark card holds three easing-curve panels (Zoom kick, Whip pan, Bounce) with curve graphs and dials; avatar reacts hands-on-cheeks then points.",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, dark rounded card with three white panels showing easing curves labelled 'Zoom kick', 'Whip pan', 'Bounce', bold text 'ZOOM KICKS', cartoon bearded avatar below",
   "video_prompt": "The three curve panels slide in from the right with a whip blur, the avatar points up",
   "video_prompt_en": "The three curve panels slide in from the right with a whip blur, the avatar points up"
  }
 },
 "shot_007": {
  "label_probs": {"code_render": 0.50, "anim_2d": 0.50},
  "image_source": "graphic",
  "evidence": [
   "Caption-editor UI and the waveform + CUT/SPEED/LOUD/PEAK knob panel are drawn interface mocks (flat vector, 'ElevenLabs' pill, Instagram loudness dial at -20) - not a real app screen recording: no OS chrome, no cursor, keyboard/dials are illustrations.",
   "Two distinct steps share this shot: step 3 word captions (~34-38.5s) then step 4 voice+SFX (~38.5-41.5s), joined by a whip-pan - the tool merged them.",
   "Avatar pose swaps only; no deformation."
  ],
  "description": "Steps 3-4/6 captions + audio (34.1-41.5s): first 'WORD CAPTIONS' - a caption-editor mock with a purple audio waveform ('Prathi word ki time chesina keyword cheppakamunde'); whip-pan to 'VOICE + SFX' - a waveform card with CUT / SPEED / LOUD / PEAK knobs, an ElevenLabs pill and an Instagram loudness dial at -20 ('ElevenLabs voice, sound effects, Instagram ki set chesina loudness').",
  "embedded_assets": [],
  "split_suggestion": {"cuts": [38.5], "labels": ["anim_2d", "anim_2d"], "note": "One continuous avatar scene but two different graphic cards: step 3 word-captions editor (~34-38.5s) whip-pans into step 4 voice+SFX knob panel (~38.5-41.5s)."},
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, dark caption-editor window with purple waveform, bold text 'WORD CAPTIONS', cartoon bearded avatar bottom, small checklist card",
   "video_prompt": "The caption editor slides in, then whip-pans to a knob panel (CUT, SPEED, LOUD, PEAK) with a waveform on top",
   "video_prompt_en": "The caption editor slides in, then whip-pans to a knob panel (CUT, SPEED, LOUD, PEAK) with a waveform on top"
  }
 },
 "shot_008": {
  "label_probs": {"anim_2d": 0.55, "code_render": 0.45},
  "image_source": "graphic",
  "evidence": [
   "Phone mockup with a dashed green safe-zone frame and callout tags ('top bar x', 'buttons x', 'caption x', 'nothing covered') is a drawn diagram, not a real phone screen.",
   "'SAFE' rubber stamp slams in at the end; avatar pose swaps; flat cream background throughout."
  ],
  "description": "Step 5/6 safe zone (41.5-44.7s): 'Instagram buttons, caption emi cover cheyyakunda safe-zone check' - a phone mockup inside a dashed safe-zone frame with callouts for top bar, buttons and caption, ending on a 'nothing covered' tag and a 'SAFE' stamp.",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, smartphone mockup inside a dashed green safe-zone rectangle, small callout tags 'top bar', 'buttons', 'caption', bold text 'SAFE ZONE', cartoon bearded avatar bottom",
   "video_prompt": "Callout tags pop in one by one around the phone, then a 'SAFE' stamp slams onto the frame",
   "video_prompt_en": "Callout tags pop in one by one around the phone, then a 'SAFE' stamp slams onto the frame"
  }
 },
 "shot_009": {
  "label_probs": {"anim_2d": 0.50, "code_render": 0.50},
  "image_source": "graphic",
  "evidence": [
   "Filmstrip graphic with tiny frame thumbnails, an eye icon, a phone icon and a score pill counting 3.8 -> 7.5 are all flat vector drawings.",
   "'weak moments fix' and 'zoom kick' / 'whip pan' annotation tags are vector labels.",
   "Avatar pose swaps (thinking -> hands on cheeks -> pointing); no flicker or deformation."
  ],
  "description": "Step 6/6 self check (44.7-48.5s): 'Inka reel nenu choose mundu, Claude frames check chesi weak moments fix chestundi' - a filmstrip of frame thumbnails with a score pill climbing 3.8/10 to 7.5/10, an eye icon, and 'whip pan' / 'zoom kick' fix tags; avatar reacts with hands on cheeks.",
  "embedded_assets": [],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, black filmstrip with small frame thumbnails, score pill reading '3.8/10', eye icon, bold text 'SELF CHECK', cartoon bearded avatar bottom",
   "video_prompt": "The score pill ticks up from 3.8 to 7.5, fix tags pop onto the filmstrip, the avatar puts hands on cheeks",
   "video_prompt_en": "The score pill ticks up from 3.8 to 7.5, fix tags pop onto the filmstrip, the avatar puts hands on cheeks"
  }
 },
 "shot_010": {
  "label_probs": {"static_hold": 0.60, "code_render": 0.40},
  "image_source": "graphic",
  "evidence": [
   "Four frames, 0.133s, 100% pixel-identical black frames - a hard black flash used as a transition beat, not a shot with content.",
   "Tool measured 100% flat colour blocks, 1 colour in palette."
  ],
  "description": "Black flash transition (48.5-48.63s): a 4-frame black cut separating the self-check step from the 'one line' Claude Code beat - a hard beat, not a scene.",
  "embedded_assets": [],
  "replication": {"image_prompt": "", "video_prompt": "", "video_prompt_en": ""}
 },
 "shot_011": {
  "label_probs": {"code_render": 0.60, "screen_capture": 0.20, "anim_2d": 0.20},
  "image_source": "graphic",
  "evidence": [
   "The Claude Code terminal is a designed mock: dark window with 'make a reel about my system' prompt and a script/voice/animation/render checklist ticking 'done', sitting above a drawn keyboard - a keyboard drawn in flat vector is not a screen recording.",
   "Opens with a halftone dot-grid wipe (visible in the first frame) - a graphic transition, not a screen capture artefact.",
   "Avatar pose swaps (arms raised in celebration); flat cream background."
  ],
  "description": "One line (48.63-52.53s): halftone dot wipe into '// 13 - one line' - a Claude Code terminal mock ('script, voice, animation, render, motham' - everything from one line) with the checklist ticking done above a drawn keyboard; avatar celebrates with both arms up.",
  "embedded_assets": [
   {"kind": "screenshot", "is_real_material": False, "what": "Stylised Claude Code terminal mock (designed graphic, not a real screen recording)"}
  ],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, dark code-editor window with a checklist (script, voice, animation, render) ticking done, a flat drawn keyboard below it, bold text 'ONE LINE', cartoon bearded avatar celebrating",
   "video_prompt": "Checklist rows tick 'done' one by one, the avatar raises both arms",
   "video_prompt_en": "Checklist rows tick 'done' one by one, the avatar raises both arms"
  }
 },
 "shot_012": {
  "label_probs": {"anim_2d": 0.50, "screen_capture": 0.30, "code_render": 0.20},
  "image_source": "screenshot",
  "evidence": [
   "Same real Instagram reel screenshots as shot_001 (the '@dan.ai.telugu - how I make reels' reel card), now with a second views card counting 148K -> 189K -> 193K and a '193K -> 2L' stamp.",
   "Avatar and cream background are the same flat vector art; 'SAME SYSTEM' keyword is vector type."
  ],
  "description": "Proof, repeated (52.53-55.47s): 'Ide system tho na reel 2 lakh views ki veltondi' - the same reel screenshots return with the views counter climbing 148K to 189K to 193K, ending on a '193K -> 2L' stamp; avatar celebrates.",
  "embedded_assets": [
   {"kind": "screenshot", "is_real_material": True, "what": "Instagram reel screenshots of @dan.ai.telugu (views 148K/189K/193K)"}
  ],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: warm cream background, two dark Instagram reel screenshots, a views card counting up, bold text 'SAME SYSTEM', cartoon bearded avatar celebrating below",
   "video_prompt": "The views counter ticks 148K to 189K to 193K, a '193K to 2L' stamp slams in",
   "video_prompt_en": "The views counter ticks 148K to 189K to 193K, a '193K to 2L' stamp slams in"
  }
 },
 "shot_013": {
  "label_probs": {"code_render": 0.70, "anim_2d": 0.30},
  "image_source": "graphic",
  "evidence": [
   "Full-frame flat purple background (#8B7CFF-ish) - a solid vector colour field, 30% axis-aligned edges, 66 colours in palette; no photographic texture.",
   "S-K-I-L-L letter tiles, the comments mock (three 'SKILL' comments) and the dan.ai.telugu follow card (Follow -> Following toggle with cursor) are all drawn UI mocks.",
   "Avatar is the same flat vector character, small, bottom-left."
  ],
  "description": "CTA end card (55.47-61.7s): purple stage - 'Ee system kavala? COMMENT SKILL' with S-K-I-L-L letter tiles popping in and a comments mock filling with 'SKILL' comments; then 'Inka ilaanti AI tips kosam Dan AI Telugu ni follow cheyyandi' - a follow card for dan.ai.telugu ('Explore AI with rare skills') with the Follow button flipping to Following.",
  "embedded_assets": [
   {"kind": "logo", "is_real_material": False, "what": "dan.ai.telugu profile avatar in the follow card (small circular avatar image)"}
  ],
  "replication": {
   "image_prompt": "Flat 2D vector illustration, 9:16: solid purple background, large bold text 'COMMENT SKILL', five cream letter tiles spelling S-K-I-L-L, a dark comments panel, cartoon bearded avatar bottom-left, small checklist card",
   "video_prompt": "Letter tiles S-K-I-L-L pop in one by one, comments fill with the word SKILL, then the scene slides to a white follow card whose Follow button flips to Following",
   "video_prompt_en": "Letter tiles S-K-I-L-L pop in one by one, comments fill with the word SKILL, then the scene slides to a white follow card whose Follow button flips to Following"
  }
 },
}

for s in ans["shots"]:
    sid = s["id"]
    d = SHOTS[sid]
    s["label_probs"] = d["label_probs"]
    s["image_source"] = d["image_source"]
    s["evidence"] = d["evidence"]
    s["description"] = d["description"]
    s["embedded_assets"] = d["embedded_assets"]
    s["replication"] = d["replication"]
    if "split_suggestion" in d:
        s["split_suggestion"] = d["split_suggestion"]

ans["by"] = "spideyyy-agent"

ans["cast"] = {
 "style": "Flat 2D vector motion graphics on a warm cream background with purple/blue accents: one consistent cartoon avatar host, bold black keyword typography with blue/purple highlights, a persistent 'THE SYSTEM - CARD No. 0002' checklist, and drawn UI-mock cards (never a real camera, never 3D).",
 "characters": [
  {"id": "A", "name": "Dan (avatar host)", "kind": "cartoon",
   "look": "Flat vector cartoon man: curly black hair, full black beard and moustache, thick black outline, grey-brown hooded sweatshirt; identical line art in every shot, poses swap discretely (pointing, hands on cheeks, thumbs up, arms raised).",
   "role": "Host / narrator stand-in for the faceless creator; present bottom-centre in every shot.",
   "voice": "Male voice, Indian English with Telugu code-mix, f0 median ~163 Hz; the video itself says the voice is ElevenLabs TTS, so almost certainly AI voice, not the creator speaking.",
   "shots": [1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13]}
 ],
 "scenes": [
  {"id": "S1", "where": "Cream vector stage (no real location)", "when": "whole video",
   "look": "Flat warm-cream background, faint radial rays, no perspective, no shadows except a soft drop shadow under the avatar; top caption line + giant keyword + graphic card + avatar + checklist card layout repeats every beat.",
   "shots": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]},
  {"id": "S2", "where": "Purple CTA stage", "when": "55.5-61.7s",
   "look": "Solid flat purple background, S-K-I-L-L letter tiles, comments mock, white follow card.",
   "shots": [13]}
 ],
 "props": [
  {"name": "THE SYSTEM - CARD No. 0002 checklist", "note": "Persistent small card bottom-right listing hook patterns / zoom-whip-bounce / word captions / voice+sfx / safe zone / self check; present in shots 2-13.", "shots": [2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13]},
  {"name": "Instagram insights/reel screenshots (@dan.ai.telugu)", "note": "Real screenshots: reel insights 145K-193K views, reel cards. The only real material in the video.", "shots": [1, 12]},
  {"name": "Claude Code terminal mock", "note": "Drawn dark editor window, 'make a reel about my system' prompt, script/voice/animation/render checklist.", "shots": [11]},
  {"name": "dan.ai.telugu follow card", "note": "Drawn profile card, 'Explore AI with rare skills', Follow -> Following toggle.", "shots": [13]}
 ]
}

ans["aspects"] = {
 "camera": {"setups": "No real camera. All movement is digital: slide-ins, whip-pans, zooms and Ken Burns on flat artwork inside a motion-graphics editor.", "gear_guess": "No camera; built in a motion-graphics editor (After Effects / CapCut-style) from illustrated assets plus real Instagram screenshots."},
 "lighting": {"lighting_overall": "No real lighting: flat vector illustration with even fill, no key/fill/rim, no shadows except a soft drawn drop shadow under the avatar."},
 "grade": {"grade_overall": "Warm cream base (#E8E2D4-ish), low saturation, neutral contrast; purple (#7B61FF-ish) and blue accents; final 6s switch to a solid flat purple stage."},
 "editing": {"editing": "Beat-driven, not cut-driven: 13 tool shots over 61.7s (11.7 cuts/min, 4.75s average) but the real pace is a visual change every ~1-1.5s (the video's own rule card says 'nothing still > 1.2s'): keyword swaps, card slide-ins, counter ticks, stamp slams and whip transitions. Structure is 16 numbered beats //01-//16: hook/proof, system promise, early-days, scarcity, slop-vs-mine, 6 steps, one-line, proof repeat, CTA."},
 "format": {"format": "9:16 vertical, 720x1280, 30fps, 61.7s, H.264."}
}

# packaging: sticker_01 is picture content, not an overlay
ans["packaging"]["stickers"] = [
 {"id": "sticker_01", "is_overlay": False, "what": "Close-up crop of the avatar's chin and raised hand during a zoom at 15.4-16.2s - part of the picture, not a pasted sticker/GIF."}
]

# packaging text: copy tool kinds, but reclassify the persistent checklist-card
# lines (printed on the SYSTEM CARD prop) from subtitle/label to scene.
CHECK = ("hook patterns", "hookpatterns", "zoom", "whip", "bounce", "word captions",
         "wordcaptions", "voice+sfx", "voice + sfx", "safe zone", "safezone",
         "self check", "selfcheck", "THE SYSTEM", "No.0002", "No. 0002", "No.0882", "No.8002")
tool_text = {t["id"]: t for t in tasks["packaging"]["text"]}
for item in ans["packaging"]["text"]:
    tid = item["id"]
    if tid in tool_text:
        kind = tool_text[tid]["kind"]
        txt = tool_text[tid]["text"].lower()
        if any(c.lower() in txt for c in CHECK):
            kind = "scene"
        item["kind"] = kind
    else:
        item["kind"] = "subtitle"
ans["packaging"]["missed"] = []

json.dump(ans, open(f"{OUT}/review_answers.json", "w"), ensure_ascii=False, indent=1)
print("wrote review_answers.json")
for s in ans["shots"]:
    print(s["id"], sum(s["label_probs"].values()), s["label_probs"])
