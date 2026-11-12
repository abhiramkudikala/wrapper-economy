import {
	AbsoluteFill,
	CanvasImage,
	Composition,
	Sequence,
	Video,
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

export const AstryxComposition = () => {
	return (
		<Composition
			id="MetaAstryx"
			component={MetaAstryx}
			durationInFrames={1863} // 62.07s * 30fps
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

// Small pop-in helper (shot-local seconds): scale 1.35 -> 1, fade in.
const usePop = (at: number) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.22], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return {scale, opacity};
};

const Pop: React.FC<{
	at: number;
	top: number;
	left?: number;
	flow?: boolean;
	children: React.ReactNode;
}> = ({at, top, left, flow = false, children}) => {
	const {scale, opacity} = usePop(at);
	if (flow) {
		return (
			<div
				style={{
					position: "relative",
					opacity,
					transform: `scale(${scale})`,
					pointerEvents: "none",
				}}
			>
				{children}
			</div>
		);
	}
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: left ?? 0,
				right: left === undefined ? 0 : undefined,
				display: "flex",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			{children}
		</div>
	);
};

// --- Shots (all display times are SHOT-LOCAL seconds, from words.json).
// NEVER before the word. ---

// S01 HOOK (0.00-5.38): cream. Real wordmark + rebuilt tagline (rule 3:
// never just zoom a screenshot — the tagline is our own readable type).
// App pills pop on their words (rule 2: the visual TELLS "one system,
// three apps"). "8 YEARS." @0.14, "ONE SYSTEM." @3.98.
const S01: React.FC = () => {
	const apps = [
		{name: "FACEBOOK", at: 1.46},
		{name: "INSTAGRAM", at: 2.38},
		{name: "THREADS", at: 3.16},
	];
	return (
		<Camera frames={161} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="astryx-wordmark.png"
				width={960}
				height={209}
				top={500}
				stage="white"
			/>
			<div
				style={{
					position: "absolute",
					top: 760,
					left: 90,
					right: 90,
					textAlign: "center",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 46,
					lineHeight: 1.25,
					color: TOKENS.ink,
				}}
			>
				An open source design system that&rsquo;s fully customizable and
				agent ready
			</div>
			<div
				style={{
					position: "absolute",
					top: 1000,
					left: 0,
					right: 0,
					display: "flex",
					justifyContent: "center",
					gap: 16,
				}}
			>
				{apps.map((a) => (
					<Pop key={a.name} at={a.at} top={0} flow>
						<div
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.ink,
								backgroundColor: "#FEF1CB",
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 999,
								padding: "12px 24px",
								whiteSpace: "nowrap",
							}}
						>
							{a.name}
						</div>
					</Pop>
				))}
			</div>
			<KineticText
				text="8 YEARS."
				fontSize={100}
				top={1240}
				delay={0.14}
				color={TOKENS.ink}
			/>
			<KineticText
				text="ONE SYSTEM."
				fontSize={100}
				top={1370}
				delay={3.98}
				color={TOKENS.accent}
			/>
		</Camera>
	);
};

// S02 GIVEAWAY (5.38-9.96): cream. Rebuilt announcement card (rule 3):
// the real blog post's text in our own readable type — title, team, date.
// "GIVEN AWAY." @1.32 (6.70), "TO AGENTS." @3.12 (8.50).
const S02: React.FC = () => {
	return (
		<ShotEnter enter="wipe">
			<Camera frames={137} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
				{BG(TOKENS.bgWhite)}
				<div
					style={{
						position: "absolute",
						top: 470,
						left: 60,
						right: 60,
						backgroundColor: "#FFFFFF",
						border: `3px solid ${TOKENS.ink}`,
						borderRadius: 18,
						boxShadow: "0 18px 50px rgba(10,9,8,0.25)",
						padding: "36px 40px",
					}}
				>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 18,
							marginBottom: 22,
						}}
					>
						<CanvasImage
							src={staticFile("astryx-mark.png")}
							style={{width: 72, height: 90, objectFit: "contain"}}
						/>
						<div
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 4,
								color: TOKENS.ink,
							}}
						>
							ASTRYX BLOG
						</div>
					</div>
					<div
						style={{
							fontFamily: "Inter, sans-serif",
							fontWeight: 800,
							fontSize: 54,
							lineHeight: 1.15,
							color: TOKENS.ink,
						}}
					>
						Introducing Astryx by Meta: an open source design system built
						for how we build now
					</div>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 32,
							letterSpacing: 1,
							color: "#6B6660",
							marginTop: 26,
						}}
					>
						Astryx team · Jun 18, 2026 · 2 min read
					</div>
				</div>
				<KineticText
					text="GIVEN AWAY."
					fontSize={100}
					top={1180}
					delay={1.32}
					color={TOKENS.ink}
				/>
				<KineticText
					text="TO AGENTS."
					fontSize={100}
					top={1310}
					delay={3.12}
					color={TOKENS.accent}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S03 WHAT IT IS (9.96-17.24): cream. 180-components card + count-up.
