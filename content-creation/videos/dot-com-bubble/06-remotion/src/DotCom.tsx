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
	ShotEnter,
	TOKENS,
	WordChip,
	PaperCard,
} from "./components";
import {ShaderBackground} from "./ShaderBackground";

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

export const DotComComposition = () => {
	return (
		<Composition
			id="DotComExplainer"
			component={DotComExplainer}
			durationInFrames={2010} // 67.00s * 30fps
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

// RiseChart: Nasdaq 750 -> 5,048. Line draws left-to-right starting at `at`
// (shot-local seconds) over 1.4s. Code-drawn diagram, not a screenshot.
const RiseChart: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [at, at + 1.4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const dotOp = interpolate(t, [at + 1.4, at + 1.55], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 60, width: 960}}>
			<svg width={960} height={260} viewBox="0 0 960 260">
				<line x1={0} y1={230} x2={960} y2={230} stroke="#4A4642" strokeWidth={3} />
				<path
					d="M 20 225 L 260 195 L 480 155 L 700 95 L 940 25"
					fill="none"
					stroke={TOKENS.good}
					strokeWidth={10}
					strokeLinecap="round"
					strokeLinejoin="round"
					pathLength={1000}
					strokeDasharray={1000}
					strokeDashoffset={1000 * (1 - draw)}
				/>
				<circle cx={940} cy={25} r={16} fill={TOKENS.accent} opacity={dotOp} />
				<circle cx={20} cy={225} r={12} fill={TOKENS.muted} opacity={dotOp} />
			</svg>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 32,
					letterSpacing: 3,
					color: TOKENS.muted,
					marginTop: 10,
					opacity: dotOp,
				}}
			>
				<span>750 · 1995</span>
				<span style={{color: TOKENS.text}}>5,048 · MAR 2000</span>
			</div>
		</div>
	);
};

// FallChart: Nasdaq 5,048 -> 1,114. Line draws left-to-right starting at `at`
// (shot-local seconds) over 2.0s.
const FallChart: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [at, at + 2.0], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const dotOp = interpolate(t, [at + 2.0, at + 2.15], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 60, width: 960}}>
			<svg width={960} height={200} viewBox="0 0 960 200">
				<line x1={0} y1={20} x2={960} y2={20} stroke="#4A4642" strokeWidth={3} />
				<path
					d="M 20 25 L 260 60 L 480 105 L 700 150 L 940 180"
					fill="none"
					stroke={TOKENS.bad}
					strokeWidth={10}
					strokeLinecap="round"
					strokeLinejoin="round"
					pathLength={1000}
					strokeDasharray={1000}
					strokeDashoffset={1000 * (1 - draw)}
				/>
				<circle cx={940} cy={180} r={16} fill={TOKENS.bad} opacity={dotOp} />
				<circle cx={20} cy={25} r={12} fill={TOKENS.accent} opacity={dotOp} />
			</svg>
		</div>
	);
};

// PillsRow: three mono pills in one row, each popping at its own shot-local
// time (word-timed to "revenue" / "profit" / "plan").
const PillsRow: React.FC<{top: number; times: number[]}> = ({top, times}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const labels = ["NO REVENUE", "NO PROFIT", "NO PLAN"];
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				gap: 12,
				pointerEvents: "none",
			}}
		>
			{labels.map((label, i) => {
				const scale = interpolate(t, [times[i], times[i] + 0.22], [1.35, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const opacity = interpolate(t, [times[i], times[i] + 0.1], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={label}
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 34,
							letterSpacing: 2,
							color: TOKENS.text,
							backgroundColor: "#1C1A18",
							border: "3px solid #4A4642",
							borderRadius: 999,
							padding: "10px 18px",
							opacity,
							transform: `scale(${scale})`,
						}}
					>
						{label}
					</div>
				);
			})}
		</div>
	);
};

const DotComExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Aurora shader at COMPOSITION level so its time is absolute and
			    never jumps at shot boundaries. S04 covers it with opaque black. */}
			<ShaderBackground />

			{/* S01 — HOOK (0.00–6.66). Frame 1 IS the hook: words + real dog
			    photo. The words "dot-com bubble" appear NOWHERE in this shot. */}
			<Sequence {...F(0, 6.66)}>
				<ShotEnter enter="none">
					<Camera frames={200} scaleStops={[[0, 1], [1, 1.06]]}>
						<KineticText
							text="NOBODY MADE MONEY SELLING DOG FOOD ONLINE."
							fontSize={84}
							top={250}
							accentIdx={[4]}
							times={[0, 0.28, 0.62, 0.94, 1.34, 1.7, 1.96]}
						/>
						<PhotoCard
							src="a01-dog.jpg"
							width={900}
							height={440}
							top={640}
							objectPosition="50% 30%"
						/>
						<WordChip text="$300M+ MARKET CAP AFTER IPO" top={1120} at={4.28} accent />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — WHAT INFLATED (6.66–20.64). THE REVEAL: "THE DOT-COM
			    BUBBLE" lands when the VO first says "dot-com" (11.20s). */}
			<Sequence {...F(6.66, 20.64)}>
				<ShotEnter enter="slide">
					<Camera frames={419} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="THE DOT-COM BUBBLE"
							fontSize={80}
							top={250}
							accentIdx={[1]}
							times={[4.42, 4.54, 4.94]}
						/>
						<PillsRow top={430} times={[6.56, 7.24, 8.0]} />
						<RiseChart at={10.58} top={560} />
						<BigNumber
							value={5048}
							decimals={0}
							from={0}
							top={900}
							startAt={11.46}
							dur={1.2}
							fontSize={170}
							label="NASDAQ · MARCH 2000"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — THE POP (20.64–34.48) */}
			<Sequence {...F(20.64, 34.48)}>
				<ShotEnter enter="whip">
					<Camera frames={415} scaleStops={[[0, 1], [1, 1.03]]}>
						<MonoTag
							text="MARCH 10, 2000 → OCTOBER 9, 2002"
							top={250}
							at={2.74}
							fontSize={38}
							color={TOKENS.text}
						/>
						<KineticText
							text="5,048"
							fontSize={150}
							top={360}
							accentIdx={[0]}
							times={[4.74]}
						/>
						<FallChart at={4.32} top={600} />
						<BigNumber
							value={1114}
							decimals={0}
							from={5048}
							top={840}
							startAt={6.42}
							dur={2.0}
							fontSize={190}
							label="NASDAQ · OCTOBER 9, 2002"
						/>
						<WordChip text="DOWN 78%" top={1140} at={10.48} accent />
						<MonoTag
							text="≈ $5 TRILLION LOST · ESTIMATED"
							top={310}
							at={11.84}
							fontSize={34}
							color={TOKENS.accent}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — WHAT POPPED (34.48–47.36) · BLACK STAGE, pattern interrupt */}
			<Sequence {...F(34.48, 47.36)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera frames={386} scaleStops={[[0, 1], [1, 1.05]]}>
						<PhotoCard
							src="a03-warehouse.jpg"
							width={900}
							height={260}
							top={200}
							objectPosition="50% 40%"
						/>
						<PaperCard
							title="PETS.COM — 268 DAYS"
							meta="FEB 2000 → NOV 2000 BANKRUPT"
							top={500}
							at={0.66}
							titleSize={56}
						/>
						<PaperCard
							title="WEBVAN"
							meta="$1.2B BURNED · BANKRUPT JUL 2001"
							top={760}
							at={5.48}
							titleSize={56}
						/>
						<PaperCard
							title="ETOYS"
							meta="BANKRUPT 2001 · $247M IN DEBT"
							top={1020}
							at={9.76}
							titleSize={56}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — WHAT SURVIVED (47.36–61.72) */}
			<Sequence {...F(47.36, 61.72)}>
				<ShotEnter enter="fade">
					<Camera frames={431} scaleStops={[[0, 1], [1, 1.04]]}>
						<PhotoCard
							src="a04-boxes.jpg"
							width={900}
							height={420}
							top={200}
							objectPosition="50% 50%"
						/>
						<BigNumber
							value={94}
							decimals={0}
							prefix="-"
							suffix="%"
							from={0}
							top={660}
							startAt={1.86}
							dur={1.2}
							fontSize={200}
							label="AMAZON'S STOCK"
						/>
						<MonoTag
							text="FIRST PROFIT · Q4 2001"
							top={960}
							at={7.78}
							fontSize={38}
							color={TOKENS.accent}
						/>
						<MonoTag
							text="CISCO — THE MOST VALUABLE COMPANY ON EARTH"
							top={1050}
							at={10.08}
							fontSize={32}
							color={TOKENS.text}
						/>
						<MonoTag
							text="STILL HERE TOO"
							top={1150}
							at={12.96}
							fontSize={36}
							color={TOKENS.accent}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — PAYOFF (61.72–67.00) */}
			<Sequence {...F(61.72, 67.0)}>
				<ShotEnter enter="punch">
					<Camera frames={158} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="THE BUBBLE WASN'T THE INTERNET."
							fontSize={72}
							top={250}
							accentIdx={[1]}
							times={[0, 0.12, 0.32, 0.76, 0.86]}
						/>
						<MonoTag
							text="IT WAS THE PRICE."
							top={480}
							at={1.66}
							fontSize={40}
							color={TOKENS.muted}
						/>
						<KineticText
							text="THE IDEA SURVIVED."
							fontSize={96}
							top={620}
							accentIdx={[1]}
							times={[2.9, 3.02, 3.4]}
						/>
						<MonoTag
							text="THE HYPE DIDN'T."
							top={830}
							at={4.46}
							fontSize={44}
							color={TOKENS.bad}
						/>
						<PhotoCard
							src="a02-trading-floor.jpg"
							width={900}
							height={220}
							top={980}
							objectPosition="50% 20%"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
		</AbsoluteFill>
	);
};
