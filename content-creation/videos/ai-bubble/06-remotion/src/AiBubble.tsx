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
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S04 covers it with opaque black. No ShaderBackground/Pixelfx.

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

export const AiBubbleComposition = () => {
	return (
		<Composition
			id="AiBubbleExplainer"
			component={AiBubbleExplainer}
			durationInFrames={1881} // 62.69s * 30fps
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

// CapexBars: Big Four capex 2024 $251B / 2025 $411B / 2026 $700B+ (guidance).
// Bars grow word-timed at `times` (shot-local seconds). Code-drawn diagram.
const CapexBars: React.FC<{top: number; times: number[]}> = ({top, times}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const bars = [
		{label: "$251B", year: "2024", sub: "", h: 130, color: "#4A4642"},
		{label: "$411B", year: "2025", sub: "", h: 210, color: TOKENS.accent},
		{label: "$700B+", year: "2026", sub: "GUIDANCE", h: 350, color: TOKENS.accentBlue},
	];
	const baseY = 520;
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 4,
					color: TOKENS.muted,
					textAlign: "center",
					marginBottom: 24,
				}}
			>
				BIG FOUR CAPEX · $ BILLION
			</div>
			<div style={{display: "flex", alignItems: "flex-end", gap: 60, height: baseY}}>
				{bars.map((b, i) => {
					const grow = interpolate(t, [times[i], times[i] + 0.8], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					const labelOp = interpolate(t, [times[i] + 0.6, times[i] + 0.8], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					return (
						<div key={b.year} style={{width: 260, textAlign: "center"}}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 64,
									color: i === 1 ? TOKENS.accent : TOKENS.text,
									opacity: labelOp,
									lineHeight: 1,
									marginBottom: 12,
								}}
							>
								{b.label}
							</div>
							<div
								style={{
									height: Math.max(2, b.h * grow),
									backgroundColor: b.color,
									borderRadius: 10,
									border: i === 2 ? `3px dashed ${TOKENS.text}` : "none",
								}}
							/>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 30,
									letterSpacing: 2,
									color: TOKENS.muted,
									marginTop: 14,
									opacity: labelOp,
								}}
							>
								{b.year}
							</div>
							{b.sub && (
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 26,
										letterSpacing: 2,
										color: TOKENS.accentBlue,
										marginTop: 4,
										opacity: labelOp,
									}}
								>
									{b.sub}
								</div>
							)}
						</div>
					);
				})}
			</div>
		</div>
	);
};

// LoopDiagram: NVDA -> OPENAI money loop. OPENAI box pops at `openAt`,
// NVDA box at `nvdaAt`, arrow + label at `labelAt` (all shot-local seconds).
const LoopDiagram: React.FC<{
	top: number;
	openAt: number;
	nvdaAt: number;
	labelAt: number;
}> = ({top, openAt, nvdaAt, labelAt}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const box = (at: number) => ({
		scale: interpolate(t, [at, at + 0.22], [1.35, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
		opacity: interpolate(t, [at, at + 0.1], [0, 1], {
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		}),
	});
	const arrow = interpolate(t, [labelAt, labelAt + 0.6], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const labelOp = interpolate(t, [labelAt, labelAt + 0.15], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const nvda = box(nvdaAt);
	const openai = box(openAt);
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			<div style={{display: "flex", alignItems: "center", gap: 16}}>
				<div
					style={{
						width: 330,
						backgroundColor: "#141C33",
						border: `3px solid ${TOKENS.accentBlue}`,
						borderRadius: 16,
						padding: "22px 20px",
						textAlign: "center",
						opacity: nvda.opacity,
						transform: `scale(${nvda.scale})`,
					}}
				>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 44,
							letterSpacing: 2,
							color: TOKENS.text,
						}}
					>
						NVIDIA
					</div>
					<div
						style={{
							fontFamily: "Inter, sans-serif",
							fontWeight: 600,
							fontSize: 26,
							color: TOKENS.muted,
							marginTop: 6,
						}}
					>
						sells the chips
					</div>
				</div>
				<svg width={180} height={60} viewBox="0 0 180 60">
					<line
						x1={8}
						y1={30}
						x2={8 + 150 * arrow}
						y2={30}
						stroke={TOKENS.accent}
						strokeWidth={7}
						strokeLinecap="round"
					/>
					<polygon
						points="158,14 178,30 158,46"
						fill={TOKENS.accent}
						opacity={arrow}
					/>
				</svg>
				<div
					style={{
						width: 330,
						backgroundColor: "#141C33",
						border: `3px solid ${TOKENS.accentBlue}`,
						borderRadius: 16,
						padding: "22px 20px",
						textAlign: "center",
						opacity: openai.opacity,
						transform: `scale(${openai.scale})`,
					}}
				>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 44,
							letterSpacing: 2,
							color: TOKENS.text,
						}}
					>
						OPENAI
					</div>
					<div
						style={{
							fontFamily: "Inter, sans-serif",
							fontWeight: 600,
							fontSize: 26,
							color: TOKENS.muted,
							marginTop: 6,
						}}
					>
						buys the chips
					</div>
				</div>
			</div>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 32,
					letterSpacing: 2,
					color: TOKENS.accent,
					textAlign: "center",
					marginTop: 18,
					opacity: labelOp,
				}}
			>
				$30B EQUITY + $105B GUARANTEES (CAP)
			</div>
		</div>
	);
};

