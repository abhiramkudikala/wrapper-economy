// Sakhi Day 1 REBUILD v4 - polished stylised uterus, built from scratch.
// Abhiram's feedback on v3 (17:07 IST Nov 11): the LABELLING was good
// (kept), but the VISUAL of the uterus was not good - the Blaus render
// reads as a gritty textbook plate. v4 rebuilds the organ from scratch as
// a polished stylised component (diagrams-v4.tsx): radial gradients, gloss,
// soft shadow, tapered gradient tubes. Same shots, same timing, same
// captions, same labels; only the organ visual changes. Stills preview
// only; do NOT render the full video yet.
// TIMINGS ARE DRAFT (v1 Kokoro timings from src/timings.ts). The Chatterbox
// VO will be faster (~55 s): re-run lock_timings.py + gen_captions.py on the
// new words.json and re-time every shot boundary BEFORE the final render.
// DO NOT render the final video on these draft timings.
import React from "react";
import {
	AbsoluteFill,
	Composition,
	Sequence,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont} from "@remotion/fonts";
import {
	BodySilhouette,
	Camera,
	Captions,
	Day2Card,
	GlossyStomach,
	GoldLabel,
	MeasuringCup,
	PlumStage,
	StatChip,
	StruckChip,
	useShotOpacity,
} from "./components";
import {
	DiagramTitle,
	FlowTube,
	HandPress,
	LeaderLabel,
	MessengerDots,
	NumberHero,
	PlainLine,
} from "./diagrams-v2";
import {PolishedUterus, SqueezeVisualV4} from "./diagrams-v4";
import {CHIPS, SHOTS, TEASE_MORPH_T} from "./timings";

await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "800",
});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "600",
});
await loadFont({
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "500",
});

