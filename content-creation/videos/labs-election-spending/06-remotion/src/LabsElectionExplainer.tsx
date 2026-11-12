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

export const LabsElectionComposition = () => {
	return (
		<Composition
			id="LabsElectionSpending"
			component={LabsElectionSpending}
			durationInFrames={1939} // 64.63s * 30fps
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

// S01 HOOK 1 (0.00-3.80): REAL Capitol photo (a01) full-bleed, push-in.
// "$81 MILLION" count-up starts on "$81" @1.14 (local 1.14).
const S01: React.FC = () => {
	return (
		<Camera frames={114} origin="50% 40%" scaleStops={[[0, 1], [1, 1.06]]}>
			<FullBleed src="images/capitol-2012-small.jpg" objectPosition="50% 30%" />
			<BigNumber
				value={81}
				prefix="$"
				label="MILLION"
				top={1080}
				startAt={1.14}
				dur={0.9}
				fontSize={240}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S02 HOOK 2 (3.80-6.14): REAL ballot box photo (a02) full-bleed.
// "NEVER SAID AI" @4.20 (local 0.40).
const S02: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={70} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
				<FullBleed src="images/ballot-drop-box-small.jpg" objectPosition="50% 40%" />
				<KineticText
					text="NEVER SAID AI"
					fontSize={130}
					top={1240}
					delay={0.4}
					color={TOKENS.textOnBlack}
				/>
			</Camera>
		</ShotEnter>
	);
};

// RivalBar: one side of the two-network split. Slides in from `from`
// ("left" | "right") at `at`, with a label that pops at the same time.
const RivalBar: React.FC<{
	side: "left" | "right";
	bg: string;
	name: string;
	sub: string;
	at: number;
}> = ({side, bg, name, sub, at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const x = interpolate(t, [at, at + 0.35], [side === "left" ? -540 : 540, 0], {
		easing: (v: number) => 1 - Math.pow(1 - v, 3),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: side === "left" ? 0 : 540,
				top: 620,
				width: 540,
				height: 420,
				backgroundColor: bg,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				opacity,
				transform: `translateX(${x}px)`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 64,
					lineHeight: 1.02,
					letterSpacing: 1,
					color: "#FFFFFF",
					textAlign: "center",
				}}
			>
				{name}
			</div>
			<div
				style={{
					marginTop: 18,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: "#FFFFFF",
					textAlign: "center",
				}}
			>
				{sub}
			</div>
		</div>
	);
};

// S03 STAKE (6.14-8.50): black. Two rival bars slide in from opposite sides.
// "TWO RIVAL SUPER PACS" @6.14 (local 0).
const S03: React.FC = () => {
	return (
		<Camera frames={71} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<RivalBar side="left" bg={TOKENS.ltf} name={"LEADING\nTHE FUTURE"} sub="LIGHT RULES" at={0} />
			<RivalBar side="right" bg={TOKENS.pf} name={"PUBLIC\nFIRST"} sub="STRICT RULES" at={0.3} />
			<KineticText
				text="TWO RIVAL SUPER PACS"
				fontSize={96}
				top={1240}
				delay={0}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S04 SIDE 1 (8.50-12.22): white. OpenAI logo card.
// Logo lands on "open" @9.18 (local 0.68); "LIGHT RULES" @10.88 (local 2.38).
const S04: React.FC = () => {
	return (
		<Camera frames={112} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/openai-symbol.svg"
				width={440}
				height={380}
				top={560}
				left={320}
				stage="white"
				logoSize={300}
				at={0.68}
			/>
			<KineticText
				text="LIGHT RULES"
				fontSize={120}
				top={1240}
				delay={2.38}
				color={TOKENS.ltf}
			/>
		</Camera>
	);
};

// S05 SIDE 2 (12.22-15.82): white. Anthropic logo card.
// Logo lands on "Anthropic" @13.02 (local 0.80); "STRICT RULES" @14.54 (local 2.32).
const S05: React.FC = () => {
	return (
		<Camera frames={108} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgWhite)}
			<LogoCard
				src="logos/anthropic-logo.svg"
				width={440}
				height={380}
				top={560}
				left={320}
				stage="white"
				logoSize={300}
				at={0.8}
			/>
			<KineticText
				text="STRICT RULES"
				fontSize={120}
				top={1240}
				delay={2.32}
				color={TOKENS.pf}
			/>
		</Camera>
	);
};

// S06 THE WAR (15.82-18.74): black. The two bars return and collide with a VS chip.
// "THEY FOUGHT EACH OTHER" @17.34 (local 1.52).
const S06: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const vsScale = interpolate(t, [1.52, 1.74], [1.6, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const vsO = interpolate(t, [1.52, 1.64], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={88} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<RivalBar side="left" bg={TOKENS.ltf} name={"LEADING\nTHE FUTURE"} sub="LIGHT RULES" at={0} />
			<RivalBar side="right" bg={TOKENS.pf} name={"PUBLIC\nFIRST"} sub="STRICT RULES" at={0.15} />
			<div
				style={{
					position: "absolute",
					left: 460,
					top: 540,
					width: 160,
					height: 160,
					borderRadius: "50%",
					backgroundColor: TOKENS.accent,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					opacity: vsO,
					transform: `scale(${vsScale})`,
					boxShadow: "0 0 0 8px #0A0908",
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 72,
						color: TOKENS.ink,
					}}
				>
					VS
				</div>
			</div>
			<KineticText
				text="THEY FOUGHT EACH OTHER"
				fontSize={84}
				top={1240}
				delay={1.52}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S07 ONE RACE (18.74-23.06): black. $27M count-up + Manhattan band.
// "$27 MILLION" @18.74 (local 0); "NY-12" @21.38 (local 2.64).
const S07: React.FC = () => {
	return (
		<Camera frames={130} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgBlack)}
			<PhotoCard
				src="images/upper-manhattan-small.jpg"
				width={940}
				height={325}
				top={480}
				stage="black"
			/>
			<BigNumber
				value={27}
				prefix="$"
				label="MILLION"
				top={880}
				startAt={0}
				dur={0.9}
				fontSize={220}
				color={TOKENS.money}
			/>
			<MonoTag text="NY-12" top={1280} at={2.64} color={TOKENS.textOnBlack} fontSize={56} />
		</Camera>
	);
};

// S08 THE TARGET (23.06-27.16): white. Real Bores headshot card.
// "ALEX BORES" @24.02 (local 0.96); law chip @24.94 (local 1.88).
const S08: React.FC = () => {
	return (
		<Camera frames={123} origin="50% 40%" scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="images/alex-bores-headshot.jpg"
				width={560}
				height={700}
				top={470}
				stage="white"
				objectPosition="50% 20%"
			/>
			<KineticText text="ALEX BORES" fontSize={110} top={1240} delay={0.96} color={TOKENS.ink} />
			<WordChip text="WROTE NY'S AI SAFETY LAW" top={1420} at={1.88} stage="white" />
		</Camera>
	);
};

// Stamp: rotated bordered text that slams in at `at` (shot-local).
const Stamp: React.FC<{
	text: string;
	top: number;
	at: number;
	color?: string;
	fontSize?: number;
}> = ({text, top, at, color = TOKENS.stamp, fontSize = 120}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.18], [1.5, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				display: "flex",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize,
					letterSpacing: 6,
					color,
					border: `6px solid ${color}`,
					borderRadius: 18,
					padding: "8px 40px",
					transform: "rotate(-4deg)",
				}}
			>
				{text}
			</div>
		</div>
	);
};