// PeBars: horizontal P/E comparison — NVIDIA ~24x vs CISCO 2000 ~240x.
// Bars grow word-timed at `times` (shot-local seconds).
const PeBars: React.FC<{top: number; times: number[]}> = ({top, times}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const rows = [
		{label: "NVIDIA", value: "24×", w: 130, color: TOKENS.good},
		{label: "CISCO · 2000", value: "240×", w: 700, color: TOKENS.bad},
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
					<div key={r.label} style={{marginBottom: 36, opacity: labelOp}}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.text,
								marginBottom: 10,
							}}
						>
							<span>{r.label}</span>
							<span style={{color: r.color}}>{r.value} EARNINGS</span>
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

const AiBubbleExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S04 is opaque black.
			    Camera drift on every shot is the motion now that the animated
			    shader is gone — scale + translate must stay strictly monotonic
			    so freezedetect never flags a dead zone. */}

			{/* S01 — HOOK (0.00–4.28). Frame 1 IS the hook: words + real
			    data-centre photo. "AI bubble" and Nvidia appear NOWHERE here. */}
			<Sequence {...F(0, 4.28)}>
				<ShotEnter enter="none">
					<Camera
						frames={128}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<KineticText
							text="SEVEN HUNDRED BILLION DOLLARS A YEAR."
							fontSize={76}
							top={230}
							accentIdx={[2]}
							times={[0, 0.21, 0.42, 0.71, 1.0, 1.56]}
						/>
						<KineticText
							text="AND NOBODY KNOWS IF IT PAYS."
							fontSize={76}
							top={470}
							accentIdx={[1]}
							times={[2.24, 2.4, 2.72, 3.06, 3.3, 3.4]}
						/>
						<PhotoCard
							src="a01-datacenter.jpg"
							width={900}
							height={420}
							top={700}
							objectPosition="50% 40%"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — REVEAL + CAPEX (4.28–14.96). THE REVEAL: "THE AI BUBBLE"
			    lands when the VO first says "bubble" (5.50s). */}
			<Sequence {...F(4.28, 14.96)}>
				<ShotEnter enter="slide">
					<Camera
						frames={320}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<KineticText
							text="THE AI BUBBLE"
							fontSize={88}
							top={240}
							accentIdx={[2]}
							times={[1.1, 1.16, 1.22]}
						/>
						<CapexBars top={480} times={[2.04, 3.3, 8.94]} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — OPENAI + THE LOOP (14.96–24.58) */}
			<Sequence {...F(14.96, 24.58)}>
				<ShotEnter enter="whip">
					<Camera
						frames={289}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -14]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<PhotoCard
							src="a02-gpu.png"
							width={900}
							height={240}
							top={190}
							objectPosition="50% 45%"
						/>
						<PaperCard
							title="OPENAI — $1.25T VALUATION"
							meta="REPORTED · FIRST CLOSE $11B"
							top={470}
							at={0}
							titleSize={52}
						/>
						<MonoTag
							text="NVIDIA — FIRST $5T COMPANY · OCT 29, 2025"
							top={790}
							at={5.14}
							fontSize={32}
							color={TOKENS.text}
						/>
						<LoopDiagram top={880} openAt={0} nvdaAt={5.14} labelAt={7.6} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — THE CASE AGAINST (24.58–38.74) · BLACK STAGE, pattern interrupt.
			    FIX (QA round 1): the $216B count-up starts at shot start (startAt 0,
			    dur 2.72 — it LANDS exactly on the word at 27.30) so the shot is
			    never an empty black frame, and the label is a separate MonoTag
			    landing on the "Nvidia" word (26.54). Stronger camera drift
			    (1→1.12 + translate) keeps pixels moving after the count lands. */}
			<Sequence {...F(24.58, 38.74)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera
						frames={425}
						scaleStops={[[0, 1], [1, 1.12]]}
						xStops={[[0, 0], [1, 16]]}
						yStops={[[0, 0], [1, -12]]}
					>
						<BigNumber
							value={216}
							decimals={0}
							prefix="$"
							suffix="B"
							from={0}
							top={250}
							startAt={0}
							dur={2.72}
							fontSize={170}
						/>
						<MonoTag
							text="NVIDIA REVENUE · FISCAL 2026"
							top={470}
							at={1.96}
							fontSize={40}
							color={TOKENS.text}
						/>
						<WordChip text="+65% IN ONE YEAR" top={580} at={5.66} accent />
						<PeBars top={700} times={[8.1, 12.48]} />
						<MonoTag
							text="P/E AS OF NOV 6, 2026"
							top={1060}
							at={8.1}
							fontSize={32}
							color={TOKENS.muted}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — REAL USERS, REAL REVENUE (38.74–45.88) */}
			<Sequence {...F(38.74, 45.88)}>
				<ShotEnter enter="fade">
					<Camera
						frames={214}
						scaleStops={[[0, 1], [1, 1.09]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<PaperCard
							title="OPENAI — $13B REVENUE"
							meta="REAL REVENUE · 2025"
							top={300}
							at={0.16}
							titleSize={56}
						/>
						<BigNumber
							value={1}
							decimals={0}
							suffix="B"
							from={0}
							top={640}
							startAt={2.9}
							dur={1.2}
							fontSize={200}
							label="PEOPLE USE CHATGPT EVERY WEEK"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — THE DOT-COM MIRROR (45.88–56.70) */}
			<Sequence {...F(45.88, 56.7)}>
				<ShotEnter enter="slide">
					<Camera
						frames={325}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<PhotoCard
							src="a03-trading-floor.jpg"
							width={900}
							height={300}
							top={200}
							objectPosition="50% 30%"
						/>
						<MonoTag
							text="NASDAQ · MAR 2000 → OCT 2002"
							top={540}
							at={1.08}
							fontSize={34}
							color={TOKENS.text}
						/>
						<BigNumber
							value={78}
							decimals={0}
							prefix="-"
							suffix="%"
							from={0}
							top={620}
							startAt={0.5}
							dur={1.2}
							fontSize={190}
							label="NASDAQ PEAK → TROUGH"
						/>
						<WordChip text="≈ $5 TRILLION LOST · ESTIMATED" top={960} at={2.9} accent />
						<MonoTag
							text="AMAZON −94% · FIRST PROFIT Q4 2001"
							top={1070}
							at={6.34}
							fontSize={34}
							color={TOKENS.accent}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — PAYOFF (56.70–62.69) */}
			<Sequence {...F(56.7, 62.69)}>
				<ShotEnter enter="punch">
					<Camera
						frames={180}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<KineticText
							text="MAYBE THE PRICE IS."
							fontSize={72}
							top={250}
							accentIdx={[2]}
							times={[1.12, 1.36, 1.54, 1.84]}
						/>
						<KineticText
							text="THE IDEA ISN'T."
							fontSize={96}
							top={470}
							accentIdx={[1]}
							times={[2.54, 2.66, 3.04]}
						/>
						<MonoTag
							text="BUBBLES POP. THE INTERNET DIDN'T."
							top={700}
							at={3.78}
							fontSize={40}
							color={TOKENS.bad}
						/>
						<PhotoCard
							src="a01-datacenter.jpg"
							width={900}
							height={220}
							top={900}
							objectPosition="50% 60%"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
		</AbsoluteFill>
	);
};