export const SakhiDay01v4Composition = () => {
	return (
		<Composition
			id="SakhiDay01v4"
			component={SakhiDay01}
			durationInFrames={2009}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot, with a 12-frame (0.4s) cross-dissolve overlap.
const OVERLAP = 12;
const F = (start: number, end: number, first = false, last = false) => ({
	from: first ? Math.round(start * 30) : Math.round(start * 30) - OVERLAP,
	durationInFrames:
		Math.round(end * 30) -
		(Math.round(start * 30) - (first ? 0 : OVERLAP)) +
		(last ? 0 : OVERLAP),
});

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

const useLocal = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	return frame / fps;
};

// ONE continuous squeeze cycle for the whole video, keyed on GLOBAL
// seconds - never on shot-local time. Period 1.4 s.
const TOTAL = 2009 / 30;
const sqCycle = (gt: number, base: number, amp: number) => {
	const ph = 0.5 - 0.5 * Math.cos((gt * Math.PI * 2) / 1.4);
	return base + amp * ph;
};
// Shot-local seconds -> global video seconds (Sequence starts OVERLAP early).
const globalT = (shot: string, localS: number) =>
	SHOTS[shot].start + localS - OVERLAP / 30;

const Shot: React.FC<{
	shot: string;
	first?: boolean;
	last?: boolean;
	children: React.ReactNode;
}> = ({shot, first, last, children}) => {
	const s = SHOTS[shot];
	return (
		<Sequence {...F(s.start, s.end, first, last)}>
			<ShotFade first={first} last={last}>
				{/* Continuous camera push-in across the whole video, no reset. */}
				<Camera
					scaleFrom={1 + 0.05 * (s.start / TOTAL)}
					scaleTo={1 + 0.05 * (s.end / TOTAL)}
				>
					{children}
				</Camera>
			</ShotFade>
		</Sequence>
	);
};

const ShotFade: React.FC<{
	first?: boolean;
	last?: boolean;
	children: React.ReactNode;
}> = ({first, last, children}) => {
	const opacity = useShotOpacity(OVERLAP, first, last);
	return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

// Global chip-pop time -> shot-local frame (Sequence starts OVERLAP early).
const popLocal = (shot: string, chipT: number) =>
	Math.round((chipT - SHOTS[shot].start) * 30) + OVERLAP;

const SakhiDay01: React.FC = () => {
	return (
		<AbsoluteFill style={{background: "#1D0D17"}}>
			<PlumStage />
			{/* NOTE: public/vo_full.wav is still the v1 Kokoro VO. It is replaced
			    by the Chatterbox re-render before the final render. */}
			<Audio src={staticFile("vo_full.wav")} />
			<Audio src={staticFile("pad.wav")} volume={0.5} />

			{/* S01 - hook as a title + the organ, no burst */}
			<Shot shot="S01" first>
				<HookBurst />
				<GoldLabel text="DAY 1" top={120} left={70} />
			</Shot>

			{/* S02 - labelled cross-section, large */}
			<Shot shot="S02">
				<HeroSqueeze />
			</Shot>

			{/* S03 - stomach labelled, struck through, uterus labelled below */}
			<Shot shot="S03">
				<StomachGag />
			</Shot>

			{/* S04 - silhouette + location labels (not up here, down here) */}
			<Shot shot="S04">
				<SilhouetteRing />
			</Shot>

			{/* S05 - the fist analogy as one literal object */}
			<Shot shot="S05">
				<ClenchRelease />
			</Shot>

			{/* S06 - same labelled cross-section, lining peels off */}
			<Shot shot="S06">
				<DollyInside />
			</Shot>

			{/* S07 - three big labelled messenger dots travelling down */}
			<Shot shot="S07">
				<Flood />
			</Shot>

			{/* S08 - giant 48 HOURS + plain-word meaning */}
			<Shot shot="S08">
				<Peak />
			</Shot>

			{/* S09 - one horizontal vessel, starting to narrow */}
			<Shot shot="S09">
				<PinchStart />
			</Shot>

			{/* S10 - vessel pinched shut + giant 400 mmHg */}
			<Shot shot="S10">
				<PinchShut />
			</Shot>

			{/* S11 - vessel reopens, cells flow again */}
			<Shot shot="S11">
				<Reopen />
			</Shot>

			{/* S12 - measuring cup KEPT; chip on "30" */}
			<Shot shot="S12">
				<Measure />
			</Shot>

			{/* S13 - silhouette + hand pressing the belly */}
			<Shot shot="S13">
				<SelfCheck />
			</Shot>

			{/* S14 - silhouette at rest + validation */}
			<Shot shot="S14">
				<RestSilhouette />
			</Shot>

			{/* S15 - labelled uterus at rest */}
			<Shot shot="S15">
				<Rest />
			</Shot>

			{/* S16 - Day 2 card KEPT, morphs in from A1 */}
			<Shot shot="S16" last>
				<Tease />
			</Shot>

			<Captions />
		</AbsoluteFill>
	);
};

// S01: the hook as a title + the organ. No burst: the claim IS the hook,
// and a stranger must read it at a glance.
const HookBurst: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S01", s), 0.15, 0.5);
	return (
		<>
			<DiagramTitle text="PERIOD PAIN IS NOT STOMACH PAIN" highlight="NOT" top={470} size={72} />
			<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1180} scale={0.85} />
		</>
	);
};

// S02: the labelled cross-section, large. Title names it; labels name parts.
const HeroSqueeze: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S02", s), 0.15, 0.5);
	return (
		<>
			<DiagramTitle text="YOUR UTERUS IS A MUSCLE" top={430} size={64} />
			<PolishedUterus squeeze={sq} showLabels cx={540} cy={1080} scale={1.02} />
		</>
	);
};

// S03: glossy stomach labelled, then struck through and dismissed; the
// uterus below is labelled so the viewer sees the right organ.
const StomachGag: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S03", s);
	const sq = sqCycle(gt, 0.15, 0.45);
	// "not" in "not her stomach" lands ~5.24 s (v1 timing; re-time with new VO).
	const dismiss = clamp01((gt - 5.24) / 0.9);
	const strike = clamp01((gt - 5.24) / 0.3);
	// The chip fades out in the last 0.5 s of the shot so it never sits
	// over the S04 silhouette's head during the cross-dissolve.
	const chipOut = 1 - clamp01((s - (SHOTS.S03.end - SHOTS.S03.start - 0.5)) / 0.5);
	return (
		<>
			<DiagramTitle text="IT IS NOT YOUR STOMACH" top={430} size={64} />
			<div style={{opacity: 0.4 + 0.6 * clamp01(s / 2)}}>
				<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1450} scale={0.55} />
			</div>
			<GlossyStomach dim={dismiss} size={560} top={680} left={260} />
			<GoldLabel text="UTERUS, DOWN HERE" top={1640} left={330} size={30} />
			{gt >= 5.24 ? (
				<div style={{opacity: chipOut}}>
					<StruckChip text="STOMACH?" top={545} strike={strike} />
				</div>
			) : null}
		</>
	);
};

