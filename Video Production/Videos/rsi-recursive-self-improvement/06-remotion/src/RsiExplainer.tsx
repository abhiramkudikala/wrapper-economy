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
	HorizonChart,
	KineticText,
	LoopMachine,
	MarkerSweep,
	MonoTag,
	PaperCard,
	PhotoCard,
	Pop,
	RectStamp,
	ShotEnter,
	TOKENS,
	WordChip,
} from "./components";
// @ts-expect-error — pixelfx ships plain ESM JS, no types.
import * as fireworkBurst from "../../../../../tools/pixelfx/src/fx/explosions/firework-burst.js";
import {PixelfxEffect} from "./PixelfxEffect";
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

export const RsiComposition = () => {
	return (
		<Composition
			id="RsiExplainer"
			component={RsiExplainer}
			durationInFrames={2298} // 76.60s * 30fps
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
// Sequences are CONTIGUOUS (each shot runs to the next shot's start) so the
// visual holds through the VO pauses between beats — no aurora-only gaps.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// Pixelfx burst centred on a number (shot-local frame). firework-burst is a
// 3.6s one-shot; the component re-simulates from its startFrame, and it only
// mounts inside its shot's Sequence, so the sim stays short (cheap).
const Burst: React.FC<{frame: number; top: number; width?: number}> = ({
	frame,
	top,
	width = 520,
}) => (
	<div
		style={{
			position: "absolute",
			top,
			left: (1080 - width) / 2,
			width,
			pointerEvents: "none",
		}}
	>
		<PixelfxEffect effect={fireworkBurst} width={width} startFrame={frame} />
	</div>
);

// Small pop-in helper for arbitrary content (shot-local seconds).
const usePop = (at: number) => {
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
	return {scale, opacity};
};

const RsiExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Aurora shader at COMPOSITION level so its time is absolute and
			    never jumps at shot boundaries. S12 covers it with opaque black. */}
			<ShaderBackground />

			{/* S01 — HOOK (0.00–2.76) */}
			<Sequence {...F(0, 2.76)}>
				<ShotEnter enter="none">
					<Camera frames={83} scaleStops={[[0, 1], [1, 1.05]]}>
						<KineticText
							text="WHAT IF THE BEST AI RAN ON YOUR PHONE?"
							fontSize={96}
							top={280}
							accentIdx={[3, 4]}
							times={[0, 0.1, 0.2, 0.3, 0.52, 1.46, 1.74, 1.88, 2.0]}
						/>
						<PhotoCard src="a04-gemini-4-carbon-header-art.png" width={960} height={540} top={640} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — DEFINITION (2.76–7.32) */}
			<Sequence {...F(2.76, 7.32)}>
				<ShotEnter enter="none">
					<Camera frames={137} scaleStops={[[0, 1], [1, 1.03]]}>
						<KineticText text="RECURSIVE SELF-IMPROVEMENT" fontSize={92} top={280} />
						<LoopMachine top={480} mode="build" tickAt={2.48} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — GOOD 1965 (7.32–15.84) */}
			<Sequence {...F(7.32, 15.84)}>
				<ShotEnter enter="slide">
					<Camera frames={256} scaleStops={[[0, 1], [1, 1.04]]}>
						<Pop at={0.12} top={250} left={0}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 200,
									lineHeight: 1,
									color: TOKENS.text,
									textAlign: "center",
									width: 1080,
								}}
							>
								1965
							</div>
						</Pop>
						<div
							style={{
								position: "absolute",
								top: 500,
								left: 90,
								width: 900,
								height: 620,
								backgroundColor: TOKENS.paper,
								borderRadius: 18,
								padding: "48px 48px 36px",
								boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
							}}
						>
							<div
								style={{
									fontFamily: "Georgia, 'Times New Roman', serif",
									fontWeight: 700,
									fontSize: 50,
									lineHeight: 1.25,
									color: TOKENS.paperInk,
									height: 260,
									overflow: "hidden",
								}}
							>
								“An ultraintelligent machine could design even better
								machines… an ‘intelligence explosion’.”
							</div>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 600,
									fontSize: 34,
									letterSpacing: 3,
									color: "#5A564E",
									marginTop: 28,
									textTransform: "uppercase",
								}}
							>
								I. J. Good — Advances in Computers, Vol 6
							</div>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 62,
									letterSpacing: 2,
									color: TOKENS.paperInk,
									marginTop: 44,
								}}
							>
								INTELLIGENCE EXPLOSION
							</div>
						</div>
						<MarkerSweep at={3.56} top={922} left={138} width={804} height={84} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — PAPERS INTRO + ReST (15.84–19.74) */}
			<Sequence {...F(15.84, 19.74)}>
				<ShotEnter enter="none">
					<Camera frames={117} scaleStops={[[0, 1.02], [1, 1.05]]}>
						<PaperCard
							title="Reinforced Self-Training (ReST)"
							meta="Google DeepMind · 2023"
							top={420}
							width={920}
							titleSize={58}
						/>
						<MarkerSweep at={2.71} top={464} left={128} width={824} height={130} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — ReST FINDING (19.74–22.65) */}
			<Sequence {...F(19.74, 22.65)}>
				<ShotEnter enter="none">
					<Camera frames={87} scaleStops={[[0, 1], [1, 1.03]]}>
						<PaperCard
							title="Reinforced Self-Training (ReST)"
							meta="Google DeepMind · 2023"
							top={280}
							width={920}
							titleSize={48}
						/>
						{/* Grow -> Improve loop labels, pulse on "best answers" (1.64 local). */}
						<GrowImprovePulse at={1.64} top={640} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — AlphaEvolve (22.65–26.14) */}
			<Sequence {...F(22.65, 26.14)}>
				<ShotEnter enter="slide">
					<Camera frames={105} scaleStops={[[0, 1], [1, 1.04]]}>
						<PaperCard
							title="AlphaEvolve"
							meta="Google DeepMind · 2025"
							top={300}
							width={920}
							titleSize={72}
						/>
						<MarkerSweep at={0} top={344} left={128} width={824} height={100} />
						<Burst frame={45} top={550} width={380} />
						<BigNumber value={23} suffix="%" top={640} startAt={1.49} dur={0.7} label="FASTER KERNEL" />
						<KernelBar at={1.49} top={1000} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — Tencent (26.14–30.28) */}
			<Sequence {...F(26.14, 30.28)}>
				<ShotEnter enter="slide">
					<Camera frames={124} scaleStops={[[0, 1.05], [1, 1.0]]}>
						<PaperFan at={0.4} top={300} />
						<MemoryStack at={1.5} top={820} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — ANTHROPIC + METR (30.28–37.68) */}
			<Sequence {...F(30.28, 37.68)}>
				<ShotEnter enter="slide">
					<Camera frames={222} scaleStops={[[0, 1], [1, 1.05]]}>
						<Burst frame={47} top={190} width={380} />
						<BigNumber value={80} suffix="%" top={280} startAt={1.58} dur={0.8} label="OF ANTHROPIC'S CODE" />
						<HorizonChart
							top={640}
							drawAt={2.6}
							points={[
								{at: 4.58, label: "4 MIN", x: 80, y: 470},
								{at: 5.76, label: "90 MIN", x: 430, y: 290},
								{at: 6.32, label: "12 HRS", x: 700, y: 140},
							]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — THE RACE (37.68–44.12) */}
			<Sequence {...F(37.68, 44.12)}>
				<ShotEnter enter="whip">
					<Camera frames={193} scaleStops={[[0, 1], [1, 1.03]]}>
						<WordChip text="ARGON — OCT 13" top={300} at={1.6} />
						<WordChip text="14 DAYS" top={440} at={2.14} accent />
						<WordChip text="CARBON — OCT 28" top={580} at={3.1} />
						<WordChip text="#1 · 59 — BEATING CLAUDE" top={720} at={3.7} accent />
						<RectStamp text="INVITE-ONLY" top={920} left={330} at={5.42} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — THE LINEUP (44.12–52.94) */}
			<Sequence {...F(44.12, 52.94)}>
				<ShotEnter enter="none">
					<Camera frames={265} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText text="THE LINEUP" fontSize={120} top={300} />
						<PhotoCard src="a03-google-lineup.jpg" width={960} height={344} top={520} />
						<MarkerSweep at={2.08} top={520 + 138} left={80} width={920} height={40} />
						<MarkerSweep at={3.76} top={520 + 186} left={80} width={920} height={40} />
						<MarkerSweep at={5.84} top={520 + 234} left={80} width={920} height={96} />
						<Pop at={5.84} top={700} left={880}>
							<div
								style={{
									width: 110,
									height: 110,
									borderRadius: "50%",
									backgroundColor: TOKENS.accent,
									color: "#FFFFFF",
									fontFamily: "Anton, sans-serif",
									fontSize: 72,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								?
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 — GERMANY + CHINA (52.94–60.00) */}
			<Sequence {...F(52.94, 60.0)}>
				<ShotEnter enter="punch">
					<Camera frames={212} scaleStops={[[0, 1.04], [1, 1.0]]}>
						<BigNumber value={25} suffix=" DAYS" top={260} startAt={1.44} dur={0.7} label="TWO GERMAN LABS" />
						<SpecChip
							title="KOLIBRI — ALEPH ALPHA"
							sub="78B TOTAL / 3.5B AWAKE · OCT 3"
							top={560}
							at={2.56}
						/>
						<SpecChip
							title="FLUX 3 KLEIN — BLACK FOREST LABS"
							sub="5.6B · 8GB VRAM · OCT 15"
							top={740}
							at={2.56}
						/>
						<PaperCard
							title="“We chose open source to accelerate the arrival of AGI.”"
							meta="DeepSeek · Wuzhen, Nov 3, 2026"
							top={920}
							width={920}
							titleSize={40}
							at={4.26}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 — HONEST CATCH (60.00–65.24) — stage flips BLACK */}
			<Sequence {...F(60.0, 65.24)}>
				<ShotEnter enter="none">
					<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
					<Camera frames={157} scaleStops={[[0, 1], [1, 1.03]]}>
						<PhotoCard src="a03-gemini-4-carbon-official-table.png" width={900} height={753} top={250} />
						<MarkerSweep at={0.86} top={330} left={90} width={900} height={32} />
						<RectStamp text="NO GUARDRAILS" top={1020} left={250} at={2.22} fontSize={64} />
						<MonoTag text="RIVALS WIN ROWS — ASTRA 65.5% · OPUS 87.2%" top={1145} fontSize={28} />
						<MonoTag text="LOOP: NOT CLOSED" top={1195} fontSize={28} color={TOKENS.bad} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S13 — PAYOFF OPEN (65.24–68.84) */}
			<Sequence {...F(65.24, 68.84)}>
				<ShotEnter enter="fade">
					<Camera frames={108} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="WHAT IF THE LOOP CLOSES?"
							fontSize={104}
							top={300}
							accentIdx={[3, 4]}
							times={[0, 0.12, 0.22, 0.32, 0.5]}
						/>
						<LoopMachine top={560} mode="fast" scale={0.85} />
						<PhotoCard src="a06-smartphone-hero.jpg" width={280} height={622} top={480} left={900} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S14 — PHONE HERO (68.84–70.30) */}
			<Sequence {...F(68.84, 70.3)}>
				<ShotEnter enter="none">
					<Camera frames={44} scaleStops={[[0, 1], [1, 1.06]]}>
						<PhoneFullFrame />
						<Burst frame={0} top={550} width={380} />
						<BigNumber value={1} suffix=" BILLION" top={640} startAt={0} dur={0.8} from={1} label="PARAMETERS" />
						<GlowRing top={980} left={700} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S15 — 4GB + 2 YEARS (70.30–74.14) */}
			<Sequence {...F(70.3, 74.14)}>
				<ShotEnter enter="none">
					<Camera frames={115} scaleStops={[[0, 1.06], [1, 1.1]]}>
						<PhoneFullFrame />
						<Burst frame={0} top={390} width={380} />
						<BigNumber value={4} suffix="GB" top={480} startAt={0} dur={0.6} label="FOUR GIGABYTES" />
						<WordChip text="IN TWO YEARS" top={800} at={1.28} />
						<Pop at={2.6} top={940} left={0}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									color: TOKENS.accent,
									textAlign: "center",
									width: 1080,
									textShadow: "0 0 40px rgba(255,100,22,0.7)",
								}}
							>
								RSI
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S16 — LOOP ECHO (74.14–76.60) */}
			<Sequence {...F(74.14, 76.6)}>
				<ShotEnter enter="fade">
					<Camera frames={74} scaleStops={[[0, 1], [1, 1.03]]}>
						<KineticText
							text="WHAT IF THE BEST AI ALIVE RAN ON YOUR PHONE?"
							fontSize={96}
							top={300}
							accentIdx={[3, 4, 5]}
							times={[0, 0.16, 0.26, 0.36, 0.56, 0.96, 1.34, 1.68, 1.82, 1.92]}
						/>
						<PhotoCard src="a04-gemini-4-carbon-header-art.png" width={960} height={540} top={640} />
						<FadeToBlack at={1.96} dur={0.5} />
					</Camera>
				</ShotEnter>
			</Sequence>

			<Captions />
			{/* NOTE: no <Audio> here by design — the render stays silent and
			    the VO (public/vo_comp.wav) is muxed in post (mix_and_norm.sh),
			    exactly like the Harness build. Baking VO in would double it. */}
		</AbsoluteFill>
	);
};

