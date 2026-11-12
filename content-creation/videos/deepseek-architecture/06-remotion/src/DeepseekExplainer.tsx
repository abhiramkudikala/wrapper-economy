import {
	AbsoluteFill,
	Composition,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {Audio} from "@remotion/media";
import {loadFont} from "@remotion/fonts";
import {
	BigNumber,
	Camera,
	Captions,
	ShotEnter,
	TOKENS,
	Title,
	Wipe,
} from "./components";
import {
	BrainShape,
	BrainSplit,
	CTARow,
	ExpertGrid,
	FillBar,
	HospitalRoom,
	NotebookShrink,
	PracticeLoop,
	QuestionCard,
	ThreeCards,
} from "./diagrams";

// Local fonts (woff2 in public/fonts/).
await loadFont({family: "Anton", url: staticFile("fonts/Anton-Regular.woff2")});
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
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const DeepseekExplainerComposition = () => {
	return (
		<Composition
			id="DeepseekExplainer"
			component={DeepseekExplainer}
			durationInFrames={2512}
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// --- Shots (each reads the shot-local frame via useCurrentFrame) ---
// All display times below are SHOT-LOCAL seconds, converted from the
// v2 storyboard's film times (words.json). NEVER before the word.

// S01 Hook (0-4.80): a proper brain shape, dark and huge, one region
// glowing orange and pulsing. Camera slowly zooms IN on the glow.
// "DEEPSEEK" slams in at 0.8s; the title at 1.5s; the glow pulses
// brighter on "tiny" (3.06s film = 3.06s local).
const S01: React.FC = () => {
	return (
		<Camera
			frames={157}
			origin="34% 50%"
			scaleStops={[
				[0, 1],
				[1, 1.15],
			]}
		>
			<Title
				title="DEEPSEEK"
				sub="A GIANT BRAIN. ONLY A TINY PART AWAKE."
				titleSize={188}
				subSize={56}
				top={170}
				delay={0.8}
				subDelay={1.5}
			/>
			<BrainShape
				variant="dark"
				pulseAt={3.06}
				glowBase={0.55}
				width={1000}
				height={800}
				left={40}
				top={480}
				idp="s01"
			/>
		</Camera>
	);
};

// S02 Problem (5.22-14.56): the same brain, now FULLY glowing orange —
// it lights on "all" (9.00s film = 3.78s local). The "2 + 2 = ?" card
// appears on "question" (10.28s film = 5.06s local). The effort bar
// fills from "a lot of work" (13.20s film = 7.98s local) to full at the
// end of the shot. Camera zooms OUT to reveal the bar.
// Transition in: hard cut (the contrast IS the transition).
const S02: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const lit = interpolate(t, [3.78, 4.28], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera
			frames={304}
			origin="50% 45%"
			scaleStops={[
				[0, 1.15],
				[1, 1.0],
			]}
		>
			<Title title="ONE BIG BRAIN" sub="ALL OF IT, EVERY TIME" delay={0.3} />
			<BrainShape
				variant="dark"
				litOpacity={lit}
				glowBase={0}
				width={880}
				height={704}
				left={100}
				top={470}
				idp="s02"
			/>
			<QuestionCard text="2 + 2 = ?" top={1230} delay={5.06} />
			<FillBar top={1420} from={3.78} to={8.92} label="EFFORT" />
		</Camera>
	);
};

// S03 Naive fails (15.36-24.20): BigNumber count-up 0 -> 671B landing on
// "671" (16.04s film = 0.68s local). It starts at 0.30s local and takes
// 0.38s, so it LANDS at 0.68s local (dur is the duration, not the land
// time — v2 QA caught dur=0.68 landing at 0.98s local = 16.34s film).
// The cost bar grows from "answering" (20.86s film = 5.50s local) to
// "expensive" (22.18s film = 6.82s local). Camera zooms IN on the number.
// Transition in: orange wipe.
const S03: React.FC = () => {
	return (
		<>
			<Camera
				frames={286}
				origin="50% 40%"
				scaleStops={[
					[0, 1],
					[1, 1.25],
				]}
			>
				<Title title="ALL AWAKE, EVERY TIME" delay={0.3} />
				<BigNumber
					value={671}
					suffix="B"
					top={640}
					startAt={0.3}
					dur={0.38}
					label="BILLION PARTS"
				/>
				<FillBar
					top={1150}
					from={5.5}
					to={6.82}
					label="COST"
					color={TOKENS.red}
				/>
			</Camera>
			<Wipe />
		</>
	);
};

// S04 Pivot (24.90-33.86): the brain dissolves into a 16x16 grid of 256
// expert cards. The spread starts on "not one brain" (25.56s film =
// 0.66s local). "256 EXPERTS" pops on "256" (28.92s film = 4.02s
// local). The helper card lights on "helper" (32.48s film = 7.58s
// local) — v1 had 5.1s local = 30.00s film: 2.5s EARLY. Fixed.
// Camera: zoom-through entrance (1.5 -> 1.15) then a slow zoom-out as
// the grid spreads. Transition in: zoom-through.
const S04: React.FC = () => {
	return (
		<Camera
			frames={289}
			origin="50% 55%"
			scaleStops={[
				[0, 1.5],
				[0.07, 1.15],
				[1, 1.0],
			]}
		>
			<Title
				title="NOT ONE BRAIN."
				sub="A TEAM OF SPECIALISTS."
				delay={0.3}
			/>
			<BrainSplit helperAt={7.58} labelAt={4.02} />
		</Camera>
	);
};

// S05a Router (34.52-45.92): the router picks 8 experts + the compare bar
// (grey 671B track at 7.04s local = 41.56s film; blue 37B fill at
// 9.50s local = 44.02s film). Camera: pan from the question card to
// the grid, then zoom IN on the 8 lit dots.
// Transition in: hard cut.
const S05a: React.FC = () => {
	return (
		<Camera
			frames={342}
			origin="48% 44%"
			scaleStops={[
				[0, 1],
				[0.235, 1],
				[0.4, 1.12],
				[1, 1.16],
			]}
			xStops={[
				[0, 60],
				[0.235, 0],
				[1, 0],
			]}
		>
			<Title
				title="THE ROUTER PICKS 8"
				sub="ONLY 37 BILLION WORK"
				delay={0.3}
			/>
			<ExpertGrid />
		</Camera>
	);
};

// S05b Hospital (45.92-49.10): a proper hospital room — three beds with
// sleeping figures, one doctor standing (lit at 0.28s local = 46.20s
// film, on "hospital"). The room slides in from the right on "Like"
// (45.92s film). Camera zooms IN on the awake doctor.
// Transition in: slide.
const S05b: React.FC = () => {
	return (
		<ShotEnter enter="slide">
			<Camera
				frames={110}
				origin="20% 60%"
				scaleStops={[
					[0, 1],
					[1, 1.12],
				]}
			>
				<Title
					title="LIKE A HOSPITAL"
					sub="YOU CALL THE RIGHT SPECIALIST."
					delay={0.1}
				/>
				<HospitalRoom />
			</Camera>
		</ShotEnter>
	);
};

// S06 Notebook (49.58-63.24): a proper notebook (spiral binding, ruled
// pages) shrinking into a small one; "MLA" pops at 13.24s local =
// 62.82s film (on "MLA"). Camera follows the shrink (zooms in on the
// small notebook). Transition in: orange wipe.
const S06: React.FC = () => {
	return (
		<>
			<Camera
				frames={428}
				origin="50% 45%"
				scaleStops={[
					[0, 1],
					[0.54, 1.08],
					[0.62, 1.25],
					[1, 1.3],
				]}
			>
				<Title
					title="A TINY NOTEBOOK"
					sub="REMEMBERS EVERYTHING"
					delay={0.3}
				/>
				<NotebookShrink mlaAt={13.24} />
			</Camera>
			<Wipe />
		</>
	);
};

// S07 Practice (63.86-73.76): a proper worksheet. The sum types on from
// 2.96s local (66.82s film, on "sums"); step 1 at 4.08s (67.94s,
// "Try"); step 2 at 4.58s (68.44s, "check"); the red X at 5.34s
// (69.20s, "wrong"); the corrected step + tries 1 -> 2 at 6.00s
// (69.86s, "again"); the green check at 7.24s (71.10s, "right"); the
// R1 pill at 8.72s (72.58s, "R1"). Camera pans DOWN the steps.
// Transition in: hard cut.
const S07: React.FC = () => {
	return (
		<Camera
			frames={308}
			origin="50% 50%"
			scaleStops={[
				[0, 1],
				[1, 1.05],
			]}
			yStops={[
				[0, 0],
				[1, -80],
			]}
		>
			<Title
				title="IT PRACTISES"
				sub="THINK, CHECK, TRY AGAIN"
				delay={0.3}
			/>
			<PracticeLoop />
		</Camera>
	);
};

// S08 Payoff (74.12-80.46): three cards slide together into the DEEPSEEK
// wordmark; a small brain shows only its glowing region. Camera: zoom
// OUT to reveal the three cards, then zoom IN on the wordmark.
// Transition in: zoom-out (the Camera's opening 1.25 -> 1).
const S08: React.FC = () => {
	return (
		<Camera
			frames={210}
			origin="50% 50%"
			scaleStops={[
				[0, 1.25],
				[0.13, 1],
				[0.6, 1.06],
				[0.85, 1.12],
				[1, 1.16],
			]}
		>
			<Title
				title="NOT A BIGGER BRAIN."
				sub="A SMARTER TEAM."
				delay={0.3}
			/>
			<ThreeCards brainAt={4.88} />
		</Camera>
	);
};

// S09 CTA (81.12-83.72): LIKE / SAVE / SHARE + "Follow for more AI,
// explained simply." No brand mark, no brand name. Camera: gentle
// zoom-out. Transition in: fade to cream.
const S09: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const subOpacity = interpolate(t, [0.3, 0.55], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<ShotEnter enter="fade">
			<Camera
				frames={78}
				origin="50% 50%"
				scaleStops={[
					[0, 1.06],
					[1, 1.0],
				]}
			>
				<CTARow />
				<div
					style={{
						position: "absolute",
						left: 0,
						right: 0,
						top: 980,
						textAlign: "center",
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 44,
						color: TOKENS.text,
						opacity: subOpacity,
					}}
				>
					Follow for more AI, explained simply.
				</div>
			</Camera>
		</ShotEnter>
	);
};

// --- Main composition ---

export const DeepseekExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			<Audio src={staticFile("vo_full.wav")} />
			{/* Each Sequence runs to the NEXT shot's start (not its own
			    storyboard end), so the inter-beat gaps are a hold of the
			    previous shot with the camera still moving — never a static
			    cream frame (freezedetect). The next shot still starts at
			    its locked storyboard time; only the gap's visual changes.
			    v2: NO BrandMark — "THE WRAPPER ECONOMY" is removed from
			    every frame. */}
			<Sequence {...F(0, 5.22)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(5.22, 15.36)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(15.36, 24.9)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(24.9, 34.52)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(34.52, 45.92)} name="S05a">
				<S05a />
			</Sequence>
			<Sequence {...F(45.92, 49.58)} name="S05b">
				<S05b />
			</Sequence>
			<Sequence {...F(49.58, 63.86)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(63.86, 74.12)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(74.12, 81.12)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(81.12, 83.72)} name="S09">
				<S09 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