// S04: silhouette + location labels: the pain is not up here, it is down here.
const SilhouetteRing: React.FC = () => {
	const s = useLocal();
	const pulse = (s % 1.4) / 1.4;
	const sq = sqCycle(globalT("S04", s), 0.15, 0.4);
	return (
		<>
			<BodySilhouette ring={pulse} uterusSqueeze={sq} uterusGlow={0.6} inner={<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1210} scale={0.47} />} />
			<div style={{position: "absolute", inset: 0}}>
				<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
					<LeaderLabel x={280} y={760} tx={450} ty={880} text="NOT UP HERE" side="left" size={30} />
					<LeaderLabel x={850} y={1180} tx={640} ty={1100} text="DOWN HERE" side="right" size={30} />
				</svg>
			</div>
		</>
	);
};

// S05: the squeeze as a muscle contracting. The REAL uterus, large, with
// a pressure ring closing in and inward arrows. The title keeps the fist
// analogy in words; the visual shows the muscle itself.
const ClenchRelease: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S05", s), 0.2, 0.75);
	return (
		<>
			<DiagramTitle text="LIKE A FIST" top={430} size={72} />
			<PlainLine text="It squeezes, then lets go. Again and again." top={560} />
			<SqueezeVisualV4 squeeze={sq} />
		</>
	);
};

// S06: the SAME labelled cross-section as S02 (continuity), now with the
// lining peeling off and shedding. No dolly: the double-organ handover was
// the confusing part.
const DollyInside: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S06", s);
	const sq = sqCycle(gt, 0.2, 0.7);
	const peel = clamp01((s - 0.3) / 1.8);
	return (
		<>
			<DiagramTitle text="THE LINING PEELS OFF" top={430} size={64} />
			<PolishedUterus squeeze={sq} peel={peel} showLabels cx={540} cy={1080} scale={1.02} />
			<PlainLine text="It sheds, and leaves through the opening." top={1620} size={38} />
		</>
	);
};

// S07: three big labelled messenger dots travelling down to the uterus.
const Flood: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S07", s);
	const sq = sqCycle(gt, 0.2, 0.45);
	const progress = clamp01(s / 3.2);
	return (
		<>
			<DiagramTitle text="THE MESSENGERS ARRIVE" top={430} size={64} />
			<MessengerDots progress={progress} />
			<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1400} scale={0.8} />
		</>
	);
};

// S08: the number IS the visual. Giant 48 + plain-word meaning, uterus
// squeezing hard below. The giant number replaces the small chip.
const Peak: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S08", s);
	// Squeezes hardest at the start of the shot, then soften.
	const amp = 0.55 * (1 - 0.4 * clamp01(s / 3));
	const sq = sqCycle(gt, 0.3, amp);
	return (
		<>
			<NumberHero number="48" unit="HOURS" meaning="The peak. Day one squeezes hardest." popFrame={popLocal("S08", CHIPS["48"])} top={560} />
			<PolishedUterus squeeze={Math.min(1, sq)} showLabels={false} cx={540} cy={1420} scale={0.68} />
		</>
	);
};

// S09: one horizontal blood vessel, cells flowing, starting to narrow.
const PinchStart: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S09", s);
	const pinch = clamp01(s / 2.0) * 0.8;
	return (
		<>
			<DiagramTitle text="EACH SQUEEZE PINCHES THE BLOOD SUPPLY" top={430} size={60} />
			<FlowTube pinch={pinch} flowT={gt} top={1000} />
		</>
	);
};

// S10: vessel pinched SHUT + giant 400 mmHg with its plain-word meaning.
const PinchShut: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S10", s);
	return (
		<>
			<NumberHero number="400" unit="mmHg" meaning="How hard it squeezes. About 20 times its resting level." popFrame={popLocal("S10", CHIPS["400"])} top={470} />
			<FlowTube pinch={1} flowT={gt} top={1180} />
		</>
	);
};

