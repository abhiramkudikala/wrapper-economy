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
	FullBleed,
	KineticText,
	LogoCard,
	PhotoCard,
	ShotEnter,
	TOKENS,
} from "./components";
import {FunnelDiagram, GpuBars, GridDiagram, ModelChip, OrbitRoute} from "./diagrams";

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

export const EcosystemComposition = () => {
	return (
		<Composition
			id="EcosystemBottleneck"
			component={EcosystemBottleneck}
			durationInFrames={2009} // 66.95s * 30fps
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

// S01 HOOK (0.00-2.48): black. REAL Falcon 9 launch photo (a01) full-bleed,
// slow push-in. "SPACEX OWNS" @0.00, "THE ROAD" @1.10.
const S01: React.FC = () => {
	return (
		<Camera frames={74} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<FullBleed src="images/falcon9-gracefo.jpg" objectPosition="50% 30%" />
			<KineticText text="SPACEX OWNS" fontSize={130} top={1240} delay={0} />
			<KineticText
				text="THE ROAD"
				fontSize={130}
				top={1380}
				delay={1.1}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S02 HOOK 2 (2.48-4.18): white. Google G logo card, whip slide-in.
// "PAID THE TOLL" @3.44 (local 0.96).
const S02: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={51} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
				{BG(TOKENS.bgWhite)}
				<LogoCard
					src="logos/google-g.svg"
					width={560}
					height={560}
					top={560}
					stage="white"
					logoSize={300}
				/>
				<KineticText
					text="PAID THE TOLL"
					fontSize={110}
					top={1280}
					delay={0.96}
					color={TOKENS.ink}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S03a STAKE (4.18-7.12): white. Model-chip diagram; "NOT THE BEST MODEL"
// @4.18 (local 0).
const S03a: React.FC = () => {
	return (
		<Camera frames={88} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<ModelChip top={480} />
			<KineticText
				text="NOT THE BEST MODEL"
				fontSize={100}
				top={1050}
				delay={0}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S03b STAKE (7.12-10.40): black stage flip. Hero words scale-pop.
// "POWER" @8.48 (local 1.36), "ROCKETS." @9.22 (local 2.10).
const S03b: React.FC = () => {
	return (
		<Camera frames={98} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="POWER"
				fontSize={200}
				top={700}
				delay={1.36}
				color={TOKENS.accent}
			/>
			<KineticText text="ROCKETS." fontSize={200} top={950} delay={2.1} />
		</Camera>
	);
};

// S04 BEAT 1 (10.40-15.40): black. Server-room photo (a02) full-bleed
// push-in; Grok logo card corner. "122 DAYS" count-up from 13.48
// (local 3.08, 0.9s).
const S04: React.FC = () => {
	return (
		<Camera frames={150} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			<FullBleed src="images/datacenter-baltic.jpg" objectPosition="50% 50%" />
			<LogoCard
				src="logos/grok-xai-2025.png"
				width={280}
				height={170}
				top={470}
				left={740}
				stage="black"
				logoSize={170}
			/>
			<BigNumber
				value={122}
				top={1150}
				startAt={3.08}
				dur={0.9}
				fontSize={240}
				label="DAYS"
			/>
		</Camera>
	);
};

// S05 BEAT 1 (15.40-20.84): white. GPU count-up bars: 100,000 from 0,
// 200,000 from 2.82 (word @18.22). "92 DAYS" @19.32 (local 3.92).
const S05: React.FC = () => {
	return (
		<Camera
			frames={163}
			origin="50% 40%"
			scaleStops={[[0, 1], [1, 1.05]]}
			xStops={[[0, -20], [1, 20]]}
		>
			{BG(TOKENS.bgWhite)}
			<GpuBars top={620} />
			<KineticText
				text="92 DAYS"
				fontSize={110}
				top={1350}
				delay={3.92}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S06a BEAT 2 (20.84-24.78): white. Grid diagram, red flicker on
// "could not keep up". "GRID" @20.94 (local 0.10).
const S06a: React.FC = () => {
	return (
		<Camera frames={118} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<GridDiagram top={620} />
			<KineticText
				text="GRID"
				fontSize={120}
				top={1180}
				delay={0.1}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S06b BEAT 2 (24.78-30.30): black. REAL turbine photo (a03) crossfades to
// REAL Megapack photo (a04) on "Tesla" @26.32 (local 1.54).
// "14 GAS TURBINES" @0, "TESLA BATTERIES" @1.54, "2 YEARS" @3.72.
const S06b: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const cross = interpolate(t, [1.54, 1.84], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={166} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<div style={{opacity: 1 - cross}}>
				<FullBleed src="images/gas-turbine-austin.jpg" objectPosition="50% 50%" />
			</div>
			<div style={{opacity: cross}}>
				<FullBleed src="images/megapack-site.jpg" objectPosition="50% 50%" />
			</div>
			<KineticText text="14 GAS TURBINES" fontSize={100} top={1250} delay={0} />
			<KineticText
				text="TESLA BATTERIES"
				fontSize={100}
				top={1400}
				delay={1.54}
				color={TOKENS.tesla}
			/>
			<KineticText text="2 YEARS" fontSize={110} top={1550} delay={3.72} />
		</Camera>
	);
};

// S07 BEAT 3 (30.30-33.48): black. Transmission tower photo (a05)
// full-bleed push-in. "1.7 GIGAWATTS" count-up from 30.88 (local 0.58).
const S07: React.FC = () => {
	return (
		<Camera frames={95} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			<FullBleed src="images/transmission-tower.jpg" objectPosition="50% 50%" />
			<BigNumber
				value={1.7}
				decimals={1}
				top={1150}
				startAt={0.58}
				dur={0.9}
				fontSize={240}
				label="GIGAWATTS"
			/>
		</Camera>
	);
};

// S08 BEAT 3 ★ PATTERN INTERRUPT (33.48-37.74): white stage flip + zoom
// punch. Funnel diagram GPUs -> electricity + land. "NOT GPUs" @0,
// "ELECTRICITY + LAND" @2.46 (word @35.94).
const S08: React.FC = () => {
	return (
		<Camera
			frames={128}
			origin="50% 45%"
			scaleStops={[[0, 1], [0.05, 1.12], [0.14, 1.03], [1, 1.08]]}
		>
			{BG(TOKENS.bgWhite)}
			<FunnelDiagram top={560} />
			<KineticText
				text="NOT GPUs"
				fontSize={130}
				top={1250}
				delay={0}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S09 BEAT 4 (37.74-44.32): black. THEMIS satellite photo (a06), slow
// zoom-out 1.08->1.00. "GOING TO SPACE" @39.52 (local 1.78),
// "8x SOLAR IN ORBIT" @42.04 (local 4.30).
const S09: React.FC = () => {
	return (
		<Camera frames={197} origin="50% 50%" scaleStops={[[0, 1.08], [1, 1.0]]}>
			<FullBleed src="images/themis-solar.jpg" objectPosition="50% 50%" />
			<KineticText
				text="GOING TO SPACE"
				fontSize={110}
				top={1250}
				delay={1.78}
				color={TOKENS.solar}
			/>
			<KineticText
				text="8x SOLAR IN ORBIT"
				fontSize={100}
				top={1400}
				delay={4.3}
				accentIdx={[0]}
			/>
		</Camera>
	);
};

// S10 BEAT 4 (44.32-48.06): white. REAL TPU v4 board photo (a08) card +
// Google G. "A HAIKU FROM SPACE" @46.68 (local 2.36).
const S10: React.FC = () => {
	return (
		<Camera frames={112} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="images/tpu-v4.png"
				width={760}
				height={570}
				top={500}
				stage="white"
			/>
			<LogoCard
				src="logos/google-g.svg"
				width={200}
				height={160}
				top={1100}
				left={160}
				stage="white"
				logoSize={100}
			/>
			<KineticText
				text="A HAIKU FROM SPACE"
				fontSize={105}
				top={1330}
				delay={2.36}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S11 BEAT 5 (48.06-51.38): black. Falcon 9 SAOCOM photo (a07) full-bleed
// push-in, whip in. "FLEW ON FALCON 9" @50.04 (local 1.98).
const S11: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={100} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
				<FullBleed src="images/falcon9-saocom.jpg" objectPosition="50% 40%" />
				<KineticText text="FLEW ON FALCON 9" fontSize={105} top={1300} delay={1.98} />
			</Camera>
		</ShotEnter>
	);
};

// S12 BEAT 5 (51.38-58.60): white. Route diagram orbit -> launch pad.
// "GRID TO LAUNCH PAD" @55.44 (local 4.06), "LAUNCH PAD" @57.52 (local 6.14).
const S12: React.FC = () => {
	return (
		<Camera
			frames={217}
			origin="50% 50%"
			scaleStops={[[0, 1], [1, 1.05]]}
			xStops={[[0, -20], [1, 20]]}
		>
			{BG(TOKENS.bgWhite)}
			<OrbitRoute top={600} />
			<KineticText
				text="GRID TO LAUNCH PAD"
				fontSize={95}
				top={1250}
				delay={4.06}
				color={TOKENS.ink}
			/>
			<KineticText
				text="LAUNCH PAD"
				fontSize={130}
				top={1400}
				delay={6.14}
				color={TOKENS.bottleneck}
			/>
		</Camera>
	);
};

// S13 PAYOFF (58.60-64.80): black. Payoff lines, gold accent.
// "POWER = AI" @59.40 (local 0.80), "ROCKETS = POWER" @61.86 (local 3.26).
const S13: React.FC = () => {
	return (
		<Camera frames={186} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="POWER = AI"
				fontSize={170}
				top={750}
				delay={0.8}
				color={TOKENS.accent}
			/>
			<KineticText
				text="ROCKETS = POWER"
				fontSize={170}
				top={1000}
				delay={3.26}
				accentIdx={[2]}
			/>
		</Camera>
	);
};

// S14 LOOP (64.80-66.95): black. Echo of S01 (a01 dimmed), slow push-in.
// "SPACEX." @64.80, "FOLLOW" @65.30 (local 0.50).
const S14: React.FC = () => {
	return (
		<Camera frames={65} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			<FullBleed src="images/falcon9-gracefo.jpg" objectPosition="50% 30%" dim={0.55} />
			<KineticText
				text="SPACEX."
				fontSize={180}
				top={1150}
				delay={0}
				color={TOKENS.accent}
			/>
			<KineticText text="FOLLOW" fontSize={110} top={1380} delay={0.5} />
		</Camera>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const EcosystemBottleneck: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 2.48)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(2.48, 4.18)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(4.18, 7.12)} name="S03a">
				<S03a />
			</Sequence>
			<Sequence {...F(7.12, 10.4)} name="S03b">
				<S03b />
			</Sequence>
			<Sequence {...F(10.4, 15.4)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(15.4, 20.84)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(20.84, 24.78)} name="S06a">
				<S06a />
			</Sequence>
			<Sequence {...F(24.78, 30.3)} name="S06b">
				<S06b />
			</Sequence>
			<Sequence {...F(30.3, 33.48)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(33.48, 37.74)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(37.74, 44.32)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(44.32, 48.06)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(48.06, 51.38)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(51.38, 58.6)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(58.6, 64.8)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(64.8, 66.95)} name="S14">
				<S14 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