// ---------------------------------------------------------------------------
// Shot-local helpers (defined below the composition; all shot-local seconds).
// ---------------------------------------------------------------------------

// S05: GROW -> IMPROVE -> GROW chips; the row pulses once on "best answers".
const GrowImprovePulse: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const pulse = interpolate(t, [at, at + 0.15, at + 0.4], [1, 1.12, 1], {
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
				gap: 24,
				transform: `scale(${pulse})`,
			}}
		>
			{["GROW", "IMPROVE", "GROW"].map((w, i) => (
				<div
					key={i}
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 3,
						color: i === 1 ? "#FFFFFF" : TOKENS.text,
						backgroundColor: i === 1 ? TOKENS.accent : "#1C1A18",
						border: `3px solid ${i === 1 ? TOKENS.accent : "#4A4642"}`,
						borderRadius: 999,
						padding: "14px 30px",
					}}
				>
					{w}
				</div>
			))}
		</div>
	);
};

// S06: a kernel bar that shrinks 23% at `at` (the kernel got 23% faster).
const KernelBar: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const w = interpolate(t, [at, at + 0.7], [800, 616], {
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
				top,
				left: 140,
				width: 800,
				height: 34,
				borderRadius: 999,
				backgroundColor: "#1C1A18",
				border: "2px solid #4A4642",
				opacity,
			}}
		>
			<div
				style={{
					width: w,
					height: "100%",
					borderRadius: 999,
					backgroundColor: TOKENS.good,
				}}
			/>
		</div>
	);
};