// FillBar: a labelled horizontal bar that fills to `frac` starting at `at`.
const FillBar: React.FC<{
	top: number;
	color: string;
	frac: number;
	at: number;
	dur?: number;
	label: string;
	labelColor?: string;
}> = ({top, color, frac, at, dur = 0.9, label, labelColor}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const w = interpolate(t, [at, at + dur], [0, frac * 940], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const labelO = interpolate(t, [at, at + 0.15], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", left: 70, right: 70, top}}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "baseline",
					opacity: labelO,
				}}
			>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 3,
						color: labelColor ?? TOKENS.textOnBlack,
					}}
				>
					{label}
				</div>
			</div>
			<div
				style={{
					marginTop: 12,
					width: 940,
					height: 56,
					backgroundColor: "#2A2724",
					borderRadius: 999,
					overflow: "hidden",
				}}
			>
				<div
					style={{
						width: w,
						height: "100%",
						backgroundColor: color,
						borderRadius: 999,
					}}
				/>
			</div>
		</div>
	);
};

// S09 THE RESULT (27.16-31.94): PATTERN INTERRUPT — stage flip + whip + zoom punch.
// "$8M AGAINST" @27.16 (local 0); "$15M FOR" @28.70 (local 1.54);
// "HE LOST" stamp @31.14 (local 3.98).
const S09: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera
				frames={143}
				origin="50% 45%"
				scaleStops={[[0, 1], [0.18, 1.14], [1, 1.05]]}
			>
				{BG(TOKENS.bgBlack)}
				<FillBar top={620} color={TOKENS.ltf} frac={8 / 15} at={0} label="$8M AGAINST" />
				<FillBar top={880} color={TOKENS.pf} frac={1} at={1.54} label="$15M FOR" />
				<Stamp text="HE LOST" top={1180} at={3.98} />
			</Camera>
		</ShotEnter>
	);
};