// S11: the vessel reopens, cells flow again.
const Reopen: React.FC = () => {
	const s = useLocal();
	const gt = globalT("S11", s);
	const pinch = 1 - clamp01(s / 2.0);
	return (
		<>
			<DiagramTitle text="IT LETS GO" top={430} size={72} />
			<PlainLine text="The flow comes back." top={560} />
			<FlowTube pinch={pinch} flowT={gt} top={1000} />
		</>
	);
};

// S12: measuring cup KEPT; chip pops on "30"; plain line names the spoons.
const Measure: React.FC = () => {
	const s = useLocal();
	const fill = clamp01(s / 3);
	return (
		<>
			<MeasuringCup fill={fill} />
			<GoldLabel text="LOOKS LIKE A LOT - MEASURES AS A LITTLE" top={480} left={110} size={30} />
			<StatChip text="30-40 mL" popFrame={popLocal("S12", CHIPS["30"])} />
			<PlainLine text="That is 2 to 3 spoonfuls. That is all." top={1620} size={38} />
		</>
	);
};

// S13: silhouette + a hand pressing the belly + the self-check words.
// The silhouette is shifted down 170px so the title and plain line clear
// the head; the hand is shrunk to 0.75 and centred on the belly.
const SelfCheck: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S13", s), 0.15, 0.4);
	return (
		<>
			<div style={{position: "absolute", inset: 0, translate: "0 170px"}}>
				<BodySilhouette ring={-1} uterusSqueeze={sq} uterusGlow={0.55} inner={<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1210} scale={0.47} />} />
			</div>
			{/* hand smaller (0.62) and pushed down onto the lower belly, so
			    it reads as a press on the belly, not a hand on the chest.
			    Semi-transparent so the uterus shows through the palm. */}
			<div style={{position: "absolute", inset: 0, scale: "0.62", transformOrigin: "540px 1250px", translate: "0 110px", opacity: 0.82}}>
				<HandPress press={0.4 + 0.6 * sq} />
			</div>
			<DiagramTitle text="PRESS YOUR LOWER BELLY" top={430} size={60} />
			<PlainLine text="That tight ache? That is the muscle." top={560} />
		</>
	);
};

// S14: silhouette at rest + validation. Shifted down 170px so the title
// and plain line clear the head.
const RestSilhouette: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S14", s), 0.1, 0.2);
	return (
		<>
			<div style={{position: "absolute", inset: 0, translate: "0 170px"}}>
				<BodySilhouette ring={-1} uterusSqueeze={sq} uterusGlow={0.45} inner={<PolishedUterus squeeze={sq} showLabels={false} cx={540} cy={1210} scale={0.47} />} />
			</div>
			<DiagramTitle text="NOT BROKEN." top={430} size={72} />
			<PlainLine text="Just a muscle, doing its job." top={560} />
		</>
	);
};

// S15: the labelled uterus at rest + the on-schedule line.
const Rest: React.FC = () => {
	const s = useLocal();
	const sq = sqCycle(globalT("S15", s), 0.1, 0.25);
	return (
		<>
			<DiagramTitle text="ON SCHEDULE." top={430} size={72} />
			<PlainLine text="A muscle, doing a hard workout." top={560} />
			<PolishedUterus squeeze={sq} showLabels cx={540} cy={1120} scale={1.02} />
		</>
	);
};

// S16: Day 2 card KEPT; morphs in from A1, holds at full brightness.
const Tease: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = SHOTS.S16.start + frame / fps - OVERLAP / fps;
	const cardOp = clamp01((t - (TEASE_MORPH_T - 5.4)) / 1.5);
	const rise = clamp01((t - (TEASE_MORPH_T - 3.9)) / 2.5);
	return (
		<>
			<div style={{position: "absolute", inset: 0, opacity: 1 - cardOp}}>
				<PolishedUterus squeeze={0.1} showLabels={false} cx={540} cy={1050} scale={0.9} />
			</div>
			<div style={{position: "absolute", inset: 0, opacity: cardOp}}>
				<Day2Card rise={rise} />
			</div>
		</>
	);
};