// S07: three paper cards fanned (ReST / AlphaEvolve / Memory Beyond Recall).
const PaperFan: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const cards = [
		{title: "ReST", meta: "DeepMind · 2023", rot: -6, x: 60},
		{title: "AlphaEvolve", meta: "DeepMind · 2025", rot: 0, x: 390},
		{title: "Memory Beyond Recall", meta: "Tencent · EMNLP 2026", rot: 6, x: 720},
	];
	return (
		<div style={{position: "absolute", top, left: 0, width: 1080, height: 420}}>
			{cards.map((c, i) => {
				const o = interpolate(t, [at + i * 0.1, at + i * 0.1 + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={c.title}
						style={{
							position: "absolute",
							left: c.x,
							top: 20,
							width: 300,
							backgroundColor: TOKENS.paper,
							borderRadius: 14,
							padding: "28px 24px 22px",
							boxShadow: "0 14px 40px rgba(0,0,0,0.6)",
							transform: `rotate(${c.rot}deg)`,
							opacity: o,
						}}
					>
						<div
							style={{
								fontFamily: "Georgia, 'Times New Roman', serif",
								fontWeight: 700,
								fontSize: c.title.length > 12 ? 34 : 40,
								lineHeight: 1.15,
								color: TOKENS.paperInk,
							}}
						>
							{c.title}
						</div>
						<div
							style={{
								fontFamily: "Inter, sans-serif",
								fontWeight: 600,
								fontSize: 22,
								letterSpacing: 2,
								color: "#5A564E",
								marginTop: 12,
								textTransform: "uppercase",
							}}
						>
							{c.meta}
						</div>
					</div>
				);
			})}
			{/* Sweep over the MBR card's title — starts when the card starts
			    fading in (at + 0.2), never over empty background: a multiply
			    sweep over the dark stage reads as a floating olive square. */}
			<MarkerSweep at={0.6} top={20 + 28} left={720 + 24} width={252} height={90} />
		</div>
	);
};