// "180+" @1.64 (11.60), "REACT 19" @4.16 (14.12), "StyleX" @6.00 (15.96).
const S03: React.FC = () => {
	return (
		<Camera frames={218} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<PhotoCard
				src="components-180-card.png"
				width={960}
				height={600}
				top={470}
				stage="white"
			/>
			<BigNumber
				value={180}
				top={1120}
				startAt={1.64}
				dur={0.9}
				fontSize={240}
				label="COMPONENTS"
				color={TOKENS.accent}
				labelColor={TOKENS.ink}
			/>
			<WordChip text="REACT 19" top={1480} at={4.16} stage="white" />
			<WordChip text="StyleX" top={1580} at={6.0} stage="white" accent />
		</Camera>
	);
};

// S04 SCALE (17.24-21.20): cream. Astryx core -> 3 app tiles.
// Tiles pop 0-0.76; "13,000+" count-up @1.38 (18.62).
const S04: React.FC = () => {
	const apps = ["FACEBOOK", "INSTAGRAM", "THREADS"];
	return (
		<Camera frames={119} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<Pop at={0} top={560}>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 110,
						letterSpacing: 4,
						color: "#FFFFFF",
						backgroundColor: TOKENS.astryxBlue,
						borderRadius: 24,
						padding: "18px 54px",
					}}
				>
					ASTRYX
				</div>
			</Pop>
			<div
				style={{
					position: "absolute",
					top: 760,
					left: 0,
					right: 0,
					display: "flex",
					justifyContent: "center",
					gap: 18,
				}}
			>
				{apps.map((a, i) => (
					<Pop key={a} at={0.25 + i * 0.25} top={0} flow>
						<div
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 34,
								letterSpacing: 2,
								color: TOKENS.ink,
								backgroundColor: "#FEF1CB",
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 999,
								padding: "14px 26px",
								whiteSpace: "nowrap",
							}}
						>
							{a}
						</div>
					</Pop>
				))}
			</div>
			<BigNumber
				value={13000}
				top={1020}
				startAt={1.38}
				dur={0.9}
				fontSize={240}
				label="APPS"
				color={TOKENS.accent}
				labelColor={TOKENS.ink}
			/>
		</Camera>
	);
};

