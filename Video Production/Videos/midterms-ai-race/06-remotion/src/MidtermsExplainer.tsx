import {
	AbsoluteFill,
	Composition,
	Sequence,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {loadFont} from "@remotion/fonts";
import {
	BigNumber,
	Camera,
	Captions,
	KineticText,
	MonoTag,
	PhotoCard,
	RectStamp,
	ShotEnter,
	TOKENS,
	WordChip,
} from "./components";
import {
	BallotSlip,
	BillCards,
	ChipGlyph,
	ChipWall,
	GenBars,
	RouteDiagram,
	SeatRow,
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

export const MidtermsComposition = () => {
	return (
		<Composition
			id="MidtermsAIRace"
			component={MidtermsAIRace}
			durationInFrames={2064} // 68.79s * 30fps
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

const BG = (color: string) => (
	<AbsoluteFill style={{backgroundColor: color, pointerEvents: "none"}} />
);

// --- Shots (all display times are SHOT-LOCAL seconds, from words.json).
// NEVER before the word. ---

// S01 HOOK (0.00-2.14, seq to 2.88): black. Gold chip centre, route line
// drawing in from frame 1. "NOT CHINA." @0.26, "SINGAPORE." @1.84.
const S01: React.FC = () => {
	return (
		<Camera frames={87} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgBlack)}
			<div style={{position: "absolute", top: 500, left: (1080 - 300) / 2}}>
				<ChipGlyph size={300} glow />
			</div>
			<RouteDiagram
				top={920}
				stage="black"
				drawWindows={{
					"usa-singapore": [0, 0.9],
					"singapore-malaysia": [0.9, 1.2],
					"malaysia-thailand": [1.2, 1.35],
					"thailand-beijing": [1.35, 1.5],
				}}
				nodeAt={{usa: 0, singapore: 1.5, beijing: 1.5}}
			/>
			<KineticText text="NOT CHINA." fontSize={120} top={1240} delay={0.26} />
			<KineticText
				text="SINGAPORE."
				fontSize={120}
				top={1380}
				delay={1.84}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S02 STAKE (2.88-6.50, seq to 7.12): white. Capitol card, push-in.
// "NOV 3" @3.02 (local 0.14), "NEW REFEREE" @6.18 (local 3.30).
const S02: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const tagO = interpolate(t, [0.14, 0.26], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={128} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard src="capitol-card.jpg" width={600} height={900} top={470} stage="white" />
			<div
				style={{
					position: "absolute",
					top: 500,
					left: 600,
					backgroundColor: "#FFFFFF",
					border: `3px solid ${TOKENS.ink}`,
					borderRadius: 10,
					padding: "8px 18px",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 42,
					letterSpacing: 4,
					color: TOKENS.ink,
					opacity: tagO,
				}}
			>
				NOV 3
			</div>
			<KineticText
				text="NEW REFEREE"
				fontSize={110}
				top={1410}
				delay={3.3}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S03 BEAT 1 (7.12-10.92): white. House chamber card + count-up 0->228
// from 9.84 (local 2.72, 0.9s).
const S03: React.FC = () => {
	return (
		<Camera frames={114} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="house-chamber.jpg"
				width={960}
				height={504}
				top={480}
				stage="white"
			/>
			<BigNumber
				value={228}
				top={1060}
				startAt={2.72}
				dur={0.9}
				fontSize={240}
				label="HOUSE"
				color={TOKENS.ink}
				labelColor={TOKENS.ink}
			/>
		</Camera>
	);
};

// S04 BEAT 1 (10.92-15.44, seq to 16.08): black. "54" count-up from 12.20
// (local 1.28, 0.9s). 7 seats flip red->blue 13.14-14.72 (local 2.22-3.80).
const S04: React.FC = () => {
	return (
		<Camera frames={155} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgBlack)}
			<BigNumber
				value={54}
				top={600}
				startAt={1.28}
				dur={0.9}
				fontSize={300}
				label="SENATE"
			/>
			<SeatRow top={1120} flipStart={2.22} flipEnd={3.8} />
			<MonoTag
				text="7 SEATS FLIPPED"
				top={1300}
				at={2.22}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S05 BEAT 2 (16.08-19.56): white. Data-center card; word chips pop per
// grievance: PRICES @17.22 (1.14), TARIFFS @17.96 (1.88), AI DATA CENTERS
// @18.62 (2.54). IRAN WAR carries into S06.
const S05: React.FC = () => {
	return (
		<Camera frames={105} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="datacenter-card.jpg"
				width={960}
				height={640}
				top={470}
				stage="white"
			/>
			<WordChip text="PRICES" top={1150} at={1.14} stage="white" />
			<WordChip text="TARIFFS" top={1245} at={1.88} stage="white" />
			<WordChip text="AI DATA CENTERS" top={1340} at={2.54} stage="white" />
		</Camera>
	);
};

// S06 BEAT 2 (19.56-22.50, seq to 22.98): black. Whip in. Ballot slip;
// "AI" ticks at 21.22 (local 1.66). IRAN WAR chip pops at 20.10 (local
// 0.54). Hero "AI WAS ON THE BALLOT" at 21.22.
const S06: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={126} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
				{BG(TOKENS.bgBlack)}
				<BallotSlip top={470} tickAt={1.66} />
				<KineticText
					text="AI WAS ON THE BALLOT"
					fontSize={108}
					top={1110}
					delay={1.66}
					accentIdx={[0]}
				/>
				<WordChip text="IRAN WAR" top={1310} at={0.54} stage="black" />
			</Camera>
		</ShotEnter>
	);
};

// S07 BEAT 3 (22.98-26.80): black. Gold chip; red BANNED stamp slams at
// 25.24 (local 2.26). "2022" mono at 23.16 (local 0.18).
const S07: React.FC = () => {
	return (
		<Camera frames={115} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgBlack)}
			<div style={{position: "absolute", top: 540, left: (1080 - 360) / 2}}>
				<ChipGlyph size={360} glow />
			</div>
			<MonoTag
				text="2022"
				top={1060}
				at={0.18}
				color={TOKENS.textOnBlack}
				fontSize={56}
			/>
			<RectStamp text="BANNED" top={660} left={345} at={2.26} />
		</Camera>
	);
};

// S08 BEAT 3 (26.80-29.14): white. Straight dashed line USA->Beijing
// visibly BENDS at 27.84-28.34 (local 1.04-1.54) while a chip travels it.
// No on-screen text — the bend IS the visual.
const S08: React.FC = () => {
	return (
		<Camera
			frames={71}
			origin="50% 50%"
			scaleStops={[[0, 1], [1, 1.06]]}
			xStops={[[0, -40], [1, 40]]}
		>
			{BG(TOKENS.bgWhite)}
			<RouteDiagram
				top={620}
				stage="white"
				bendWindow={[1.04, 1.54]}
				travelWindow={[0, 2.34]}
				nodeAt={{usa: 0, beijing: 0}}
			/>
		</Camera>
	);
};

// S09a BEAT 3 (29.14-32.20): white. Full route; nodes light up one per
// word: SINGAPORE @30.28 (1.14), MALAYSIA @31.08 (1.94), THAILAND @31.90
// (2.76). Arcs draw in, thickness = importance.
const S09a: React.FC = () => {
	return (
		<Camera frames={92} origin="50% 50%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<RouteDiagram
				top={620}
				stage="white"
				drawWindows={{
					"usa-singapore": [0.3, 1.14],
					"singapore-malaysia": [1.14, 1.94],
					"malaysia-thailand": [1.94, 2.76],
					"thailand-beijing": [2.76, 3.06],
				}}
				nodeAt={{usa: 0, singapore: 1.14, malaysia: 1.94, thailand: 2.76, beijing: 2.76}}
				labelAt={{singapore: 1.14, malaysia: 1.94, thailand: 2.76}}
			/>
		</Camera>
	);
};

// S09b BEAT 3 (32.20-34.58, seq to 35.34): white. Singapore port panorama
// card, push-in. "NO US RULES HERE" @32.46 (local 0.26).
const S09b: React.FC = () => {
	return (
		<Camera frames={95} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="port-strip.jpg"
				width={1020}
				height={290}
				top={700}
				stage="white"
			/>
			<MonoTag
				text="SINGAPORE"
				top={600}
				at={0.26}
				color={TOKENS.singapore}
				fontSize={48}
			/>
			<KineticText
				text="NO US RULES HERE"
				fontSize={118}
				top={1080}
				delay={0.26}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S10 BEAT 4 (35.34-41.06): black. PATTERN INTERRUPT: stage flip + zoom
// punch on "backfired" (35.62, local 0.28) + hit. H200 card; count-up
// 0->4.5 from 38.94 (local 3.60, 1.0s). "WRITE-OFF" lands at 40.52
// (local 5.18).
const S10: React.FC = () => {
	return (
		<Camera
			frames={172}
			origin="50% 45%"
			scaleStops={[[0, 1], [0.05, 1.12], [0.14, 1.03], [1, 1.08]]}
		>
			{BG(TOKENS.bgBlack)}
			<PhotoCard src="nvidia-h200-official.jpg" width={620} height={620} top={460} stage="black" />
			<BigNumber
				value={4.5}
				decimals={1}
				prefix="$"
				suffix="B"
				top={1140}
				startAt={3.6}
				dur={1.0}
				fontSize={220}
			/>
			<MonoTag
				text="WRITE-OFF"
				top={1430}
				at={5.18}
				color={TOKENS.textOnBlack}
				fontSize={48}
			/>
		</Camera>
	);
};

// S11 BEAT 4 (41.06-45.98): black. Count-up 0->600,000 from 41.76 (local
// 0.70, 1.2s); chip wall builds as the counter runs. "HONG KONG" tag at
// 44.54 (local 3.48). "UNSOLD." stamp at 45.48 (local 4.42).
const S11: React.FC = () => {
	return (
		<Camera frames={148} origin="50% 50%" scaleStops={[[0, 1.15], [1, 1.0]]}>
			{BG(TOKENS.bgBlack)}
			<PhotoCard src="nvidia-h200-official.jpg" width={190} height={190} top={420} left={850} stage="black" />
			<BigNumber
				value={600000}
				top={470}
				startAt={0.7}
				dur={1.2}
				fontSize={190}
				label="CHIPS STUCK"
			/>
			<ChipWall top={900} from={0.7} to={1.9} />
			<MonoTag
				text="HONG KONG"
				top={1370}
				at={3.48}
				color={TOKENS.textOnBlack}
				fontSize={44}
			/>
			<RectStamp text="UNSOLD." top={1000} left={660} at={4.42} fontSize={72} />
		</Camera>
	);
};

// S12 BEAT 4 (45.98-50.06, seq to 50.54): white. Whip in. Ascend 910
// launch photo card; count-up 0->812,000 from 47.16 (local 1.18, 1.0s).
// NO caption identifying the chip model — the photo is the Ascend line.
const S12: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={137} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
				{BG(TOKENS.bgWhite)}
				<PhotoCard
					src="sixthtone-879.jpg"
					width={960}
					height={640}
					top={470}
					stage="white"
				/>
				<BigNumber
					value={812000}
					top={1180}
					startAt={1.18}
					dur={1.0}
					fontSize={200}
					label="HUAWEI"
					color={TOKENS.ink}
					labelColor={TOKENS.ink}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S13 BEAT 5 (50.54-54.66): white. Capitol card top; two bill document
// cards slide in at 53.12 (local 2.58). "BIPARTISAN" @54.20 (local 3.66).
const S13: React.FC = () => {
	return (
		<Camera frames={124} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="capitol-card.jpg"
				width={600}
				height={380}
				top={460}
				stage="white"
				objectPosition="50% 20%"
			/>
			<BillCards top={870} at={2.58} />
			<KineticText
				text="BIPARTISAN"
				fontSize={100}
				top={1430}
				delay={3.66}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S14 BEAT 5 (54.66-59.72, seq to 60.34): black. REPUBLICAN (red) and
// DEMOCRAT (blue) chips converge into one TOGETHER chip at 56.68 (local
// 2.02). Generation bars at 58.40 (local 3.74).
const S14: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	// Chips appear on their words: REPUBLICAN @55.38 (0.72), DEMOCRAT
	// @56.32 (1.66); both slide to centre and merge at 56.68 (2.02).
	const repO = interpolate(t, [0.72, 0.84], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const demO = interpolate(t, [1.66, 1.78], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const repX = interpolate(t, [1.66, 2.02], [60, 390], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const demX = interpolate(t, [1.66, 2.02], [720, 390], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const merged = t >= 2.02;
	const mergeScale = interpolate(t, [2.02, 2.24], [1.3, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const chipStyle = (
		bg: string,
		left: number,
		opacity: number,
	): React.CSSProperties => ({
		position: "absolute",
		top: 660,
		left,
		width: 300,
		height: 110,
		borderRadius: 999,
		backgroundColor: bg,
		display: "flex",
		alignItems: "center",
		justifyContent: "center",
		fontFamily: "Anton, sans-serif",
		fontSize: 44,
		letterSpacing: 2,
		color: "#FFFFFF",
		opacity,
	});
	return (
		<Camera frames={170} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgBlack)}
			{!merged && (
				<>
					<div style={chipStyle(TOKENS.china, repX, repO)}>REPUBLICAN</div>
					<div style={chipStyle(TOKENS.usa, demX, demO)}>DEMOCRAT</div>
				</>
			)}
			{merged && (
				<div
					style={{
						position: "absolute",
						top: 660,
						left: 390,
						width: 300,
						height: 110,
						borderRadius: 999,
						background: `linear-gradient(90deg, ${TOKENS.china} 0%, ${TOKENS.china} 50%, ${TOKENS.usa} 50%, ${TOKENS.usa} 100%)`,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						fontFamily: "Anton, sans-serif",
						fontSize: 44,
						letterSpacing: 2,
						color: "#FFFFFF",
						transform: `scale(${mergeScale})`,
					}}
				>
					TOGETHER
				</div>
			)}
			<GenBars top={960} at={3.74} />
			<KineticText
				text="2 GENERATIONS BEHIND"
				fontSize={96}
				top={1420}
				delay={3.74}
			/>
		</Camera>
	);
};

// S15 PAYOFF (60.34-65.66, seq to 66.24): black. Route returns; a GAP
// opens in the USA->Singapore leg at 62.98 (local 2.64); gold fills the
// gap at 64.58 (local 4.24-4.90). "THE GAP IS THE STORY" @62.98.
const S15: React.FC = () => {
	return (
		<Camera
			frames={178}
			origin="30% 50%"
			scaleStops={[[0, 1], [1, 1.08]]}
		>
			{BG(TOKENS.bgBlack)}
			<RouteDiagram
				top={620}
				stage="black"
				labelAt={{
					usa: 0,
					singapore: 0,
					malaysia: 0,
					thailand: 0,
					beijing: 0,
				}}
				gapOpenAt={2.64}
				gapFillWindow={[4.24, 4.9]}
			/>
			<KineticText
				text="THE GAP IS THE STORY"
				fontSize={100}
				top={1250}
				delay={2.64}
				accentIdx={[1]}
			/>
		</Camera>
	);
};

// S16 LOOP (66.24-68.58, seq to 68.79): black. Echo of S01 frame 1 — chip
// + route, Singapore glowing. "SINGAPORE." @66.24. Static hold, slow push.
const S16: React.FC = () => {
	return (
		<Camera frames={77} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgBlack)}
			<div style={{position: "absolute", top: 500, left: (1080 - 300) / 2}}>
				<ChipGlyph size={300} glow />
			</div>
			<RouteDiagram
				top={920}
				stage="black"
				nodeAt={{usa: 0, singapore: 0, beijing: 0}}
			/>
			<KineticText
				text="SINGAPORE."
				fontSize={150}
				top={1250}
				delay={0}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const MidtermsAIRace: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 2.88)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(2.88, 7.12)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(7.12, 10.92)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(10.92, 16.08)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(16.08, 19.56)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(19.56, 22.98)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(22.98, 26.8)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(26.8, 29.14)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(29.14, 32.2)} name="S09a">
				<S09a />
			</Sequence>
			<Sequence {...F(32.2, 35.34)} name="S09b">
				<S09b />
			</Sequence>
			<Sequence {...F(35.34, 41.06)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(41.06, 45.98)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(45.98, 50.54)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(50.54, 54.66)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(54.66, 60.34)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(60.34, 66.24)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(66.24, 68.79)} name="S16">
				<S16 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