// S07: the 8-layer memory stack building under the fan.
const MemoryStack: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const layers = ["RAW DIALOGUES", "ATOMIC FACTS", "SUMMARIES", "SCHEMAS", "INTENTIONS", "BELIEFS", "PLANS", "SELF-MODEL"];
	return (
		<div style={{position: "absolute", top, left: 140, width: 800}}>
			{layers.map((l, i) => {
				const o = interpolate(t, [at + i * 0.08, at + i * 0.08 + 0.12], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<div
						key={l}
						style={{
							display: "flex",
							alignItems: "center",
							gap: 16,
							marginBottom: 8,
							opacity: o,
						}}
					>
						<div
							style={{
								width: 800 - i * 60,
								height: 26,
								borderRadius: 6,
								backgroundColor: i < 4 ? TOKENS.accentBlue : TOKENS.accent,
								opacity: 0.85,
							}}
						/>
						<span
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 24,
								letterSpacing: 2,
								color: TOKENS.muted,
								whiteSpace: "nowrap",
							}}
						>
							{l}
						</span>
					</div>
				);
			})}
		</div>
	);
};

// S11: a German-lab spec chip (title + sub, mono).
const SpecChip: React.FC<{title: string; sub: string; top: number; at: number}> = ({
	title,
	sub,
	top,
	at,
}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 90,
				width: 900,
				backgroundColor: "#141C33",
				border: `3px solid ${TOKENS.accentBlue}`,
				borderRadius: 16,
				padding: "22px 28px",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 38,
					letterSpacing: 2,
					color: TOKENS.text,
				}}
			>
				{title}
			</div>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 30,
					letterSpacing: 2,
					color: TOKENS.accentBlue,
					marginTop: 8,
				}}
			>
				{sub}
			</div>
		</div>
	);
};