// S05 THEMES (21.20-27.22): cream. Real theme-switch video plate (a10):
// the real docs homepage flips light -> dark starting exactly on "dark"
// (22.40, 1.20s into the shot); 7 theme chips below in one row.
// "DARK MODE" @1.20, "NO BUILD PLUGIN" @2.72.
const THEMES: {name: string; bg: string; fg: string}[] = [
	{name: "NEUTRAL", bg: "#E8E4D8", fg: "#12100C"},
	{name: "BUTTER", bg: "#F2C67C", fg: "#12100C"},
	{name: "CHOCOLATE", bg: "#5C3A21", fg: "#FFFFFF"},
	{name: "MATCHA", bg: "#7A9B6D", fg: "#12100C"},
	{name: "STONE", bg: "#8A8A8A", fg: "#FFFFFF"},
	{name: "GOTHIC", bg: "#2B2B2B", fg: "#FFFFFF"},
	{name: "Y2K", bg: "#FF7AD9", fg: "#12100C"},
];
const S05: React.FC = () => {
	return (
		<Camera frames={180} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<KineticText
				text="SEVEN THEMES"
				fontSize={110}
				top={560}
				delay={0}
				color={TOKENS.ink}
			/>
			<div
				style={{
					position: "absolute",
					top: 700,
					left: 70,
					width: 940,
					height: 560,
					borderRadius: 28,
					overflow: "hidden",
					border: `3px solid ${TOKENS.ink}`,
					boxShadow: "0 18px 40px rgba(18,16,12,0.28)",
				}}
			>
				<Video
					src={staticFile("video/theme-switch.mp4")}
					style={{
						width: "100%",
						height: "100%",
						objectFit: "cover",
						objectPosition: "50% 62%",
					}}
				/>
			</div>
			<div
				style={{
					position: "absolute",
					top: 1310,
					left: 0,
					right: 0,
					display: "flex",
					flexWrap: "nowrap",
					justifyContent: "center",
					gap: 8,
					padding: "0 60px",
				}}
			>
				{THEMES.map((th, i) => (
					<Pop key={th.name} at={i * 0.06} top={0} flow>
						<div
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 24,
								letterSpacing: 1,
								color: th.fg,
								backgroundColor: th.bg,
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 999,
								padding: "9px 15px",
								whiteSpace: "nowrap",
							}}
						>
							{th.name}
						</div>
					</Pop>
				))}
			</div>
			<MonoTag
				text="DARK MODE"
				top={1410}
				at={1.2}
				color={TOKENS.ink}
				fontSize={44}
			/>
			<MonoTag
				text="NO BUILD PLUGIN"
				top={1520}
				at={2.72}
				color={TOKENS.accent}
				fontSize={44}
			/>
		</Camera>
	);
};

// S06 TWIST (27.22-32.20): INK — pattern interrupt. Whip + zoom punch.
// Terminal card; "THE TWIST." @0.62 (27.84), "CLI + MCP" @2.50 (29.72).
const S06: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const cmdO = interpolate(t, [2.5, 2.62], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<ShotEnter enter="whip">
			<Camera frames={149} origin="50% 45%" scaleStops={[[0, 1.12], [1, 1.0]]}>
				{BG(TOKENS.bgBlack)}
				<div
					style={{
						position: "absolute",
						top: 500,
						left: 60,
						right: 60,
						height: 420,
						backgroundColor: "#1C1A18",
						border: "3px solid #4A4642",
						borderRadius: 18,
						padding: "36px 40px",
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						lineHeight: 1.6,
						color: "#F5F5F2",
					}}
				>
					<div>~/my-app $</div>
					<div style={{opacity: cmdO, color: "#3DDC97"}}>
						astryx component --list
					</div>
					<div style={{opacity: cmdO, color: "#9AA0A6", fontSize: 34}}>
						name: AlertDialog
					</div>
					<div style={{opacity: cmdO, color: "#9AA0A6", fontSize: 34}}>
						import: @astryxdesign/core/AlertDialog
					</div>
				</div>
				<KineticText
					text="THE TWIST."
					fontSize={110}
					top={1080}
					delay={0.62}
					color={TOKENS.textOnBlack}
				/>
				<KineticText
					text="CLI + MCP"
					fontSize={110}
					top={1240}
					delay={2.5}
					color={TOKENS.accent}
				/>
				<MonoTag
					text="SCAFFOLD · BROWSE · DOCUMENT"
					top={1440}
					at={3.56}
					color={TOKENS.textOnBlack}
					fontSize={36}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S07 AGENT FLOW (32.20-38.46): cream. AGENT -> CLI -> JSON nodes.
// AGENT @0.14, CLI @3.22, JSON card @5.06; "THE CLI IS THE DOCS" @3.22.
const S07: React.FC = () => {
	return (
		<ShotEnter enter="wipe">
			<Camera frames={188} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
				{BG(TOKENS.bgWhite)}
				<div
					style={{
						position: "absolute",
						top: 560,
						left: 0,
						right: 0,
						display: "flex",
						justifyContent: "center",
						alignItems: "center",
						gap: 12,
					}}
				>
					<Pop at={0.14} top={0} flow>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 64,
								letterSpacing: 2,
								color: TOKENS.ink,
								backgroundColor: "#FEF1CB",
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 20,
								padding: "20px 34px",
							}}
						>
							AGENT
						</div>
					</Pop>
					<Pop at={3.22} top={0} flow>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 64,
								color: TOKENS.accent,
							}}
						>
							→
						</div>
					</Pop>
					<Pop at={3.22} top={0} flow>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 64,
								letterSpacing: 2,
								color: "#FFFFFF",
								backgroundColor: TOKENS.ink,
								borderRadius: 20,
								padding: "20px 34px",
							}}
						>
							CLI
						</div>
					</Pop>
					<Pop at={5.06} top={0} flow>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 64,
								color: TOKENS.accent,
							}}
						>
							→
						</div>
					</Pop>
					<Pop at={5.06} top={0} flow>
						<div
							style={{
								fontFamily: "Anton, sans-serif",
								fontSize: 64,
								letterSpacing: 2,
								color: TOKENS.ink,
								backgroundColor: "#FFFFFF",
								border: `3px solid ${TOKENS.ink}`,
								borderRadius: 20,
								padding: "20px 34px",
							}}
						>
							JSON
						</div>
					</Pop>
				</div>
				<KineticText
					text="THE CLI IS THE DOCS"
					fontSize={88}
					top={900}
					delay={3.22}
					color={TOKENS.ink}
				/>
				<Pop at={5.06} top={1080}>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 44,
							letterSpacing: 1,
							color: "#F5F5F2",
							backgroundColor: TOKENS.ink,
							borderRadius: 14,
							padding: "22px 34px",
						}}
					>
						astryx manifest --json
					</div>
				</Pop>
			</Camera>
		</ShotEnter>
	);
};

