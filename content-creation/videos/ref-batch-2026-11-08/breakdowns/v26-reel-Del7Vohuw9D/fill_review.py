"""Fill review_answers.json for v26 (EarnEdits germ-theory reel) from direct frame review.
Run: python3 fill_review.py  (from the breakdown dir or anywhere; paths absolute)
"""
import json, re

OUT = "/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v26-reel-Del7Vohuw9D"
p = f"{OUT}/review_answers.json"
a = json.load(open(p))

SHOTS = {
 "shot_001": dict(
  probs={"live_action": 0.45, "cg_3d": 0.30, "ai_video": 0.25},
  src="unknown",
  ev=["Facade windows repeat identically: same room interior in every lit window, perfectly symmetrical building, no people visible",
      "Tool pixel evidence argues live action (noise sigma 1.75, temporal noise 1.32, sensor noise present) so the call is split — to confirm whether this is a 3D render, AI video or a real building shot",
      "Halftone dot texture overlays the whole frame (post effect, present across the entire reel)"],
  desc="Night push-in on a red-lit hospital exterior: glowing red-cross sign, red windows, an ambulance passes at the bottom. Narration hook: 'Doctors were unknowingly killing their own patients.'",
  assets=[{"kind": "ai_image", "description": "Hospital exterior at night, red-lit windows, red cross sign", "is_real_material": False}],
  img="Night exterior of a hospital, all windows glowing red, large red cross sign on the roof, ambulance in the foreground, dark stormy sky, halftone print texture, cinematic push-in",
  vid="Slow push-in on a red-lit hospital building at night, windows glowing red, ambulance driving past in the foreground",
  asp=dict(framing={"shot_size": "wide", "camera_angle": "low angle", "composition": "building centred, cross sign top-centre"},
           camera={"camera_support": "moving camera", "lens": "wide", "speed": "slow push-in"},
           lighting={"location": "exterior night", "key_light": "red practical glow from windows", "light_quality": "hard", "fill_light": "none", "rim_light": "red rim on roofline", "catchlight": "", "practicals": "red cross sign, lit windows", "color_temp": "cool with red practicals", "lighting_setup": "coloured ambient light"},
           grade={"color_grade": "dark, desaturated blues with saturated red practicals; halftone dot overlay"})),
 "shot_002": dict(
  probs={"live_action": 0.50, "still_motion": 0.35, "ai_video": 0.15},
  src="photo",
  ev=["OR shot looks like real stock: plausible monitor UI, natural gloved hands, surgical lamp glare",
      "Semmelweis portrait is a painted historical portrait (flat painterly skin, red backdrop card) — a still, not footage",
      "Sky and green field are a still photo revealed by a circular iris wipe; only the wipe moves"],
  desc="Camera pushes into one lit hospital window to a surgeon operating, then a blue circular iris wipe opens onto a bright sky over a green field, with Semmelweis's painted portrait on a red card. Kinetic line begins: '...discovered a simple habit that could save lives.'",
  assets=[{"kind": "real_footage", "description": "Surgeon operating in an OR, monitors, green scrubs", "is_real_material": True},
          {"kind": "photo", "description": "Painted portrait of Ignaz Semmelweis on a red card", "is_real_material": True},
          {"kind": "photo", "description": "Blue sky over green field (still)", "is_real_material": True}],
  img="Surgeon in green scrubs operating under bright surgical lamps, monitors behind; then a painted portrait of a bearded 19th-century man on a red card floating over a bright blue sky and green field",
  vid="Push into a hospital window to reveal a surgeon operating, then a circular iris wipe opens to a bright sky with a portrait card",
  asp=dict(framing={"shot_size": "medium close-up", "camera_angle": "eye level", "composition": "surgeon left-centre; portrait card centred over sky"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "push-in then iris wipe"},
           lighting={"location": "OR then bright daylight stage", "key_light": "surgical lamps then sun", "light_quality": "hard in OR, soft on sky stage", "fill_light": "monitor glow", "rim_light": "", "catchlight": "", "practicals": "OR monitors", "color_temp": "cool in OR, bright daylight on sky", "lighting_setup": "high key on the sky stage"},
           grade={"color_grade": "cool OR grade cutting to oversaturated blue sky / green field; halftone overlay"})),
 "shot_003": dict(
  probs={"ai_video": 0.40, "still_motion": 0.25, "live_action": 0.25, "cg_3d": 0.10},
  src="ai_image",
  ev=["Waxy over-smooth skin, stiff raised-hand pose, background anatomical posters slightly garbled",
      "Figure barely moves — only a slow push-in — reads as a still portrait animated with Ken Burns",
      "Cannot confirm real costumed actor vs AI-generated figure from pixels alone — to confirm"],
  desc="Full-body Semmelweis in a 19th-century study raises his open hand; a torn-paper black label reads 'Ignaz Semmelweis' in red serif. Narration names him.",
  assets=[{"kind": "ai_image", "description": "Full-body Semmelweis figure in a study, hand raised", "is_real_material": False}],
  img="Bearded 19th-century man in a long black coat standing in a wood-panelled study with anatomical posters, right hand raised open-palm, torn black paper label with red serif text",
  vid="Slow push-in on a standing 19th-century doctor raising his open hand in a study",
  asp=dict(framing={"shot_size": "full shot", "camera_angle": "eye level", "composition": "figure centred, label lower-centre"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "slow push-in"},
           lighting={"location": "interior study", "key_light": "soft window light from the left", "light_quality": "soft", "fill_light": "warm bounce", "rim_light": "", "catchlight": "", "practicals": "window, desk lamp", "color_temp": "warm interior", "lighting_setup": "three-quarter key + fill"},
           grade={"color_grade": "warm browns, soft contrast; halftone overlay"})),
 "shot_004": dict(
  probs={"still_motion": 0.45, "code_render": 0.25, "ai_video": 0.15, "live_action": 0.15},
  src="photo",
  ev=["Grid paper, tape and photo card are flat graphic layers sliding as rigid cards",
      "'1840s' is large black serif italic type laid on the paper",
      "The B&W group photo of women is soft/blurred — real historical photo vs AI vintage-style image undecidable at this resolution (to confirm)"],
  desc="'1840s' in big serif italic on graph paper; a taped vintage photo card of mothers in a maternity ward slides in. Narration sets the time and the victims: women dying of childbirth fever.",
  assets=[{"kind": "photo", "description": "Vintage B&W group photo of women in 1840s dress (maternity ward)", "is_real_material": True},
          {"kind": "ai_image", "description": "Graph-paper desk background with tape strips (graphic layer)", "is_real_material": False}],
  img="Graph paper background with a large black serif '1840s' and a taped vintage black-and-white photo card of a group of women in 1840s dresses",
  vid="A vintage photo card slides onto a graph-paper desk under a large '1840s' title",
  asp=dict(framing={"shot_size": "close-up of paper desk", "camera_angle": "top-down", "composition": "photo card diagonal, title left"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "slow pan across the desk"},
           lighting={"location": "paper desk stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "neutral", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "paper white with grey grid, B&W photo; halftone overlay"})),
 "shot_005": dict(
  probs={"code_render": 0.50, "still_motion": 0.30, "live_action": 0.20},
  src="graphic",
  ev=["The chart is a designed blackboard-style graphic (axes 'Women Deaths' / 'Years' 1846-1854) taped over the photo card",
      "Camera pans across it as a rigid layer; the red curve starts drawing itself"],
  desc="An old chart card slides over the photo card; axes read 'Women Deaths' vs 'Years' 1846-1854. The red curve begins to draw itself from 1846.",
  assets=[{"kind": "ai_image", "description": "Black chart card: 'Women Deaths' vs 'Years' 1846-1860, red curve", "is_real_material": False}],
  img="Old black chart card taped onto graph paper, white axes labelled Women Deaths and Years 1846 to 1860, a thin red line starting to rise from the left",
  vid="Camera pans across a vintage chart card as a red line begins drawing itself upward",
  asp=dict(framing={"shot_size": "close-up of chart card", "camera_angle": "top-down", "composition": "chart fills frame, tape at corners"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "slow pan right"},
           lighting={"location": "paper desk stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "neutral", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "black chart, white axes, red line; halftone overlay"})),
 "shot_006": dict(
  probs={"code_render": 0.55, "still_motion": 0.25, "live_action": 0.20},
  src="graphic",
  ev=["The red line draws itself upward and steepens while the camera tracks along it — a classic animated line-chart",
      "Axes continue to 1860; the curve accelerates, which is the visual argument (deaths rising)"],
  desc="The red deaths curve climbs and accelerates across 1850-1860 as the camera tracks along it, while the narration explains doctors went from autopsies to patients without washing their hands.",
  assets=[{"kind": "ai_image", "description": "Same black chart card, red curve rising steeply to 1860", "is_real_material": False}],
  img="Close tracking view of a black chart where a red line curves steeply upward across the years 1850 to 1860",
  vid="Camera tracks along a red line chart as the line draws itself upward and steepens",
  asp=dict(framing={"shot_size": "close-up of chart", "camera_angle": "top-down", "composition": "red curve diagonal across frame"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "tracking along the curve"},
           lighting={"location": "paper desk stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "neutral", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "black chart, red line; halftone overlay"})),
 "shot_007": dict(
  probs={"ai_video": 0.50, "live_action": 0.30, "cg_3d": 0.20},
  src="ai_image",
  ev=["Empty gradient grey-blue void — no real location, no skirting, no ceiling",
      "Doors are flat graphic signs ('Autopsy Room', 'Patient Room') sliding past like a side-scroller",
      "Walk cycle is floaty with motion-blurred legs and a stiff torso; no contact shadow matching a real floor"],
  desc="A doctor in a white coat walks left-to-right in profile past the 'Autopsy Room' door, crosses empty space, and enters the 'Patient Room' door. The cause is shown, not told: autopsy to patient, no handwashing in between.",
  assets=[{"kind": "ai_image", "description": "Doctor in white coat walking in profile past two labelled doors in an empty void", "is_real_material": False}],
  img="A doctor in a white coat walking in profile across an empty pale blue-grey void, passing a wooden door labelled Autopsy Room, then another labelled Patient Room, flat side-scroller staging",
  vid="A doctor walks left to right in profile past an Autopsy Room door, then enters a Patient Room door, in an empty studio void",
  asp=dict(framing={"shot_size": "full shot", "camera_angle": "profile / side view", "composition": "walker centred, doors slide past behind"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "lateral tracking at walking pace"},
           lighting={"location": "empty studio void", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "cool", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "pale blue-grey void, white coat, brown doors; halftone overlay"})),
 "shot_008": dict(
  probs={"live_action": 0.40, "code_render": 0.30, "cg_3d": 0.20, "still_motion": 0.10},
  src="photo",
  ev=["UNDER-SEGMENTED: this tool shot holds 4 real scenes — handwash POV, green plunge chart, clipboard rejection, newspaper vindication. Recommend splitting at ~25.5 / ~26.5 / ~27.5s",
      "Hands at a modern sink have real skin texture and water, with a 'HAND DISINFECTANT' bottle — real stock footage",
      "Green plunge chart and 'THE DEATH RATE DROPPED DRAMATICALLY' are typewriter-style graphic type; clipboard 'DOCTORS REJECTED HIS IDEA.' is a designed card",
      "Newspaper is a fictional designed front page ('The Daily Chronicle', Apr 12 1885, yellow-highlighted headline, stock microbe SEM photo) with a real stethoscope and a thermometer reading 37.0C as props",
      "Red microbes at 32.4s are glossy 3D models inside a circular iris"],
  desc="Four beats in one tool shot: (1) POV hands washing at a modern sink; (2) green curve plunges with 'THE DEATH RATE DROPPED DRAMATICALLY'; (3) clipboard on wood: 'DOCTORS REJECTED HIS IDEA.'; (4) newspaper on red fabric with stethoscope and thermometer: 'Scientific evidence confirms microbes cause disease'.",
  assets=[{"kind": "real_footage", "description": "POV hands washing at a sink, hand disinfectant bottle", "is_real_material": True},
          {"kind": "ai_image", "description": "Fictional newspaper front page 'The Daily Chronicle', Apr 12 1885, yellow-highlighted headline", "is_real_material": False},
          {"kind": "ai_image", "description": "Clipboard card 'DOCTORS REJECTED HIS IDEA.' on wood desk", "is_real_material": False},
          {"kind": "ai_image", "description": "Glossy red 3D microbe models in a circular microscope view", "is_real_material": False}],
  img="POV hands washing under a tap with a hand disinfectant bottle; then a green line plunging down a black chart; then a clipboard reading DOCTORS REJECTED HIS IDEA; then a vintage newspaper front page with a yellow-highlighted headline, stethoscope and thermometer on red fabric",
  vid="Hands wash at a sink, a green chart line plunges, a clipboard card reads DOCTORS REJECTED HIS IDEA, then a newspaper front page slides in with a stethoscope and thermometer",
  asp=dict(framing={"shot_size": "close-up", "camera_angle": "top-down on sink and newspaper, eye level on clipboard", "composition": "each beat fills the frame in turn"},
           camera={"camera_support": "moving camera", "lens": "normal", "speed": "iris wipes between beats"},
           lighting={"location": "sink / desk / red fabric stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "tap, stethoscope", "color_temp": "neutral to warm on red fabric", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "white sink, green plunge, red fabric, black newspaper type; halftone overlay"})),
 "shot_009": dict(
  probs={"cg_3d": 0.45, "live_action": 0.30, "ai_video": 0.25},
  src="graphic",
  ev=["Red microbes are glossy 3D virus/bacterium models with depth-of-field blur inside a circular microscope iris",
      "Then a hard cut to a white spotlight cone on grid paper with a real open hand rising from the bottom and small italic serif words appearing one by one ('that / could / ...')"],
  desc="Microscope view of red 3D microbes, then a single open hand rises into a spotlight cone on grid paper as the moral lands: 'He didn't know about bacteria, but he discovered that clean hands could save lives.'",
  assets=[{"kind": "ai_image", "description": "Glossy red 3D microbe models (virus, rod bacteria) in a microscope circle", "is_real_material": False},
          {"kind": "real_footage", "description": "Open hand rising into a spotlight cone on grid paper", "is_real_material": True}],
  img="Red 3D microbes floating in a circular microscope view; then a single open hand rising from below into a cone of white spotlight on graph paper",
  vid="Microbes drift in a red microscope circle, then a hand rises into a spotlight as small italic words appear one by one",
  asp=dict(framing={"shot_size": "close-up", "camera_angle": "top-down on paper", "composition": "hand bottom-centre under a spotlight cone"},
           camera={"camera_support": "fixed camera", "lens": "normal", "speed": "hand rises slowly"},
           lighting={"location": "paper stage", "key_light": "hard spotlight cone from above", "light_quality": "hard", "fill_light": "none", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "cool white", "lighting_setup": "single hard spotlight"},
           grade={"color_grade": "black surround, red microbes, then white paper with a hard light cone; halftone overlay"})),
 "shot_010": dict(
  probs={"code_render": 0.60, "static_hold": 0.20, "live_action": 0.20},
  src="graphic",
  ev=["0.4s flash frame — near-white paper with a single small red word 'THE' mid-animation; a transition frame into the outro title, not a scene"],
  desc="Flash/transition frame into the outro: white paper, one small red word 'THE' appearing.",
  assets=[{"kind": "ai_image", "description": "White paper texture with single red word 'THE' (outro title mid-animation)", "is_real_material": False}],
  img="Plain white paper texture with a single small red word THE in the centre",
  vid="A 0.4 second white flash frame with one red word appearing",
  asp=dict(framing={"shot_size": "full frame text", "camera_angle": "top-down", "composition": "single word centred"},
           camera={"camera_support": "fixed camera", "lens": "normal", "speed": "static"},
           lighting={"location": "paper stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "", "color_temp": "neutral", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "white paper; halftone overlay"})),
 "shot_011": dict(
  probs={"code_render": 0.40, "cg_3d": 0.30, "live_action": 0.20, "screen_capture": 0.10},
  src="graphic",
  ev=["'THE EDITORS MAKING WORK LIKE THIS' is kinetic red/black type on white paper texture, words appearing one by one",
      "The laptop on a desk is a clean product render: flat brown texture, weak contact shadow, screen shows designed EarnEdits.com UI ('7 Categories - 7 different Styles', Before/After, timeline, search bar typing 'EarnEdits.com') — a graphic, not a real screen recording"],
  desc="Outro title in red/black kinetic type, then a laptop product pitch for EarnEdits.com: category grid, Before/After edit, timeline UI, search bar typing 'EarnEdits.com'. Narration: 'The editors making work like this started with a project file from earnedits.com.'",
  assets=[{"kind": "ai_image", "description": "Laptop on a desk showing EarnEdits.com UI (category grid, Before/After, timeline)", "is_real_material": False},
          {"kind": "screenshot", "description": "EarnEdits.com website UI inside the laptop screen (designed graphic)", "is_real_material": False}],
  img="A laptop on a brown desk showing a dark website with a category grid and a Before/After photo edit, with a blue search bar above it reading EarnEdits.com",
  vid="Kinetic title text, then a laptop on a desk showing the EarnEdits.com website while a search bar types the URL",
  asp=dict(framing={"shot_size": "medium", "camera_angle": "eye level", "composition": "laptop centred on desk, search bar above"},
           camera={"camera_support": "fixed camera", "lens": "normal", "speed": "static with screen content changing"},
           lighting={"location": "desk stage", "key_light": "soft frontal", "light_quality": "soft", "fill_light": "even", "rim_light": "", "catchlight": "", "practicals": "laptop screen glow", "color_temp": "neutral", "lighting_setup": "soft frontal light (flat light)"},
           grade={"color_grade": "white paper, brown desk, dark laptop screen with green accents; halftone overlay"})),
}

for s in a["shots"]:
    d = SHOTS[s["id"]]
    s["label_probs"] = d["probs"]
    s["image_source"] = d["src"]
    s["evidence"] = d["ev"]
    s["description"] = d["desc"]
    s["embedded_assets"] = d["assets"]
    s["ai_edits"] = []
    s["replication"] = {"image_prompt": d["img"], "video_prompt": d["vid"], "video_prompt_en": d["vid"]}
    s["aspects"] = d["asp"]

a["by"] = "spideyyy-agent"
a["aspects"] = {
 "camera": {"setups": "6 set-ups: (1) hospital exterior night, (2) OR, (3) sky-field portrait stage, (4) graph-paper desk (photo + chart cards), (5) corridor void with doors, (6) sink / newspaper / microscope / spotlight hand, (7) laptop desk. Everything is composited on two recurring stages: the graph-paper desk and a flat void.",
            "gear_guess": "To confirm — mixed stock footage, AI-generated figures, 3D microbes and template graphics; no camera metadata survives. 24fps source upconverted to 30fps (period-2 sharpness oscillation, no duplicate frames)."},
 "lighting": {"lighting_overall": "Cool daylight key throughout. Red practical glow in the hospital opening; hard spotlight cone in the closing moral; flat soft light on the paper-desk scenes."},
 "grade": {"grade_overall": "Halftone dot texture overlay on everything (print/comic grain). Colour story: red (danger) -> bright blue/green sky-field (hope) -> black/red chart (evidence) -> green plunge (result) -> red newspaper/microbes (vindication) -> white (moral + CTA)."},
 "editing": {"editing": "11 tool shots but ~15 real scenes: shot_008 holds 4 scenes (handwash, green plunge, clipboard, newspaper) and wipes/irises hide cuts elsewhere. Real pace ~22 cuts/min, ~2.7s average scene. Transitions are circular iris wipes between acts, not hard cuts. Every beat lands on one narration sentence; kinetic type slides in word by word and SFX pops land on text entrances."},
 "format": {"format": "9:16 vertical, 1080x1920, 30fps, 40.9s. Faceless. Single female narrator throughout (Whisper transcript, 16 lines). No on-screen presenter. Ends with a product CTA for EarnEdits.com — the story IS the portfolio demo."},
}
a["cast"] = {
 "style": "Faceless historical explainer, narrator-led. The hero is a historical figure shown as a painted portrait plus a full-body AI/costumed figure; every other human is hands, a walking silhouette or a vintage photo.",
 "characters": [
  {"id": "A", "name": "Ignaz Semmelweis", "kind": "person", "look": "Bald, bearded, long black 19th-century coat; painted portrait on a red card, then a full-body figure in a study", "role": "Hero — the doctor who discovered hand disinfection", "voice": "Female narrator speaks for him; he never speaks on camera", "shots": ["shot_002", "shot_003"]},
  {"id": "B", "name": "Surgeon", "kind": "person", "look": "Green scrubs, cap, mask, gloved hands over a patient", "role": "Opening image — modern surgery, the world Semmelweis changed", "voice": "", "shots": ["shot_002"]},
  {"id": "C", "name": "Walking doctor", "kind": "person", "look": "White coat, dark trousers, profile walk, motion-blurred legs", "role": "The cause, staged: walks from the Autopsy Room to the Patient Room without washing his hands", "voice": "", "shots": ["shot_007"]},
  {"id": "D", "name": "Narrator", "kind": "person", "look": "Voice only, never seen", "role": "Female narrator, entire story in 16 short sentences, one per beat", "voice": "Female, F0 median 234.6 Hz (tool audio forensics); calm, documentary tone", "shots": ["shot_001", "shot_002", "shot_003", "shot_004", "shot_005", "shot_006", "shot_007", "shot_008", "shot_009", "shot_010", "shot_011"]},
 ],
 "scenes": [
  {"id": "S1", "where": "Hospital exterior, night", "when": "Present day (opening)", "look": "Red-lit windows, red cross sign, ambulance", "shots": ["shot_001"]},
  {"id": "S2", "where": "Operating room", "when": "Present day", "look": "Green scrubs, monitors, surgical lamps", "shots": ["shot_002"]},
  {"id": "S3", "where": "Sky over a green field (graphic stage)", "when": "Timeless", "look": "Bright blue sky, green grass, portrait card", "shots": ["shot_002"]},
  {"id": "S4", "where": "Graph-paper desk", "when": "1840s (the story's past)", "look": "White grid paper, tape, vintage photo card, black chart card", "shots": ["shot_004", "shot_005", "shot_006"]},
  {"id": "S5", "where": "Empty corridor void with two doors", "when": "1840s", "look": "Pale blue-grey void, wooden doors labelled Autopsy Room / Patient Room", "shots": ["shot_007"]},
  {"id": "S6", "where": "Modern sink; wood desk; red fabric", "when": "1840s result / present-day proof", "look": "White sink, clipboard, newspaper with stethoscope and thermometer", "shots": ["shot_008"]},
  {"id": "S7", "where": "Microscope view, then spotlight on paper", "when": "Timeless (moral)", "look": "Red 3D microbes, then a white light cone and one open hand", "shots": ["shot_009"]},
  {"id": "S8", "where": "Laptop on a desk", "when": "Present day (CTA)", "look": "Brown desk, laptop showing EarnEdits.com", "shots": ["shot_011"]},
 ],
 "props": [
  {"name": "Red-cross hospital sign", "note": "Opening image; red = danger code for the whole reel", "shots": ["shot_001"]},
  {"name": "Semmelweis painted portrait on red card", "note": "Hero introduction; portrait is a historical painting, not a photo", "shots": ["shot_002"]},
  {"name": "Vintage photo card of mothers", "note": "The victims, shown as a group — never a single face in close-up", "shots": ["shot_004"]},
  {"name": "Deaths chart (Women Deaths vs Years 1846-1860)", "note": "The evidence: red curve rises, then green curve plunges — the same chart tells both halves", "shots": ["shot_005", "shot_006", "shot_008"]},
  {"name": "Autopsy Room / Patient Room doors", "note": "Two flat door signs; the walk between them IS the explanation of the cause", "shots": ["shot_007"]},
  {"name": "Hand disinfectant bottle + sink", "note": "The solution in one shot: POV hands washing", "shots": ["shot_008"]},
  {"name": "Clipboard 'DOCTORS REJECTED HIS IDEA.'", "note": "The reversal, on a wood desk — three words, red REJECTED", "shots": ["shot_008"]},
  {"name": "The Daily Chronicle newspaper, Apr 12 1885", "note": "Fictionalised front page (dramatised date — germ theory had no single 1885 newspaper confirmation); yellow-highlighted headline, microbe SEM photo, stethoscope, thermometer 37.0C", "shots": ["shot_008"]},
  {"name": "Laptop showing EarnEdits.com", "note": "The CTA: the story itself is the portfolio demo for the editing product", "shots": ["shot_011"]},
 ],
}

# packaging text kinds: only correct/confirm the clear overlay lines, by matching timeline text
tl = json.load(open(f"{OUT}/packaging/timeline.json"))
id2text = {t.get("id"): (t.get("text") or "") for t in tl.get("text", [])}
def kind_for(txt):
    u = re.sub(r"[^A-Za-z ]", "", txt).strip().lower()
    if u in ("discovered", "at couldsave lives", "the death rate", "doctors", "rejected", "his idea"):
        return "huazi"
    if "ignaz semmelweis" in u or u == "1840s":
        return "title"
    if "habitthat" in u or "makingwork" in u:
        return "subtitle"
    if "hospital" in u or "autopsy room" in u or "patient room" in u:
        return "label"
    if "scientific evidence" in u or "the daily chronicle" in u:
        return "scene"
    return ""
for item in a["packaging"]["text"]:
    k = kind_for(id2text.get(item["id"], ""))
    if k:
        item["kind"] = k

json.dump(a, open(p, "w"), ensure_ascii=False, indent=1)
print("wrote", p)
for s in a["shots"]:
    print(s["id"], s["label_probs"], "sum=", round(sum(s["label_probs"].values()), 3))