// AdGrid: 95 small ad cards in a 10x10 grid (last row 5). Cards fade in
// staggered. In `dim` mode, after `dimAt` the 88 non-lit cards fade to grey
// and 7 stay lit in accent yellow.
const LIT_CARDS = [3, 17, 29, 44, 58, 71, 89];
const AdGrid: React.FC<{top: number; dim?: boolean; dimAt?: number}> = ({
	top,
	dim = false,
	dimAt = 0,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const cards = [];
	for (let i = 0; i < 95; i++) {
		const col = i % 10;
		const row = Math.floor(i / 10);
		const fadeIn = interpolate(t, [i * 0.008, i * 0.008 + 0.15], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
		const isLit = LIT_CARDS.includes(i);
		const dimF = dim
			? interpolate(t, [dimAt, dimAt + 0.5], [1, 0.22], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				})
			: 1;
		// Lit cards stay dark until dimAt, then turn yellow WITH the dim —
		// the reveal must land on the word "seven", never before it.
		const litO =
			dim && isLit
				? interpolate(t, [dimAt, dimAt + 0.3], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					})
				: 0;
		cards.push(
			<div
				key={i}
				style={{
					position: "absolute",
					left: 90 + col * 90,
					top: top + row * 90,
					width: 84,
					height: 84,
					borderRadius: 10,
					backgroundColor: "#2A2724",
					border: `3px solid #4A4642`,
					opacity: fadeIn * (isLit ? 1 : dimF),
				}}
			>
				<div
					style={{
						position: "absolute",
						left: 0,
						top: 0,
						width: 84,
						height: 84,
						borderRadius: 10,
						backgroundColor: TOKENS.accent,
						opacity: litO,
					}}
				/>
			</div>,
		);
	}
	return <>{cards}</>;
};

// S10 THE TWIST 1 (31.94-34.48): black. 95 ad cards fade in, staggered.
// No display — the grid IS the visual; VO carries "here's the part nobody noticed".
const S10: React.FC = () => {
	return (
		<Camera frames={76} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<AdGrid top={600} />
		</Camera>
	);
};

// S11 THE TWIST 2 (34.48-39.44): black. 88 cards dim, 7 stay lit.
// "95 ADS" @34.48 (local 0); "ONLY 7" @37.60 (local 3.12);
// "MENTIONED AI" @38.40 (local 3.92).
const S11: React.FC = () => {
	return (
		<Camera frames={149} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<AdGrid top={600} dim dimAt={3.12} />
			<KineticText text="95 ADS" fontSize={96} top={1500} delay={0} color={TOKENS.textOnBlack} />
			<KineticText
				text="ONLY 7"
				fontSize={150}
				top={1590}
				delay={3.12}
				color={TOKENS.accent}
			/>
			<KineticText
				text="MENTIONED AI"
				fontSize={84}
				top={1770}
				delay={3.92}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

// S12 THE TWIST 3 (39.44-42.74): black. Two crossing lines.
// "BOUGHT AN ELECTION" @39.44 (local 0); "WITHOUT SAYING AI" @40.42 (local 0.98).
const S12: React.FC = () => {
	return (
		<Camera frames={99} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]} xStops={[[0, 0], [1, -30]]}>
			{BG(TOKENS.bgBlack)}
			<KineticText
				text="BOUGHT AN ELECTION"
				fontSize={110}
				top={1240}
				delay={0}
				color={TOKENS.textOnBlack}
			/>
			<KineticText
				text="WITHOUT SAYING AI"
				fontSize={96}
				top={1400}
				delay={0.98}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S13 SCOREBOARD 1 (42.74-48.42): black. LTF blue win bar 41/48.
// "41 OF 48" count-up @44.60 (local 1.86).
const S13: React.FC = () => {
	return (
		<Camera frames={170} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<FillBar
				top={640}
				color={TOKENS.ltf}
				frac={41 / 48}
				at={1.86}
				label="LEADING THE FUTURE — WIN RATE"
			/>
			<BigNumber
				value={41}
				label="OF 48"
				top={900}
				startAt={1.86}
				dur={1.0}
				fontSize={220}
				color={TOKENS.ltf}
			/>
			<MonoTag text="LIGHT-REGULATION SIDE" top={1280} at={1.86} color={TOKENS.textOnBlack} fontSize={40} />
		</Camera>
	);
};

// S14 SCOREBOARD 2 (48.42-50.84): black. Public First coral win bar 10/17.
// "10 OF 17" count-up @48.42 (local 0).
const S14: React.FC = () => {
	return (
		<Camera frames={73} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgBlack)}
			<FillBar
				top={640}
				color={TOKENS.pf}
				frac={10 / 17}
				at={0}
				label="PUBLIC FIRST — WIN RATE"
			/>
			<BigNumber
				value={10}
				label="OF 17"
				top={900}
				startAt={0}
				dur={1.0}
				fontSize={220}
				color={TOKENS.pf}
			/>
			<MonoTag text="STRICT SIDE" top={1280} at={0} color={TOKENS.textOnBlack} fontSize={40} />
		</Camera>
	);
};

