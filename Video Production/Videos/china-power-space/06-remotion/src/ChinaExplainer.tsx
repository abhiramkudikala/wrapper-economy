import {
	AbsoluteFill,
	Composition,
	interpolate,
	Sequence,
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
	MonoTag,
	PhotoCard,
	ShotEnter,
	TOKENS,
	WordChip,
} from "./components";
import {PowerBars, PerPersonBars, QueueBar, SolarRoute} from "./diagrams";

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

export const ChinaComposition = () => {
	return (
		<Composition
			id="ChinaPowerSpace"
			component={ChinaPowerSpace}
			durationInFrames={2281} // 76.02s * 30fps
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

// S01 HOOK 1 (0.00-2.04): black. REAL Long March night launch (a01)
// full-bleed, push-in. "CHINA ALREADY WON" @0.00.
const S01: React.FC = () => {
	return (
		<Camera frames={61} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<FullBleed src="images/shenzhou13-launch-small.jpg" objectPosition="50% 30%" />
			<KineticText text="CHINA ALREADY WON" fontSize={130} top={1240} delay={0} />
		</Camera>
	);
};

// S02 HOOK 2 (2.04-4.18): black. Queue diagram (3 grey dots waiting).
// "AMERICA IS QUEUING" @2.04 (local 0).
const S02: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={64} origin="50% 40%" scaleStops={[[0, 1], [1, 1.02]]}>
				{BG(TOKENS.bgBlack)}
				<div
					style={{
						position: "absolute",
						left: 0,
						right: 0,
						top: 760,
						display: "flex",
						justifyContent: "center",
						gap: 36,
					}}
				>
					{[0, 1, 2].map((i) => (
						<div
							key={i}
							style={{
								width: 64,
								height: 64,
								borderRadius: "50%",
								backgroundColor: TOKENS.queue,
								opacity: 0.35 + i * 0.25,
							}}
						/>
					))}
				</div>
				<KineticText
					text="AMERICA IS QUEUING"
					fontSize={120}
					top={1240}
					delay={0}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S03 STAKE (4.18-8.08): black. Three word-chips pop in sequence.
// "MODEL" @4.44 (local 0.26), "ROCKET" @5.24 (local 1.06),
// "SATELLITE" @6.22 (local 2.04).
const S03: React.FC = () => {
	return (
		<Camera frames={117} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<div
				style={{
					position: "absolute",
					left: 90,
					right: 90,
					top: 820,
					height: 8,
					backgroundColor: TOKENS.solar,
					borderRadius: 4,
				}}
			/>
			<WordChip text="MODEL" top={700} at={0.26} stage="black" />
			<WordChip text="ROCKET" top={880} at={1.06} stage="black" />
			<WordChip text="SATELLITE" top={1060} at={2.04} stage="black" accent />
		</Camera>
	);
};

// S04 STAKE 2 (8.08-10.68): white. "POWER IS THE RACE" @8.58 (local 0.50).
const S04: React.FC = () => {
	return (
		<Camera frames={78} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgWhite)}
			<KineticText
				text="POWER IS THE RACE"
				fontSize={130}
				top={1240}
				delay={0.5}
				color={TOKENS.ink}
				accentIdx={[3]}
			/>
		</Camera>
	);
};

// S05 BEAT 1 (10.68-16.14): black. REAL Three Gorges Dam (a02) full-bleed.
// Count-up "10,162 TWh" @12.86 (local 2.18); "CHINA · 2024" @~13.6 (local 2.92).
const S05: React.FC = () => {
	return (
		<Camera frames={164} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			<FullBleed src="images/three-gorges-dam-small.jpg" objectPosition="50% 50%" />
			<BigNumber
				value={10162}
				suffix=" TWh"
				top={700}
				startAt={2.18}
				dur={1.0}
				fontSize={200}
				label="TERAWATT-HOURS · 2024"
				color={TOKENS.accent}
			/>
			<MonoTag text="CHINA" top={1000} at={2.92} color={TOKENS.textOnBlack} fontSize={52} />
		</Camera>
	);
};

