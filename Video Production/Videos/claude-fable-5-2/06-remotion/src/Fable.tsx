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
	PaperCard,
	Pop,
	ShotEnter,
	TOKENS,
	WordChip,
	Watermark,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S04 covers it with opaque black. No ShaderBackground/Pixelfx.
// All figures are rebuilt as our own readable components — the evidence
// screenshots (a01–a08) are SOURCE ONLY, never shown on screen.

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
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "700",
});
await loadFont({
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const FableComposition = () => {
	return (
		<Composition
			id="FableExplainer"
			component={FableExplainer}
			durationInFrames={2015} // 67.17s * 30fps
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
// Sequences are CONTIGUOUS so the visual holds through VO pauses — no empty gaps.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// Equation: Fermat's Last Theorem, a^n + b^n = c^n. Each part pops on its
// word (shot-local seconds) — never before the VO says it.
const Equation: React.FC<{top: number; times: number[]}> = ({top, times}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const parts = ["a", "+ b", "= c"];
	const op = (i: number) =>
		interpolate(t, [times[i], times[i] + 0.12], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				alignItems: "baseline",
				gap: 36,
				fontFamily: "Anton, sans-serif",
				fontSize: 150,
				lineHeight: 1,
				color: TOKENS.text,
			}}
		>
			{parts.map((p, i) => (
				<span key={p} style={{opacity: op(i)}}>
					{p}
					<span style={{fontSize: 76, verticalAlign: "super"}}>n</span>
				</span>
			))}
		</div>
	);
};

// Underline: a centred rule that DRAWS left-to-right over [at, at+dur].
// FIX loop 2: freezedetect measures the MEAN frame difference — static text
// + slow camera drift does not move it, so quiet VO pauses (S01 0–2.7 s,
// S03 21.8–22.3 s, S04 27.4–28.13 s) kept flagging. A drawing line is a
// continuously-moving large element (the Nvidia S01 falling-chart pattern).
// In S01 it is Fermat's margin scribble; in S03/S04 an emphasis underline.
const Underline: React.FC<{
	top: number;
	width?: number;
	at: number;
	dur: number;
	color?: string;
}> = ({top, width = 520, at, dur, color = TOKENS.accent}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const d = interpolate(t, [at, at + dur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const x = (1080 - width) / 2;
	return (
		<div style={{position: "absolute", top, left: x, width, height: 10}}>
			<svg width={width} height={10}>
				<line
					x1={0}
					y1={5}
					x2={width}
					y2={5}
					stroke={color}
					strokeWidth={7}
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 * (1 - d)}
				/>
			</svg>
		</div>
	);
};

// Timeline: 1637 -> 1994. The line draws over 1.9s from shot start; the
// 1994 dot pops on its word.
const Timeline: React.FC<{top: number; dot1994At: number}> = ({
	top,
	dot1994At,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const d = interpolate(t, [0, 1.9], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const op1994 = interpolate(t, [dot1994At, dot1994At + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 60, width: 960, height: 220}}>
			<svg width={960} height={220}>
				<line
					x1={60}
					y1={110}
					x2={900}
					y2={110}
					stroke="#4A4642"
					strokeWidth={6}
					strokeLinecap="round"
					pathLength={100}
					strokeDasharray={100}
					strokeDashoffset={100 * (1 - d)}
				/>
				<circle cx={60} cy={110} r={16} fill={TOKENS.text} />
				<circle cx={900} cy={110} r={16} fill={TOKENS.accent} opacity={op1994} />
			</svg>
			<div
				style={{
					position: "absolute",
					left: 0,
					top: 0,
					fontFamily: "Anton, sans-serif",
					fontSize: 72,
					color: TOKENS.text,
				}}
			>
				1637
			</div>
			<div
				style={{
					position: "absolute",
					right: 0,
					top: 0,
					fontFamily: "Anton, sans-serif",
					fontSize: 72,
					color: TOKENS.accent,
					opacity: op1994,
				}}
			>
				1994
			</div>
		</div>
	);
};

// PriceRow: $8 IN / $40 OUT per 1M tokens (C3). Paper cards on the black stage.
const PriceRow: React.FC<{top: number; at: number}> = ({top, at}) => {
	return (
		<Pop at={at} top={top} left={90}>
			<div style={{display: "flex", gap: 24, width: 900}}>
				{[
					{price: "$8", label: "IN · PER 1M TOKENS"},
					{price: "$40", label: "OUT · PER 1M TOKENS"},
				].map((c) => (
					<div
						key={c.price}
						style={{
							flex: 1,
							backgroundColor: TOKENS.paper,
							borderRadius: 18,
							padding: "28px 32px 24px",
							boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
						}}
					>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 96,
								lineHeight: 1,
								color: TOKENS.paperInk,
							}}
						>
							{c.price}
						</div>
						<div
							style={{
								fontFamily: "Inter, sans-serif",
								fontWeight: 600,
								fontSize: 28,
								letterSpacing: 2,
								color: "#5A564E",
								marginTop: 12,
							}}
						>
							{c.label}
						</div>
					</div>
				))}
			</div>
		</Pop>
	);
};

// BenchBars: Anthropic's own benchmarks (C4, vendor-run). Fable bars yellow,
// the rival bar blue. Each row's bar grows and its label pops on its word.
const BenchBars: React.FC<{top: number; times: number[]}> = ({top, times}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const rows = [
		{label: "CODING · FABLE 5.2", value: "49.1%", w: 491, color: TOKENS.accent},
		{label: "SCIENCE · FABLE 5.2", value: "74.6%", w: 746, color: TOKENS.accent},
		{label: "ROBOTICS · FABLE 5.2", value: "64.9%", w: 649, color: TOKENS.accent},
		{label: "ROBOTICS · FABLE 5.1", value: "27.6%", w: 276, color: TOKENS.accentBlue},
	];
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			{rows.map((r, i) => {
				const grow = interpolate(t, [times[i], times[i] + 0.8], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const labelOp = interpolate(t, [times[i], times[i] + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div key={r.label} style={{marginBottom: 64, opacity: labelOp}}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.text,
								marginBottom: 12,
							}}
						>
							<span>{r.label}</span>
							<span style={{color: r.color}}>{r.value}</span>
						</div>
						<div
							style={{
								height: 44,
								width: Math.max(4, r.w * grow),
								backgroundColor: r.color,
								borderRadius: 8,
							}}
						/>
					</div>
				);
			})}
		</div>
	);
};

// SplitCard: one half of the honest-losses split (C5). Paper card, pops at `at`.
const SplitCard: React.FC<{
	left: number;
	at: number;
	title: string;
	meta: string;
	score: string;
	vs: string;
	scoreColor: string;
}> = ({left, at, title, meta, score, vs, scoreColor}) => {
	return (
		<Pop at={at} top={500} left={left}>
			<div
				style={{
					width: 440,
					backgroundColor: TOKENS.paper,
					borderRadius: 18,
					padding: "36px 32px 30px",
					boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 64,
						lineHeight: 1,
						color: TOKENS.paperInk,
					}}
				>
					{title}
				</div>
				<div
					style={{
						fontFamily: "Inter, sans-serif",
						fontWeight: 600,
						fontSize: 26,
						letterSpacing: 2,
						color: "#5A564E",
						marginTop: 14,
						textTransform: "uppercase",
					}}
				>
					{meta}
				</div>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 88,
						lineHeight: 1,
						color: scoreColor,
						marginTop: 26,
					}}
				>
					{score}
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 28,
						letterSpacing: 1,
						color: "#5A564E",
						marginTop: 12,
					}}
				>
					{vs}
				</div>
			</div>
		</Pop>
	);
};

const FableExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S04 is opaque black.
			    Camera drift on every shot is the motion now that the animated
			    shader is gone — scale + translate must stay strictly monotonic
			    so freezedetect never flags a dead zone. Count-ups that must
			    land on a word start at shot start (Nvidia fix-loop lesson). */}

			{/* S01 — FERMAT (0.00–12.10). Frame 1 IS the hook: "1637" + the
			    equation. No product name anywhere — hold the reveal. */}
			<Sequence {...F(0, 12.1)}>
				<ShotEnter enter="none">
					<Camera
						frames={363}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, -18]]}
						yStops={[[0, 0], [1, 12]]}
					>
						{/* FIX loop 1: the small "1637" tag left the 0–2.8 s opening
						    detector-dark (freeze 0–0.57, 1.97–2.77; black 0–0.57,
						    4.0–4.77). A big Anton "1637" at shot start puts
						    ~1.3% bright pixels on screen from frame 0. */}
						<Pop at={0} top={170}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									color: TOKENS.text,
								}}
							>
								1637
							</div>
						</Pop>
						<Underline top={340} width={520} at={0} dur={2.5} />
						<KineticText
							text="A PUZZLE IN A BOOK MARGIN."
							fontSize={72}
							top={380}
							accentIdx={[1]}
							times={[2.76, 2.86, 3.12, 3.34, 3.44, 3.6]}
						/>
						<Equation top={640} times={[6.54, 7.54, 8.78]} />
						<Pop at={10.28} top={900}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 100,
									lineHeight: 1,
									color: TOKENS.accent,
								}}
							>
								n &gt; 2
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — 357 YEARS (12.10–18.16). Timeline 1637 -> 1994, count-up
			    from shot start landing on "357". */}
			<Sequence {...F(12.1, 18.16)}>
				<ShotEnter enter="slide">
					<Camera
						frames={182}
						scaleStops={[[0, 1], [1, 1.11]]}
						xStops={[[0, 0], [1, 16]]}
						yStops={[[0, 0], [1, -12]]}
					>
						<Timeline top={380} dot1994At={4.56} />
						<BigNumber
							value={357}
							decimals={0}
							from={0}
							top={680}
							startAt={0}
							dur={0.6}
							fontSize={180}
							label="YEARS"
						/>
						<MonoTag
							text="WILES · 1994"
							top={1010}
							at={3.14}
							fontSize={40}
							color={TOKENS.text}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — 30 HOURS (18.16–27.04). Count-up from shot start landing
			    on "30"; NOT A NEW PROOF chip; verification card. */}
			<Sequence {...F(18.16, 27.04)}>
				<ShotEnter enter="whip">
					<Camera
						frames={266}
						scaleStops={[[0, 1], [1, 1.14]]}
						xStops={[[0, 0], [1, -24]]}
						yStops={[[0, 0], [1, 16]]}
					>
						<BigNumber
							value={30}
							decimals={0}
							from={0}
							top={380}
							startAt={0}
							dur={2.98}
							fontSize={200}
							label="HOURS"
						/>
						<Underline top={660} width={420} at={2.98} dur={1.16} />
						<WordChip text="NOT A NEW PROOF" top={760} at={4.14} />
						<PaperCard
							title="EVERY STEP VERIFIED"
							meta="FORMALISED IN LEAN"
							top={880}
							at={7.04}
							titleSize={52}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — THE REVEAL (27.04–36.10) · BLACK STAGE, pattern interrupt.
			    "FABLE 5.2" lands when the VO first says it (28.12s). FIX loop 1:
			    the black stage opened empty for 1.08 s (black 27.03–28.13) —
			    "THAT AI IS" (the VO's own words, landing exactly on them)
			    now opens the shot so the stage is never empty. */}
			<Sequence {...F(27.04, 36.1)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera
						frames={272}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, 18]]}
						yStops={[[0, 0], [1, -14]]}
					>
						<KineticText
							text="THAT AI IS"
							fontSize={72}
							top={200}
							accentIdx={[1]}
							times={[0, 0.36, 0.7]}
						/>
						<Underline top={290} width={520} at={0} dur={1.5} />
						<KineticText
							text="FABLE 5.2"
							fontSize={130}
							top={320}
							accentIdx={[0]}
							times={[1.08, 1.42]}
						/>
						<PriceRow top={540} at={2.68} />
						<WordChip text="30% FASTER" top={760} at={2.68} accent />
						<WordChip text="20% CHEAPER" top={860} at={4.08} accent />
						<MonoTag
							text="ANTHROPIC'S OWN BENCHMARKS"
							top={960}
							at={5.62}
							fontSize={34}
							color={TOKENS.muted}
						/>
						<BigNumber
							value={13}
							decimals={0}
							from={0}
							top={1040}
							startAt={5.44}
							dur={2.02}
							fontSize={120}
							label="OF 15 BENCHMARKS"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — THE BENCHMARKS (36.10–45.42). Anthropic's OWN benchmarks
			    (vendor-run) — bars rebuilt as our own components, never a
			    screenshot. Fable yellow, rival blue. */}
			<Sequence {...F(36.1, 45.42)}>
				<ShotEnter enter="fade">
					<Camera
						frames={280}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -16]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<MonoTag
							text="ANTHROPIC'S OWN BENCHMARKS"
							top={240}
							at={0}
							fontSize={36}
							color={TOKENS.text}
						/>
						<BenchBars top={400} times={[0.56, 3.3, 5.94, 7.1]} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — THE HONEST LOSSES (45.42–53.44). Two-column split:
			    Gemini wins AutomationBench, Opus still leads Elo. */}
			<Sequence {...F(45.42, 53.44)}>
				<ShotEnter enter="punch">
					<Camera
						frames={241}
						scaleStops={[[0, 1], [1, 1.14]]}
						xStops={[[0, 0], [1, 24]]}
						yStops={[[0, 0], [1, -16]]}
					>
						<KineticText
							text="BUT NOT EVERYTHING."
							fontSize={96}
							top={240}
							accentIdx={[1]}
							times={[0, 0.16, 0.34]}
						/>
						<SplitCard
							left={60}
							at={1.56}
							title="GEMINI"
							meta="AutomationBench"
							score="53.9%"
							vs="vs FABLE 51.4%"
							scoreColor={TOKENS.accentBlue}
						/>
						<SplitCard
							left={580}
							at={3.96}
							title="OPUS"
							meta="Knowledge-work Elo"
							score="1800"
							vs="vs FABLE 1785"
							scoreColor={TOKENS.accentBlue}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — THE INDEPENDENT VERDICT (53.44–67.17). The dealt moment:
			    "65" count-up, then "$26.54" in red. Artificial Analysis,
			    independent — never mixed with Anthropic's own benchmarks. */}
			<Sequence {...F(53.44, 67.17)}>
				<ShotEnter enter="slide">
					<Camera
						frames={412}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, -18]]}
						yStops={[[0, 0], [1, 12]]}
					>
						<MonoTag
							text="THE INDEPENDENT VERDICT"
							top={240}
							at={1.1}
							fontSize={36}
							color={TOKENS.muted}
						/>
						{/* FIX loop 1: the count-up started at 57.34, leaving the
						    shot opening (53.44–54.54) and the 56.27–57.00 window
						    with only a tag + captions (freeze 53.47–54.10,
						    56.27–57.00). It now runs from shot start and LANDS
						    on "65." at 59.26. */}
						<BigNumber
							value={65}
							decimals={0}
							from={0}
							top={360}
							startAt={0}
							dur={5.82}
							fontSize={220}
							label="ARTIFICIAL ANALYSIS INDEX"
						/>
						<WordChip text="5 CLEAR OF CARBON · 60" top={700} at={7.2} />
						<Pop at={9.12} top={800}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 170,
									lineHeight: 1,
									color: TOKENS.bad,
								}}
							>
								$26.54
							</div>
						</Pop>
						<MonoTag
							text="PER TASK"
							top={990}
							at={9.12}
							fontSize={36}
							color={TOKENS.muted}
						/>
						<WordChip text="MOST EXPENSIVE WIN IN AI" top={1080} at={11.7} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
			{/* Permanent watermark (his order 2026-11-10 03:40 IST). */}
			<Watermark />
		</AbsoluteFill>
	);
};