// S08 JSON (38.46-44.54): cream. JSON manifest card filling line by line.
// "JSON." @1.86 (40.32); stamp "NO HALLUCINATED PROPS" @3.06 (41.52).
const JSON_LINES = [
	'"commands": [',
	'  "init", "search",',
	'  "component", "build"',
	'],',
	'"props": { ... },',
	'"flags": { ... }',
];
const S08: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<Camera frames={182} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
			{BG(TOKENS.bgWhite)}
			<div
				style={{
					position: "absolute",
					top: 480,
					left: 90,
					right: 90,
					backgroundColor: TOKENS.ink,
					borderRadius: 18,
					padding: "36px 44px",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 42,
					lineHeight: 1.55,
					color: "#F5F5F2",
				}}
			>
				<div style={{color: TOKENS.accent}}>&#123;</div>
				{JSON_LINES.map((ln, i) => {
					const o = interpolate(t, [i * 0.28, i * 0.28 + 0.12], [0, 1], {
						extrapolateLeft: "clamp",
						extrapolateRight: "clamp",
					});
					return (
						<div key={i} style={{opacity: o}}>
							{ln}
						</div>
					);
				})}
				<div style={{color: TOKENS.accent}}>&#125;</div>
			</div>
			<KineticText
				text="JSON."
				fontSize={150}
				top={1080}
				delay={1.86}
				color={TOKENS.accent}
			/>
			<RectStamp
				text="NO HALLUCINATED PROPS"
				top={1300}
				left={100}
				at={3.06}
				color="#E8442A"
				fontSize={56}
			/>
		</Camera>
	);
};

// S09 STARS (44.54-49.46): cream. Rebuilt repo card (rule 3): real repo
// identity in our own readable type; the number itself is the count-up.
// "17,000+" @1.52 (46.06).
const S09: React.FC = () => {
	return (
		<ShotEnter enter="slide">
			<Camera frames={148} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
				{BG(TOKENS.bgWhite)}
				<div
					style={{
						position: "absolute",
						top: 470,
						left: 60,
						right: 60,
						backgroundColor: "#FFFFFF",
						border: `3px solid ${TOKENS.ink}`,
						borderRadius: 18,
						boxShadow: "0 18px 50px rgba(10,9,8,0.25)",
						padding: "36px 40px",
					}}
				>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 18,
						}}
					>
						<CanvasImage
							src={staticFile("astryx-mark.png")}
							style={{width: 72, height: 90, objectFit: "contain"}}
						/>
						<div
							style={{
								fontFamily: "'JetBrains Mono', monospace",
								fontWeight: 700,
								fontSize: 52,
								letterSpacing: 1,
								color: TOKENS.ink,
							}}
						>
							meta / astryx
						</div>
					</div>
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 34,
							letterSpacing: 1,
							color: "#6B6660",
							marginTop: 26,
						}}
					>
						Public · MIT license · 1.4k forks
					</div>
				</div>
				<BigNumber
					value={17000}
					top={900}
					startAt={1.52}
					dur={0.9}
					fontSize={240}
					label="STARS"
					color={TOKENS.accent}
					labelColor={TOKENS.ink}
				/>
				<MonoTag
					text="AS OF NOV 9, 2026"
					top={1400}
					at={1.52}
					color={TOKENS.ink}
					fontSize={36}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S10 QUESTION (49.46-53.60): cream. Minimal.