// S14/S15: the real modern phone, full-frame, dark-graded, with a bottom
// scrim so the captions stay legible over the light photo.
const PhoneFullFrame: React.FC = () => (
	<AbsoluteFill>
		<CanvasImage
			src={staticFile("a06-smartphone-new.jpg")}
			style={{
				width: "100%",
				height: "100%",
				objectFit: "cover",
				objectPosition: "85% 50%",
				filter: "brightness(0.55) saturate(0.9)",
			}}
		/>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				bottom: 0,
				height: 500,
				background:
					"linear-gradient(180deg, rgba(10,14,26,0) 0%, rgba(10,14,26,0.55) 45%, rgba(10,14,26,0.92) 100%)",
			}}
		/>
	</AbsoluteFill>
);

// S14: a glowing ring pulsing on the phone's screen.
const GlowRing: React.FC<{top: number; left: number}> = ({top, left}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const s = 1 + 0.08 * Math.sin(t * 6);
	const o = 0.6 + 0.4 * Math.sin(t * 6);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width: 300,
				height: 120,
				borderRadius: 24,
				border: `5px solid ${TOKENS.accent}`,
				boxShadow: "0 0 50px rgba(255,100,22,0.8)",
				transform: `scale(${s})`,
				opacity: o,
			}}
		/>
	);
};

// S16: fade the aurora to black over the last 0.5s.
const FadeToBlack: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + dur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.black, opacity: o, pointerEvents: "none"}} />
	);
};
