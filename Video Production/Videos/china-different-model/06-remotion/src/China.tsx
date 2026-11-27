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
	MonoTag,
	Pop,
	RectStamp,
	ShotEnter,
	TOKENS,
	Watermark,
	WordChip,
} from "./components";
// NO animated background (upload-77): static solid #0B0D10 stages only.
// All figures rebuilt as our own readable components — no screenshot zooms.
// Watermark + word-synced SelectionBox captions at composition level.
// VO mixed in post (mix_and_norm.sh) — this render is silent.

// Local fonts (woff2 in public/fonts/).
await loadFont({family: "Anton", url: staticFile("fonts/Anton-Regular.woff2")});
await loadFont({family: "Inter", url: staticFile("fonts/Inter-Variable.woff2"), weight: "800"});
await loadFont({family: "Inter", url: staticFile("fonts/Inter-Variable.woff2"), weight: "600"});
await loadFont({family: "Inter", url: staticFile("fonts/Inter-Variable.woff2"), weight: "700"});
await loadFont({family: "JetBrains Mono", url: staticFile("fonts/JetBrainsMono-Variable.woff2"), weight: "700"});

export const ChinaComposition = () => {
	return (
		<Composition
			id="ChinaDifferentModel"
			component={ChinaExplainer}
			durationInFrames={2124} // 70.8s * 30fps (VO 70.60s, Chatterbox TTS default)
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// ---------------------------------------------------------------------------
// LayerDiagram: the 4-layer continuity device.
// Rows: 01 MODELS / 02 OPEN WEIGHTS / 03 FACTORIES / 04 PLAN + ENERGY.
// `lit` marks which layers are active; `at` = shot-local times each lights.
// ---------------------------------------------------------------------------
const LAYERS = ["01  MODELS", "02  OPEN WEIGHTS", "03  FACTORIES", "04  PLAN + ENERGY"];
const LayerDiagram: React.FC<{top: number; litAt: number[]}> = ({top, litAt}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<div style={{position: "absolute", top, left: 90, width: 900}}>
			{LAYERS.map((label, i) => {
				const on = t >= litAt[i];
				const op = interpolate(t, [litAt[i], litAt[i] + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={label}
						style={{
							display: "flex",
							alignItems: "center",
							height: 110,
							marginBottom: 18,
							borderRadius: 14,
							paddingLeft: 30,
							backgroundColor: on ? "#1A2B12" : "#17181C",
							border: `3px solid ${on ? TOKENS.good : "#3A3733"}`,
							opacity: litAt[i] === 0 ? 1 : op,
						}}
					>
						<span
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 44,
								letterSpacing: 2,
								color: on ? TOKENS.good : TOKENS.muted,
							}}
						>
							{label}
						</span>
						{on && (
							<span
								style={{
									marginLeft: "auto",
									marginRight: 26,
									fontFamily: "Anton, sans-serif",
									fontSize: 44,
									color: TOKENS.good,
								}}
							>
								✓
							</span>
						)}
					</div>
				);
			})}
		</div>
	);
};

// ---------------------------------------------------------------------------
// HBar: a horizontal bar that draws left-to-right at `at` (shot-local s).
// ---------------------------------------------------------------------------
const HBar: React.FC<{
	top: number;
	label: string;
	value: string;
	width: number;
	at: number;
	color?: string;
}> = ({top, label, value, width, at, color = TOKENS.accentBlue}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const draw = interpolate(t, [at, at + 0.9], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const op = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 90, width: 900, opacity: op}}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 2,
					color: TOKENS.text,
					marginBottom: 12,
				}}
			>
				<span>{label}</span>
				<span style={{color: TOKENS.accent}}>{value}</span>
			</div>
			<div style={{width: 900, height: 54, backgroundColor: "#22211F", borderRadius: 8}}>
				<div
					style={{
						width: Math.max(4, width * draw),
						height: 54,
						backgroundColor: color,
						borderRadius: 8,
					}}
				/>
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// PhotoFull: full-bleed photo with a dark scrim at the bottom for numbers.
// ---------------------------------------------------------------------------
const PhotoFull: React.FC<{src: string; objectPosition?: string}> = ({src, objectPosition = "50% 50%"}) => {
	return (
		<>
			<CanvasImage
				src={staticFile(src)}
				style={{width: "100%", height: "100%", objectFit: "cover", objectPosition}}
			/>
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 0,
					bottom: 0,
					backgroundColor: "rgba(0,0,0,0.42)",
				}}
			/>
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					bottom: 0,
					height: 900,
					background:
						"linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0) 100%)",
				}}
			/>
		</>
	);
};

const ChinaExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* S01 — HOOK (0–5.36). Frame 1 IS the hook: "A DIFFERENT" + LEVEL pops on the word "level." (4.46). No country name, flag or logo
			    in frame 1 — hold the reveal; "China" is first named in VO. */}
			<Sequence {...F(0.0, 5.36)}>
				<ShotEnter enter="none">
					<Camera frames={161} scaleStops={[[0, 1], [1, 1.1]]} xStops={[[0, 0], [1, -14]]} yStops={[[0, 0], [1, 10]]}>
						<Pop at={0} top={560}>
							<div style={{fontFamily: "Anton, sans-serif", fontSize: 150, lineHeight: 0.98, letterSpacing: 2, color: TOKENS.text, textAlign: "center"}}>
								A DIFFERENT
							</div>
						</Pop>
						<KineticText text="LEVEL" fontSize={240} top={760} accentIdx={[0]} times={[4.46]} />
						<MonoTag text="THE AI RACE ISN'T ONE RACE" top={1080} at={2.3} color={TOKENS.muted} fontSize={38} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — FOUR LAYERS (5.36–8.0). Diagram strip appears; layer 1 lights exactly on "gap" (8.0). */}
			<Sequence {...F(5.36, 8.0)}>
				<ShotEnter enter="slide">
					<Camera frames={79} scaleStops={[[0, 1], [1, 1.08]]} xStops={[[0, 0], [1, 10]]} yStops={[[0, 0], [1, -8]]}>
						<MonoTag text="FOUR LAYERS. NOT ONE RACE." top={300} at={0} fontSize={44} />
						<LayerDiagram top={480} litAt={[2.64, 99, 99, 99]} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — THE GAP CLOSED (8.0–15.7). Rebuilt Stanford chart:
			    2023 bar draws at 8.0, 2026 bar at 10.72, "2.7%" lands 11.45. */}
			<Sequence {...F(8.0, 15.7)}>
				<ShotEnter enter="punch">
					<Camera frames={231} scaleStops={[[0, 1], [1, 1.09]]} xStops={[[0, 0], [1, -12]]} yStops={[[0, 0], [1, 8]]}>
						<MonoTag text="STANFORD AI INDEX 2026" top={260} at={0} color={TOKENS.accent} fontSize={40} />
						<HBar top={420} label="MAY 2023" value="17.5–31.6 PTS" width={760} at={0} color={TOKENS.bad} />
						<HBar top={620} label="MAR 2026" value="2.7%" width={70} at={2.72} color={TOKENS.good} />
						<BigNumber value={2.7} decimals={1} suffix="%" top={820} startAt={3.45} dur={0.9} fontSize={260} label="US LEAD OVER TOP CHINESE MODEL" color={TOKENS.good} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — OPEN WEIGHTS (15.7–22.08). DeepSeek + Qwen cards;
			    "OPEN WEIGHTS" stamp lands on "open" (20.44 → local 4.74). */}
			<Sequence {...F(15.7, 22.08)}>
				<ShotEnter enter="whip">
					<Camera frames={191} scaleStops={[[0, 1], [1, 1.1]]} xStops={[[0, 0], [1, 12]]} yStops={[[0, 0], [1, -10]]}>
						<Pop at={0} top={330}>
							<div style={{fontFamily: "Anton, sans-serif", fontSize: 120, lineHeight: 1, color: TOKENS.text, textAlign: "center"}}>
								DEEPSEEK R1
							</div>
						</Pop>
						<MonoTag text="REASONING MODEL — GIVEN AWAY FREE" top={500} at={2.47} fontSize={36} color={TOKENS.muted} />
						<Pop at={3.0} top={620}>
							<div style={{fontFamily: "Anton, sans-serif", fontSize: 120, lineHeight: 1, color: TOKENS.text, textAlign: "center"}}>
								QWEN
							</div>
						</Pop>
						<MonoTag text="ALIBABA — APACHE 2.0" top={790} at={3.36} fontSize={36} color={TOKENS.muted} />
						<RectStamp text="OPEN WEIGHTS" top={950} left={300} at={4.74} color={TOKENS.good} fontSize={72} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — A BILLION DOWNLOADS (22.08–25.9). Counter ticks 0 → 1.0B
			    starting on "passed" (22.86 → local 0.78); tag on "overtaking". */}
			<Sequence {...F(22.08, 25.9)}>
				<ShotEnter enter="fade">
					<Camera frames={115} scaleStops={[[0, 1], [1, 1.07]]} xStops={[[0, 0], [1, -10]]} yStops={[[0, 0], [1, 6]]}>
						<BigNumber value={1} decimals={1} suffix="B+" top={420} startAt={0.78} dur={1.3} fontSize={300} label="QWEN DOWNLOADS" color={TOKENS.accent} />
						<WordChip text="OVERTAKING META'S LLAMA" top={980} at={1.96} accent />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — THE FACTORY FLOOR (25.9–39.94). Pattern interrupt:
			    real robot photo full-bleed. 295,000 count-up starts on "China" (27.64 → local 1.74); 34,000 at 31.86 (local 5.96); 9× stamp at 33.98 (local 8.08); FACTORY FLOOR 38.66. */}
			<Sequence {...F(25.9, 39.94)}>
				<ShotEnter enter="none">
					<Camera frames={421} scaleStops={[[0, 1], [1, 1.12]]} xStops={[[0, 0], [1, 16]]} yStops={[[0, 0], [1, -12]]}>
						<PhotoFull src="a02-robot.jpg" />
						<BigNumber value={295000} top={700} startAt={1.74} dur={1.6} fontSize={210} label="CHINA — INDUSTRIAL ROBOTS, 2024" color={TOKENS.accent} />
						<MonoTag text="AMERICA — 34,000" top={1040} at={5.96} fontSize={44} />
						<RectStamp text="9×" top={480} left={420} at={8.08} color={TOKENS.accent} fontSize={150} />
						<KineticText text="FACTORY FLOOR" fontSize={96} top={1150} times={[12.76, 13.0]} color={TOKENS.text} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — THE PLAN (39.94–45.62). Solar card + "52 MENTIONS" lands on "52" (43.86 → local 3.92). */}
			<Sequence {...F(39.94, 45.62)}>
				<ShotEnter enter="punch">
					<Camera frames={170} scaleStops={[[0, 1], [1, 1.08]]} xStops={[[0, 0], [1, -12]]} yStops={[[0, 0], [1, 10]]}>
						<PhotoFull src="a04-solar.jpg" objectPosition="50% 30%" />
						<BigNumber value={52} top={700} startAt={3.92} dur={0.6} fontSize={240} label="TIMES THE 5-YEAR PLAN SAYS 'AI'" color={TOKENS.accent} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — ENERGY (45.62–53.06). Solar holds; "90% BY 2030" lands on "90" (46.88 → local 1.26); west tag on "Data" (50.1). */}
			<Sequence {...F(45.62, 53.06)}>
				<ShotEnter enter="whip">
					<Camera frames={223} scaleStops={[[0, 1], [1, 1.1]]} xStops={[[0, 0], [1, 14]]} yStops={[[0, 0], [1, -8]]}>
						<PhotoFull src="a04-solar.jpg" objectPosition="50% 70%" />
						<BigNumber value={90} suffix="%" top={640} startAt={1.26} dur={0.8} fontSize={260} label="OF INDUSTRY ON AI BY 2030 — AI+ TARGET" color={TOKENS.good} />
						<WordChip text="DATA CENTRES MOVE WEST" top={1080} at={4.48} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — WHERE AMERICA LEADS (53.06–60.38). Investment bars draw
			    on "Twenty-three" (54.9 → local 1.84); "50 vs 30" at 58.1. */}
			<Sequence {...F(53.06, 60.38)}>
				<ShotEnter enter="fade">
					<Camera frames={220} scaleStops={[[0, 1], [1, 1.09]]} xStops={[[0, 0], [1, -10]]} yStops={[[0, 0], [1, 8]]}>
						<MonoTag text="AMERICA STILL LEADS — CAPITAL" top={300} at={0} color={TOKENS.accent} fontSize={40} />
						<HBar top={460} label="US PRIVATE AI INVESTMENT" value="$285.9B" width={760} at={1.84} color={TOKENS.accentBlue} />
						<HBar top={660} label="CHINA" value="$12.4B" width={34} at={1.84} color={TOKENS.bad} />
						<BigNumber value={50} top={880} startAt={5.04} dur={0.5} fontSize={200} label="TOP MODELS vs CHINA'S 30" color={TOKENS.text} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — CLOSER (60.38–70.8). All four layers lit; "FOUR LAYERS" on "The" (66.52 → local 6.14), "DEEP" on "deep." (70.04). */}
			<Sequence {...F(60.38, 70.8)}>
				<ShotEnter enter="slide">
					<Camera frames={313} scaleStops={[[0, 1], [1, 1.1]]} xStops={[[0, 0], [1, 12]]} yStops={[[0, 0], [1, -10]]}>
						<LayerDiagram top={360} litAt={[0, 0.5, 1.0, 1.5]} />
						<KineticText text="FOUR LAYERS DEEP" fontSize={120} top={1050} times={[6.14, 6.44, 9.66]} accentIdx={[2]} />
					</Camera>
				</ShotEnter>
			</Sequence>

			<Captions />
			<Watermark />
		</AbsoluteFill>
	);
};
