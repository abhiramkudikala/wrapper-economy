import {
	AbsoluteFill,
	CanvasImage,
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
	MarkerSweep,
	MonoTag,
	PaperCard,
	Pop,
	RectStamp,
	ShotEnter,
	TOKENS,
	WordChip,
	stageAt,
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

export const AppleSiriComposition = () => {
	return (
		<Composition
			id="AppleSiri"
			component={AppleSiri}
			durationInFrames={1944} // 64.80s * 30fps
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
// Sequences are CONTIGUOUS so the visual holds through VO pauses — no gaps.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// ---------------------------------------------------------------------------
// Local helpers (shot-local time via useCurrentFrame inside a Sequence).
// ---------------------------------------------------------------------------

// Img: a real photo that pops in exactly at `at` (shot-local seconds).
const Img: React.FC<{
	src: string;
	width: number;
	height: number;
	top: number;
	left: number;
	at?: number;
	brightness?: number;
	objectPosition?: string;
	/** plain: no card border/background — for logos with alpha. */
	plain?: boolean;
}> = ({src, width, height, top, left, at = 0, brightness = 1, objectPosition = "50% 50%", plain = false}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = at === 0 ? 1 : interpolate(t, [at, at + 0.22], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = at === 0 ? 1 : interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				borderRadius: plain ? 0 : 18,
				overflow: "hidden",
				border: plain ? "none" : "3px solid #3A3733",
				boxShadow: plain ? "none" : "0 18px 50px rgba(0,0,0,0.6)",
				backgroundColor: plain ? "transparent" : "#141210",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<CanvasImage
				src={staticFile(src)}
				style={{
					width: "100%",
					height: "100%",
					objectFit: "cover",
					objectPosition,
					filter: `brightness(${brightness})`,
				}}
			/>
		</div>
	);
};

// GoalChecklist: the agent visual — a goal card whose steps tick THEMSELVES
// at the given shot-local times. The concept demands a proper visual, not text.
const GoalChecklist: React.FC<{
	top: number;
	tickAts: number[];
	note?: string;
	noteAt?: number;
}> = ({top, tickAts, note, noteAt = 0}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const steps = ["Find the flights", "Book the hotel", "Set the reminder", "Pack the bag"];
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 90,
				width: 900,
				backgroundColor: "#141210",
				border: "3px solid #4A4642",
				borderRadius: 18,
				padding: "28px 34px",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 4,
					color: TOKENS.muted,
				}}
			>
				GOAL — PLAN THE TRIP
			</div>
			{steps.map((s, i) => {
				const done = t >= tickAts[i];
				const tickScale = interpolate(t, [tickAts[i], tickAts[i] + 0.2], [1.5, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={s}
						style={{display: "flex", alignItems: "center", gap: 22, marginTop: 26}}
					>
						<div
							style={{
								width: 62,
								height: 62,
								borderRadius: 12,
								border: `4px solid ${done ? TOKENS.good : "#4A4642"}`,
								backgroundColor: done ? "rgba(61,220,151,0.15)" : "transparent",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								transform: `scale(${tickScale})`,
							}}
						>
							{done && (
								<span
									style={{
										fontFamily: "Inter, sans-serif",
										fontWeight: 800,
										fontSize: 52,
										color: TOKENS.good,
										lineHeight: 1,
									}}
								>
									✓
								</span>
							)}
						</div>
						<span
							style={{
								fontFamily: "Inter, sans-serif",
								fontWeight: 600,
								fontSize: 42,
								color: done ? TOKENS.text : TOKENS.muted,
							}}
						>
							{s}
						</span>
					</div>
				);
			})}
			{note && (
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 26,
						letterSpacing: 3,
						color: TOKENS.muted,
						marginTop: 26,
						opacity: interpolate(t, [noteAt, noteAt + 0.2], [0, 1], {
							extrapolateLeft: "clamp",
							extrapolateRight: "clamp",
						}),
					}}
				>
					{note}
				</div>
			)}
		</div>
	);
};

// ProgressBar: a long-job bar that fills to 1 of 4 steps, then STOPS.
const ProgressBar: React.FC<{top: number; startAt: number; stopAt: number}> = ({
	top,
	startAt,
	stopAt,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const fill = interpolate(t, [startAt, stopAt], [0, 225], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			<div
				style={{
					width: 900,
					height: 44,
					borderRadius: 22,
					backgroundColor: "#1C1A18",
					border: "3px solid #4A4642",
					overflow: "hidden",
				}}
			>
				<div
					style={{
						width: fill,
						height: "100%",
						backgroundColor: TOKENS.bad,
						borderRadius: 22,
					}}
				/>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					marginTop: 14,
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: TOKENS.muted,
				}}
			>
				<span>STEP 1 OF 4</span>
				<span>LONG JOB — STUCK</span>
			</div>
		</div>
	);
};