// S06 BEAT 1/2 (16.14-23.24): black. Power bars diagram.
// "4,393 TWh" @17.70 (local 1.56, USA bar); "2.3× AMERICA" @20.24
// (local 4.10); "AND IT KEEPS BUILDING" @21.76 (local 5.62).
const S06: React.FC = () => {
	return (
		<Camera frames={213} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<PowerBars top={620} />
			<KineticText
				text="2.3× AMERICA"
				fontSize={110}
				top={1240}
				delay={4.1}
				color={TOKENS.accent}
			/>
			<KineticText
				text="AND IT KEEPS BUILDING"
				fontSize={84}
				top={1400}
				delay={5.62}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S07 BEAT 2 (23.24-27.62): black. REAL solar aerial Qingdao (a03)
// full-bleed. Count-up "357 GW" @23.24 (local 0);
// "10× AMERICA'S ADDITIONS" @~26.2 (local 2.96).
const S07: React.FC = () => {
	return (
		<Camera frames={131} origin="50% 40%" scaleStops={[[0, 1], [1, 1.08]]}>
			<FullBleed src="images/solar-qingdao-small.jpg" objectPosition="50% 50%" />
			<BigNumber
				value={357}
				suffix=" GW"
				top={700}
				startAt={0}
				dur={1.0}
				fontSize={240}
				label="WIND + SOLAR IN ONE YEAR"
				color={TOKENS.accent}
			/>
			<KineticText
				text="10× AMERICA'S ADDITIONS"
				fontSize={84}
				top={1440}
				delay={2.96}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S08 BEAT 2 (27.62-31.00): black. "2030 TARGET" @28.38 (local 0.76);
// "HIT SIX YEARS EARLY" @29.74 (local 2.12).
const S08: React.FC = () => {
	return (
		<Camera frames={101} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText text="2030 TARGET" fontSize={130} top={1240} delay={0.76} />
			<KineticText
				text="HIT SIX YEARS EARLY"
				fontSize={96}
				top={1400}
				delay={2.12}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S09 BEAT 3 (31.00-37.38): white. The honest counter — per-person bars.
// "PER PERSON: US LEADS" @31.62 (local 0.62); "CHINA STILL BURNS COAL"
// @33.34 (local 2.34); "BUILDS EVERYTHING" @35.14 (local 4.14).
const S09: React.FC = () => {
	return (
		<Camera frames={191} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<PerPersonBars top={620} />
			<KineticText
				text="PER PERSON: US LEADS"
				fontSize={84}
				top={1200}
				delay={0.62}
				color={TOKENS.ink}
			/>
			<KineticText
				text="CHINA STILL BURNS COAL"
				fontSize={84}
				top={1340}
				delay={2.34}
				color={TOKENS.china}
			/>
			<KineticText
				text="BUILDS EVERYTHING"
				fontSize={96}
				top={1470}
				delay={4.14}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S10 BEAT 4 (37.38-43.52): PATTERN INTERRUPT — stage flip + zoom punch.
// a04 server-room PhotoCard + SolarRoute. "STRAIGHT TO THE MACHINES"
// @37.48 (local 0.10); "500 MW" route draws from @39.54 (local 2.16).
const S10: React.FC = () => {
	return (
		<Camera
			frames={184}
			origin="50% 45%"
			scaleStops={[[0, 1], [0.18, 1.14], [1, 1.05]]}
		>
			{BG(TOKENS.bgBlack)}
			<PhotoCard
				src="images/datacenter-baltic.jpg"
				width={760}
				height={480}
				top={470}
				stage="black"
			/>
			<SolarRoute top={990} drawAt={2.16} />
			<KineticText
				text="STRAIGHT TO THE MACHINES"
				fontSize={88}
				top={1330}
				delay={0.1}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S11 BEAT 4 (43.52-48.86): black. Red stamp + queue bar.
// "NO GRID. NO QUEUE." @44.08 (local 0.56); "US QUEUE: 2,600 GW"
// @47.24 (local 3.72, QueueBar).
const S11: React.FC = () => {
	return (
		<Camera frames={160} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<QueueBar top={620} at={3.72} />
			<KineticText
				text="NO GRID. NO QUEUE."
				fontSize={120}
				top={1240}
				delay={0.56}
				color={TOKENS.twist}
			/>
		</Camera>
	);
};

// S12 BEAT 4 (48.86-52.48): black. "THE WAIT: FIVE YEARS" @49.48
// (local 0.62); "SPACE: SAME STORY" @~50.6 (local 1.74).
const S12: React.FC = () => {
	return (
		<Camera frames={109} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="THE WAIT: FIVE YEARS"
				fontSize={110}
				top={1240}
				delay={0.62}
				color={TOKENS.textOnBlack}
			/>
			<KineticText
				text="SPACE: SAME STORY"
				fontSize={110}
				top={1400}
				delay={1.74}
				color={TOKENS.solar}
			/>
		</Camera>
	);
};

// S13 BEAT 5 (52.48-57.02): black. a08 Starlink launch FullBleed,
// crossfade to a05 Tiangong render. "192 vs 90 LAUNCHES" @53.50
// (local 1.02); "TIANGONG · 2022" @55.96 (local 3.48).
const S13: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={136} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
				<FullBleed src="images/starlink-mission.jpg" objectPosition="50% 50%" />
				<TiangongFade at={3.48} />
				<KineticText
					text="192 vs 90 LAUNCHES"
					fontSize={110}
					top={1240}
					delay={1.02}
					color={TOKENS.textOnBlack}
				/>
				<KineticText
					text="TIANGONG · 2022"
					fontSize={96}
					top={1400}
					delay={3.48}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// Tiangong render fades in over the launch photo at `at` (shot-local s).
const TiangongFade: React.FC<{at: number}> = ({at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o}}>
			<FullBleed src="images/tiangong.jpg" objectPosition="50% 50%" />
		</div>
	);
};

// S14 BEAT 5 (57.02-63.40): white. a06 Chang'e-6 LRO PhotoCard,
// crossfade to a07 Starlink render PhotoCard. "FIRST FAR-SIDE ROCKS"
// @57.02 (local 0); "28,000 SATELLITES" @59.32 (local 2.30);
// "MOON: 2030" @62.40 (local 5.38).
const S14: React.FC = () => {
	return (
		<Camera frames={191} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="images/change6-lro.jpg"
				width={760}
				height={700}
				top={470}
				stage="white"
			/>
			<StarlinkFade at={2.3} />
			<KineticText
				text="FIRST FAR-SIDE ROCKS"
				fontSize={96}
				top={1240}
				delay={0}
				color={TOKENS.ink}
			/>
			<KineticText
				text="28,000 SATELLITES"
				fontSize={96}
				top={1380}
				delay={2.3}
				color={TOKENS.ink}
			/>
			<KineticText
				text="MOON: 2030"
				fontSize={96}
				top={1470}
				delay={5.38}
				color={TOKENS.china}
			/>
		</Camera>
	);
};

// Starlink render PhotoCard fades in over the Chang'e-6 card at `at`.
const StarlinkFade: React.FC<{at: number}> = ({at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: o, pointerEvents: "none"}}>
			<PhotoCard
				src="images/starlink-render-small.jpg"
				width={760}
				height={700}
				top={470}
				stage="white"
			/>
		</div>
	);
};

// S15 BEAT 6 (63.40-69.20): white. DeepSeek + Qwen logo cards.
// "DEEPSEEK" @64.82 (local 1.42); "QWEN" @65.36 (local 1.96);
// "HUAWEI'S OWN CHIPS" @67.56 (local 4.16).
const S15: React.FC = () => {
	return (
		<Camera frames={174} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/deepseek-icon.svg"
				width={440}
				height={380}
				top={560}
				left={70}
				stage="white"
				logoSize={300}
				at={1.42}
			/>
			<LogoCard
				src="logos/qwen-logo.svg"
				width={440}
				height={380}
				top={560}
				left={570}
				stage="white"
				logoSize={300}
				at={1.96}
			/>
			<KineticText
				text="DEEPSEEK"
				fontSize={96}
				top={1240}
				delay={1.42}
				color={TOKENS.ink}
			/>
			<KineticText
				text="QWEN"
				fontSize={96}
				top={1380}
				delay={1.96}
				color={TOKENS.ink}
			/>
			<KineticText
				text="HUAWEI'S OWN CHIPS"
				fontSize={84}
				top={1470}
				delay={4.16}
				color={TOKENS.china}
			/>
		</Camera>
	);
};

// S16 BEAT 6 (69.20-71.68): black. "THE RACE TO AGI RUNS ON POWER"
// @69.68 (local 0.48), AGI in accent.
const S16: React.FC = () => {
	return (
		<Camera frames={74} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="THE RACE TO AGI RUNS ON POWER"
				fontSize={76}
				top={1240}
				delay={0.48}
				color={TOKENS.textOnBlack}
				accentIdx={[3]}
			/>
		</Camera>
	);
};

// S17 PAYOFF + LOOP (71.68-76.02): black. a01 Long March dimmed echo.
// "THE SPACE RACE IS A POWER RACE" @71.98 (local 0.30);
// "CHINA ALREADY WON THE POWER RACE" @73.68 (local 2.00);
// "POWER." @75.62 (local 3.94).
const S17: React.FC = () => {
	return (
		<Camera frames={130} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			<FullBleed src="images/shenzhou13-launch-small.jpg" objectPosition="50% 30%" dim={0.55} />
			<KineticText
				text="THE SPACE RACE IS A POWER RACE"
				fontSize={76}
				top={1150}
				delay={0.3}
				color={TOKENS.textOnBlack}
			/>
			<KineticText
				text="CHINA ALREADY WON THE POWER RACE"
				fontSize={76}
				top={1300}
				delay={2.0}
				color={TOKENS.accent}
			/>
			<KineticText text="POWER." fontSize={150} top={1500} delay={3.94} color={TOKENS.accent} />
		</Camera>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const ChinaPowerSpace: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 2.04)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(2.04, 4.18)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(4.18, 8.08)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(8.08, 10.68)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(10.68, 16.14)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(16.14, 23.24)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(23.24, 27.62)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(27.62, 31.0)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(31.0, 37.38)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(37.38, 43.52)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(43.52, 48.86)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(48.86, 52.48)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(52.48, 57.02)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(57.02, 63.4)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(63.4, 69.2)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(69.2, 71.68)} name="S16">
				<S16 />
			</Sequence>
			<Sequence {...F(71.68, 76.02)} name="S17">
				<S17 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