// "ONE QUESTION" @3.14 (52.60).
const S10: React.FC = () => {
	return (
		<Camera frames={124} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.bgWhite)}
			<div
				style={{
					position: "absolute",
					top: 560,
					left: 0,
					right: 0,
					textAlign: "center",
					fontFamily: "Anton, sans-serif",
					fontSize: 380,
					lineHeight: 1,
					color: TOKENS.accent,
				}}
			>
				?
			</div>
			<KineticText
				text="ONE QUESTION"
				fontSize={110}
				top={1250}
				delay={3.14}
				color={TOKENS.ink}
			/>
		</Camera>
	);
};

// S11 ANSWER (53.60-57.02): INK. Stage flip.
// "CAN AN AGENT USE IT?" @0.40 (54.00).
const S11: React.FC = () => {
	return (
		<ShotEnter enter="whip">
			<Camera frames={103} origin="50% 45%" scaleStops={[[0, 1], [1, 1.05]]}>
				{BG(TOKENS.bgBlack)}
				<KineticText
					text="CAN AN AGENT"
					fontSize={120}
					top={900}
					delay={0.4}
					color={TOKENS.textOnBlack}
				/>
				<KineticText
					text="USE IT?"
					fontSize={120}
					top={1060}
					delay={0.4}
					color={TOKENS.accent}
				/>
			</Camera>
		</ShotEnter>
	);
};

// S12 CLOSER (57.02-62.07): cream. Real wordmark returns, echo of S01.
// "THE KEYS TO THE INTERFACE." @3.72 (60.74).
const S12: React.FC = () => {
	return (
		<ShotEnter enter="wipe">
			<Camera frames={152} origin="50% 45%" scaleStops={[[0, 1], [1, 1.06]]}>
				{BG(TOKENS.bgWhite)}
				<PhotoCard
					src="astryx-wordmark.png"
					width={960}
					height={209}
					top={560}
					stage="white"
				/>
				<KineticText
					text="THE KEYS TO"
					fontSize={110}
					top={1100}
					delay={3.72}
					color={TOKENS.ink}
				/>
				<KineticText
					text="THE INTERFACE."
					fontSize={110}
					top={1250}
					delay={3.72}
					color={TOKENS.accent}
				/>
			</Camera>
		</ShotEnter>
	);
};

// --- Main composition ---
// Each Sequence runs to the NEXT shot's start, so inter-beat gaps are a
// hold of the previous shot with the camera still moving — never a static
// frame (freezedetect). The next shot still starts at its locked time.

export const MetaAstryx: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgWhite}}>
			{/* SILENT render — VO + SFX + bed are mixed in ffmpeg post. */}
			<Sequence {...F(0, 5.38)} name="S01">
				<S01 />
			</Sequence>
			<Sequence {...F(5.38, 9.96)} name="S02">
				<S02 />
			</Sequence>
			<Sequence {...F(9.96, 17.24)} name="S03">
				<S03 />
			</Sequence>
			<Sequence {...F(17.24, 21.2)} name="S04">
				<S04 />
			</Sequence>
			<Sequence {...F(21.2, 27.22)} name="S05">
				<S05 />
			</Sequence>
			<Sequence {...F(27.22, 32.2)} name="S06">
				<S06 />
			</Sequence>
			<Sequence {...F(32.2, 38.46)} name="S07">
				<S07 />
			</Sequence>
			<Sequence {...F(38.46, 44.54)} name="S08">
				<S08 />
			</Sequence>
			<Sequence {...F(44.54, 49.46)} name="S09">
				<S09 />
			</Sequence>
			<Sequence {...F(49.46, 53.6)} name="S10">
				<S10 />
			</Sequence>
			<Sequence {...F(53.6, 57.02)} name="S11">
				<S11 />
			</Sequence>
			<Sequence {...F(57.02, 62.07)} name="S12">
				<S12 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