// StageBg: composition-level background — dark story stage, paper for the
// proof act (35.74–47.94), black for the pattern interrupt (47.94–51.72).
const StageBg: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const stage = stageAt(t);
	const bg = stage === "paper" ? TOKENS.paper : stage === "black" ? "#000000" : TOKENS.bg;
	return <AbsoluteFill style={{backgroundColor: bg}} />;
};

// DeskArrow: the red arrow on the S07 desk draws itself over [0.3, 1.0]s.
const DeskArrow: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [0.3, 1.0], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<svg width={960} height={120} style={{position: "absolute", top: 560, left: 60}}>
			<line
				x1={390}
				y1={60}
				x2={570}
				y2={60}
				stroke="#E8442A"
				strokeWidth={10}
				strokeLinecap="round"
				pathLength={100}
				strokeDasharray={100}
				strokeDashoffset={100 * (1 - draw)}
			/>
			<path
				d="M 570 40 L 600 60 L 570 80 Z"
				fill="#E8442A"
				opacity={interpolate(t, [0.95, 1.05], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				})}
			/>
		</svg>
	);
};

// RndBars: FY2025 vs FY2026 R&D bars — the +32% as a picture, not just a number.
// Widths scale 14.5px per $B: 34.55 -> 501px, 45.77 -> 664px.
const RndBars: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const rows = [
		{label: "FY2025", value: "$34.55B", w: 501, at: 0.5, bar: "#8A8578"},
		{label: "FY2026", value: "$45.77B", w: 664, at: 2.0, bar: TOKENS.ink},
	];
	return (
		<div style={{position: "absolute", top: 660, left: 90, width: 900}}>
			{rows.map((r) => {
				const w = interpolate(t, [r.at, r.at + 0.8], [0, r.w], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const op = interpolate(t, [r.at, r.at + 0.2], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div key={r.label} style={{marginBottom: 34, opacity: op}}>
						<div
							style={{
								display: "flex",
								justifyContent: "space-between",
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.ink,
								marginBottom: 10,
							}}
						>
							<span>{r.label}</span>
							<span>{r.value}</span>
						</div>
						<div
							style={{
								width: w,
								height: 44,
								backgroundColor: r.bar,
								borderRadius: 10,
							}}
						/>
					</div>
				);
			})}
		</div>
	);
};