// S15 THE VOTERS (50.84-54.88): white. Voter gauge fills to 2/3.
// "2 IN 3 VOTERS" @51.96 (local 1.12).
const S15: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const fillW = interpolate(t, [1.12, 2.32], [0, (2 / 3) * 940], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={121} origin="50% 40%" scaleStops={[[0, 1], [1, 1.03]]}>
			{BG(TOKENS.bgWhite)}
			<div style={{position: "absolute", left: 70, right: 70, top: 640}}>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 3,
						color: TOKENS.ink,
					}}
				>
					VOTERS: AI WILL HARM MORE THAN HELP
				</div>
				<div
					style={{
						marginTop: 12,
						width: 940,
						height: 56,
						backgroundColor: "#E5E0D8",
						borderRadius: 999,
						overflow: "hidden",
					}}
				>
					<div
						style={{
							width: fillW,
							height: "100%",
							backgroundColor: TOKENS.stamp,
							borderRadius: 999,
						}}
					/>
				</div>
			</div>
			<KineticText text="2 IN 3 VOTERS" fontSize={120} top={900} delay={1.12} color={TOKENS.ink} />
			<MonoTag
				text="43 CITIES VOTED TO RESTRICT DATA CENTERS"
				top={1120}
				at={1.58}
				color={TOKENS.ink}
				fontSize={32}
			/>
		</Camera>
	);
};

// S16 PAYOFF (54.88-64.63): black. Dimmed Capitol loop echo.
// "$110 MILLION" @56.18 (local 1.30); "THEIR BOSSES" @60.60 (local 5.72);
// "PERSONALLY." @61.74 (local 6.86); "THE ADS NEVER SAID AI" @63.92 (local 9.04).
const S16: React.FC = () => {
	return (
		<Camera frames={293} origin="50% 40%" scaleStops={[[0, 1], [1, 1.05]]}>
			<FullBleed src="images/capitol-2012-small.jpg" objectPosition="50% 30%" dim={0.55} />
			<BigNumber
				value={110}
				prefix="$"
				label="MILLION"
				top={900}
				startAt={1.3}
				dur={0.9}
				fontSize={220}
				color={TOKENS.money}
			/>
			<KineticText
				text="THEIR BOSSES"
				fontSize={110}
				top={1240}
				delay={5.72}
				color={TOKENS.textOnBlack}
			/>
			<KineticText text="PERSONALLY." fontSize={110} top={1400} delay={6.86} color={TOKENS.accent} />
			<KineticText
				text="THE ADS NEVER SAID AI"
				fontSize={72}
				top={1580}
				delay={9.04}
				color={TOKENS.textOnBlack}
			/>
		</Camera>
	);
};

export const LabsElectionSpending: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			<Sequence {...F(0, 3.8)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(3.8, 6.14)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(6.14, 8.5)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(8.5, 12.22)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(12.22, 15.82)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(15.82, 18.74)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(18.74, 23.06)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(23.06, 27.16)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(27.16, 31.94)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(31.94, 34.48)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(34.48, 39.44)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(39.44, 42.74)} name="S12">
				<S12 />
			</Sequence>
			<Sequence {...F(42.74, 48.42)} name="S13">
				<S13 />
			</Sequence>
			<Sequence {...F(48.42, 50.84)} name="S14">
				<S14 />
			</Sequence>
			<Sequence {...F(50.84, 54.88)} name="S15">
				<S15 />
			</Sequence>
			<Sequence {...F(54.88, 64.63)} name="S16">
				<S16 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