// ---------------------------------------------------------------------------
// The film.
// ---------------------------------------------------------------------------
const AppleSiri: React.FC = () => {
	return (
		<AbsoluteFill>
			<StageBg />

			{/* S01 — HOOK (0.00–5.14) */}
			<Sequence {...F(0, 5.14)}>
				<ShotEnter enter="none">
					<Camera frames={154} scaleStops={[[0, 1], [1, 1.05]]}>
						<KineticText
							text="STOP FIXING SIRI."
							fontSize={150}
							top={250}
							times={[3.06, 3.26, 3.6]}
						/>
						<KineticText
							text="BUILD AN AGENT."
							fontSize={150}
							top={430}
							accentIdx={[2]}
							times={[4.5, 4.72, 4.88]}
						/>
						<Img src="a06-iphone.jpg" width={960} height={540} top={640} left={60} at={0} />
						<Img
							src="a04-apple-logo.png"
							width={64}
							height={79}
							top={648}
							left={945}
							at={0}
							plain
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — 15 YEARS (5.14–8.42) */}
			<Sequence {...F(5.14, 8.42)}>
				<ShotEnter enter="none">
					<Camera frames={98} scaleStops={[[0, 1], [1, 1.04]]}>
						<BigNumber
							value={15}
							top={280}
							startAt={0.74}
							dur={0.8}
							fontSize={260}
							label="YEARS"
						/>
						<KineticText
							text="WAITS TO BE ASKED"
							fontSize={84}
							top={760}
							times={[1.8, 2.08, 2.26, 2.36]}
						/>
						<Pop at={1.8} top={1000}>
							<div
								style={{
									width: 180,
									height: 180,
									borderRadius: "50%",
									border: "6px solid #4A4642",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									color: TOKENS.muted,
								}}
							>
								?
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — QUESTION IN / ANSWER OUT (8.42–10.48) */}
			<Sequence {...F(8.42, 10.48)}>
				<ShotEnter enter="whip">
					<Camera frames={62} scaleStops={[[0, 1], [1, 1.03]]}>
						<KineticText
							text="A QUESTION IN"
							fontSize={96}
							top={380}
							times={[0, 0.14, 0.42]}
						/>
						<KineticText
							text="AN ANSWER OUT"
							fontSize={96}
							top={560}
							times={[0.86, 0.94, 1.22]}
						/>
						<Pop at={0.14} top={820} left={90}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 3,
									color: TOKENS.text,
									backgroundColor: "#1C1A18",
									border: "3px solid #4A4642",
									borderRadius: 999,
									padding: "16px 32px",
								}}
							>
								QUESTION →
							</div>
						</Pop>
						<Pop at={0.94} top={820} left={560}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 3,
									color: TOKENS.text,
									backgroundColor: "#1C1A18",
									border: "3px solid #4A4642",
									borderRadius: 999,
									padding: "16px 32px",
								}}
							>
								→ ANSWER
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — SHIPPED, STILL CAN'T (10.48–17.14) */}
			<Sequence {...F(10.48, 17.14)}>
				<ShotEnter enter="none">
					<Camera frames={200} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="SHIPPED THIS FALL"
							fontSize={96}
							top={300}
							times={[1.24, 1.58, 1.82]}
						/>
						<MonoTag
							text="SIRI AI · iOS 27 · SEPT 14, 2026"
							top={480}
							at={1.24}
							color={TOKENS.muted}
							fontSize={36}
						/>
						<ProgressBar top={620} startAt={1.24} stopAt={3.0} />
						<RectStamp text="STILL CAN'T" top={820} left={300} at={3.88} fontSize={100} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — RIVALS + THE AGENT CHECKLIST (17.14–23.68) */}
			<Sequence {...F(17.14, 23.68)}>
				<ShotEnter enter="slide">
					<Camera frames={196} scaleStops={[[0, 1], [1, 1.03]]}>
						<WordChip text="OPENAI DOTS" top={240} at={1.68} />
						<WordChip text="META MUSE" top={360} at={2.68} />
						<WordChip text="XAI GROK" top={480} at={3.22} />
						<GoalChecklist
							top={620}
							tickAts={[4.28, 4.9, 5.12, 5.46]}
							note="ILLUSTRATION · HOW AN AGENT WORKS"
							noteAt={4.28}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — TERNUS (23.68–27.70) */}
			<Sequence {...F(23.68, 27.7)}>
				<ShotEnter enter="none">
					<Camera frames={121} scaleStops={[[0, 1], [1, 1.04]]}>
						<Img src="a01-ternus.jpg" width={520} height={780} top={280} left={280} at={0.46} />
						<KineticText
							text="JOHN TERNUS"
							fontSize={80}
							top={1080}
							times={[0.46, 0.92]}
						/>
						<MonoTag text="CEO SINCE SEPT 1, 2026" top={1170} at={3.58} fontSize={36} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — THE CLOSED-DOOR DESK (27.70–32.04) */}
			<Sequence {...F(27.7, 32.04)}>
				<ShotEnter enter="punch">
					<Camera frames={130} scaleStops={[[0, 1], [1, 1.03]]}>
						<div
							style={{
								position: "absolute",
								top: 300,
								left: 60,
								width: 960,
								height: 720,
								backgroundColor: TOKENS.paper,
								borderRadius: 18,
								boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
							}}
						/>
						<Img src="a01-ternus.jpg" width={260} height={390} top={380} left={110} at={0} objectPosition="50% 20%" />
						<Pop at={1.92} top={380} left={710}>
							<div
								style={{
									width: 260,
									height: 390,
									backgroundColor: "#FFFFFF",
									border: "3px solid #3A3733",
									borderRadius: 18,
									boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
									display: "flex",
									flexDirection: "column",
									alignItems: "center",
									justifyContent: "center",
									gap: 18,
									padding: "0 20px",
								}}
							>
								<div
									style={{
										fontFamily: "Inter, sans-serif",
										fontWeight: 800,
										fontSize: 40,
										lineHeight: 1.15,
										textAlign: "center",
										color: TOKENS.paperInk,
									}}
								>
									CRAIG FEDERIGHI
								</div>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 26,
										letterSpacing: 2,
										textAlign: "center",
										color: "#5A564E",
									}}
								>
									SOFTWARE CHIEF
								</div>
							</div>
						</Pop>
						<div
							style={{
								position: "absolute",
								top: 800,
								left: 110,
								width: 260,
								textAlign: "center",
								fontFamily: "Inter, sans-serif",
								fontWeight: 800,
								fontSize: 32,
								color: TOKENS.paperInk,
							}}
						>
							TERNUS
						</div>
						<div
							style={{
								position: "absolute",
								top: 800,
								left: 710,
								width: 260,
								textAlign: "center",
								fontFamily: "Inter, sans-serif",
								fontWeight: 800,
								fontSize: 32,
								color: TOKENS.paperInk,
							}}
						>
							FEDERIGHI
						</div>
						<DeskArrow />
						<RectStamp text="PRESSED" top={1060} left={360} at={0} fontSize={96} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — ACCELERATE (32.04–35.74) */}
			<Sequence {...F(32.04, 35.74)}>
				<ShotEnter enter="none">
					<Camera frames={111} scaleStops={[[0, 1], [1, 1.03]]}>
						<PaperCard
							title="MOVE BEYOND MERE SIRI IMPROVEMENTS"
							meta="REPORTED · NOVEMBER 8, 2026"
							top={300}
							titleSize={60}
							at={0}
						/>
						<MarkerSweep at={1.04} top={344} left={90} width={900} height={190} dur={1.86} />
						<RectStamp text="ACCELERATE." top={800} left={250} at={0} fontSize={120} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — STAGE FLIP: THE MONEY (35.74–38.34) */}
			<Sequence {...F(35.74, 38.34)}>
				<ShotEnter enter="none">
					<Camera frames={78} scaleStops={[[0, 1], [1, 1.03]]}>
						<Img src="a04-apple-logo.png" width={200} height={246} top={300} left={440} at={0} plain />
						<KineticText
							text="THE MONEY IS ALREADY MOVING"
							fontSize={88}
							top={700}
							color={TOKENS.ink}
							times={[0, 0.1, 0.32, 0.62, 1.0]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — $45.8B (38.34–43.02) */}
			<Sequence {...F(38.34, 43.02)}>
				<ShotEnter enter="none">
					<Camera frames={140} scaleStops={[[0, 1], [1, 1.03]]}>
						<BigNumber
							value={45.8}
							decimals={1}
							prefix="$"
							suffix="B"
							top={320}
							startAt={0}
							dur={0.9}
							fontSize={230}
							color={TOKENS.ink}
							label="BILLION DOLLARS · R&D FY2026"
							labelColor={TOKENS.ink}
						/>
						<RndBars />
						<KineticText
							text="+32%"
							fontSize={110}
							top={950}
							color="#E8442A"
							times={[3.62]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 — THE CHECKLIST RETURNS (43.02–47.94) */}
			<Sequence {...F(43.02, 47.94)}>
				<ShotEnter enter="fade">
					<Camera frames={148} scaleStops={[[0, 1], [1, 1.03]]}>
						<KineticText
							text="AS EARLY AS NEXT YEAR"
							fontSize={84}
							top={280}
							color={TOKENS.ink}
							times={[3.04, 3.28, 3.58, 3.78, 4.0]}
						/>
						<MonoTag text="REPORTEDLY" top={420} at={3.78} color="#E8442A" fontSize={36} />
						<GoalChecklist top={520} tickAts={[1.56, 2.7, 3.28, 3.78]} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 — PATTERN INTERRUPT: THE SKEPTIC (47.94–51.72) */}
			<Sequence {...F(47.94, 51.72)}>
				<ShotEnter enter="none">
					<Camera frames={113} scaleStops={[[0, 1], [1, 1.03]]}>
						<KineticText
							text="THE CATCH:"
							fontSize={110}
							top={380}
							times={[0, 0.12]}
						/>
						<KineticText
							text="THE SKEPTIC"
							fontSize={150}
							top={620}
							color="#E8442A"
							times={[1.92, 2.42]}
						/>
						<Pop at={1.92} top={850}>
							<div
								style={{
									width: 400,
									height: 14,
									backgroundColor: "#E8442A",
									borderRadius: 7,
								}}
							/>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S13 — THE CONCERNS (51.72–55.16) */}
			<Sequence {...F(51.72, 55.16)}>
				<ShotEnter enter="none">
					<Camera frames={103} scaleStops={[[0, 1], [1, 1.03]]}>
						<MonoTag text="WHAT WORRIES HIM" top={260} at={0} color={TOKENS.muted} fontSize={40} />
						<WordChip text="PRIVACY" top={400} at={0} />
						<WordChip text="SECURITY" top={540} at={0.92} />
						<WordChip text="JOBS" top={680} at={2.56} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S14 — ROCKWELL MAY LEAVE (55.16–59.92) */}
			<Sequence {...F(55.16, 59.92)}>
				<ShotEnter enter="slide">
					<Camera frames={143} scaleStops={[[0, 1], [1, 1.03]]}>
						<Img src="a03-rockwell.jpg" width={900} height={506} top={300} left={90} at={0.5} />
						<MonoTag
							text="MIKE ROCKWELL · SIRI ENGINEERING"
							top={840}
							at={0.5}
							fontSize={36}
						/>
						<KineticText
							text="MAY WALK AWAY NEXT YEAR"
							fontSize={80}
							top={960}
							times={[3.06, 3.18, 3.4, 3.66, 3.9]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S15 — ANSWERING VS FINISHING (59.92–62.46) */}
			<Sequence {...F(59.92, 62.46)}>
				<ShotEnter enter="none">
					<Camera frames={76} scaleStops={[[0, 1], [1, 1.02]]}>
						<KineticText
							text="SIRI SPENT 15 YEARS ANSWERING"
							fontSize={88}
							top={280}
							times={[0, 0.32, 0.64, 1.02, 1.36]}
						/>
						<Pop at={0.32} top={520} left={60}>
							<div
								style={{
									width: 460,
									height: 640,
									backgroundColor: "#1C1A18",
									border: "3px solid #4A4642",
									borderRadius: 18,
									padding: "40px 30px",
								}}
							>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 3,
										color: TOKENS.muted,
									}}
								>
									THE OLD SIRI
								</div>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 120,
										color: TOKENS.muted,
										marginTop: 60,
										textAlign: "center",
									}}
								>
									?
								</div>
								<div
									style={{
										fontFamily: "Inter, sans-serif",
										fontWeight: 600,
										fontSize: 36,
										color: TOKENS.muted,
										marginTop: 60,
										textAlign: "center",
									}}
								>
									ASK → ANSWER
									<br />
									ONE STEP AT A TIME
								</div>
							</div>
						</Pop>
						<Pop at={0.32} top={520} left={560}>
							<div
								style={{
									width: 460,
									height: 640,
									backgroundColor: "#0F2A1E",
									border: `3px solid ${TOKENS.good}`,
									borderRadius: 18,
									padding: "40px 30px",
								}}
							>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 3,
										color: TOKENS.good,
									}}
								>
									THE AGENT
								</div>
								{["GOAL SET", "STEPS DONE", "NO HAND-HOLDING"].map((r) => (
									<div
										key={r}
										style={{
											display: "flex",
											alignItems: "center",
											gap: 18,
											marginTop: 44,
										}}
									>
										<span
											style={{
												fontFamily: "Inter, sans-serif",
												fontWeight: 800,
												fontSize: 56,
												color: TOKENS.good,
												lineHeight: 1,
											}}
										>
											✓
										</span>
										<span
											style={{
												fontFamily: "Inter, sans-serif",
												fontWeight: 700,
												fontSize: 36,
												color: TOKENS.text,
											}}
										>
											{r}
										</span>
									</div>
								))}
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S16 — CLOSER: FINISH THE JOB (62.46–64.80) */}
			<Sequence {...F(62.46, 64.8)}>
				<ShotEnter enter="punch">
					<Camera frames={70} scaleStops={[[0, 1], [1, 1.04]]}>
						<Img src="a06-iphone.jpg" width={760} height={428} top={280} left={160} at={0} />
						<Img
							src="a04-apple-logo.png"
							width={64}
							height={79}
							top={288}
							left={845}
							at={0}
							plain
						/>
						<KineticText
							text="FINISH THE JOB."
							fontSize={120}
							top={820}
							accentIdx={[2]}
							times={[1.46, 1.66, 1.82]}
						/>
						<Pop at={1.46} top={1060}>
							<div
								style={{
									display: "flex",
									justifyContent: "center",
									gap: 30,
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 64,
									color: TOKENS.good,
								}}
							>
								<span>✓</span>
								<span>✓</span>
								<span>✓</span>
								<span>✓</span>
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			<Captions />
		</AbsoluteFill>
	);
};
