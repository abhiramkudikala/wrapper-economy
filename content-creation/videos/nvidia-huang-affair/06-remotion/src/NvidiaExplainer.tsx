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
	FallingLine,
	HeroWord,
	LetterZoom,
	LogoCard,
	MarkerBar,
	MonoTag,
	PaperCard,
	PhotoCard,
	ScaleBar,
	ShotEnter,
	TOKENS,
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
await loadFont({
	family: "Playfair Display",
	url: staticFile("fonts/PlayfairDisplay-Italic-latin.woff2"),
	style: "italic",
});

export const NvidiaComposition = () => {
	return (
		<Composition
			id="NvidiaHuangAffair"
			component={NvidiaHuangAffair}
			durationInFrames={2124} // 70.79s * 30fps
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

// S01 HOOK (0.00-4.42): black. Three hero words, one per beat.
// "ONE ALLEGED SPY." splits across two lines so every line fits the
// 960px content width at hero size.
const S01: React.FC = () => (
	<Camera frames={133} scaleStops={[[0, 1], [1, 1.06]]}>
		{BG(TOKENS.bgBlack)}
		<HeroWord text="$4.5 TRILLION." fontSize={150} top={500} delay={0} color={TOKENS.heroRed} />
		<HeroWord text="ONE CONFESSION." fontSize={140} top={700} delay={2.24} color={TOKENS.textOnBlack} />
		<HeroWord text="ONE ALLEGED" fontSize={140} top={900} delay={3.46} color={TOKENS.heroRed} />
		<HeroWord text="SPY." fontSize={140} top={1050} delay={3.46} color={TOKENS.heroRed} />
	</Camera>
);

// S02 LETTER REVEAL (4.42-8.56): paper. Letter card slides in from the
// right on "On Sunday" (local 0.68).
const S02: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const x = interpolate(t, [0.68, 1.03], [1080, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	if (t < 0.68) {
		return (
			<Camera frames={124} scaleStops={[[0, 1], [1, 1.05]]}>
				{BG(TOKENS.paper)}
			</Camera>
		);
	}
	return (
		<Camera frames={124} scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.paper)}
			<div
				style={{
					position: "absolute",
					top: 240,
					left: 230 + x,
					width: 620,
					height: 993,
					background: "#000000",
					boxShadow: "0 8px 30px rgba(0,0,0,0.30)",
					transform: "rotate(-2deg)",
					overflow: "hidden",
				}}
			>
				<img
					src={staticFile("a01-apology-letter-screenshot.jpg")}
					style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}}
					alt=""
				/>
			</div>
		</Camera>
	);
};

// S03 THE QUOTE (8.56-9.90): paper. Letter zoomed to the first paragraph
// (focus on the quote line, zoom 1.5); translucent yellow marker sweep
// over the real quote line, starting exactly on "I" (local 0). Zoom
// 1.0 -> 1.12 into the highlight after. The quote spans card-x 68-892
// after the zoom, so the bar runs film-x 128-952.
const S03: React.FC = () => (
	<Camera frames={40} scaleStops={[[0, 1], [0.3, 1.005], [1, 1.12]]}>
		{BG(TOKENS.paper)}
		<LetterZoom top={240} left={60} width={960} height={900} focusY={0.135} focusX={0.325} zoom={1.5} delay={0} />
		{/* Quote line sits at the card's vertical centre (240 + 450 = 690). */}
		<MarkerBar top={645} leftPct={11.9} widthPct={76.3} height={90} delay={0} />
	</Camera>
);

// S04 THE MAN (9.90-14.68): paper. Portrait left, numbers right.
const S04: React.FC = () => (
	<Camera frames={143} scaleStops={[[0, 1], [1, 1.08]]}>
		{BG(TOKENS.paper)}
		<PhotoCard src="a02-huang-portrait-2024.jpg" top={260} left={60} width={460} height={684} rotate={-1} delay={0} />
		<BigNumber value={63} decimals={0} top={300} left={580} delay={0.38} dur={0.8} fontSize={200} color={TOKENS.ink} />
		<BigNumber value={1993} decimals={0} top={580} left={580} delay={1.84} dur={1.0} fontSize={160} color={TOKENS.ink} />
		<HeroWord text="DENNY'S BOOTH" fontSize={84} top={830} left={580} width={440} delay={4.26} color={TOKENS.ink} />
	</Camera>
);

// S05 SCALE (14.68-19.80): paper. HQ photo + logo card + $4.5T count-up.
const S05: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const lineO = interpolate(t, [3.7, 4.0], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<Camera frames={154} scaleStops={[[0, 1.06], [1, 1.0]]}>
			{BG(TOKENS.paper)}
			<PhotoCard src="a03-nvidia-hq.jpg" top={260} left={60} width={960} height={587} delay={0} />
			<LogoCard top={760} left={700} width={320} height={130} delay={0} />
			<BigNumber value={4.5} decimals={1} prefix="$" top={900} left={60} delay={1.64} dur={1.2} fontSize={180} color={TOKENS.ink} />
			<HeroWord text="TRILLION" fontSize={90} top={1100} left={60} delay={1.64} color={TOKENS.heroRed} />
			<div
				style={{
					position: "absolute",
					top: 1210,
					left: 60,
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 44,
					color: TOKENS.ink,
					opacity: lineO,
				}}
			>
				THE CHIPS THAT RUN THE WORLD&apos;S AI
			</div>
		</Camera>
	);
};

// S06 THE WOMAN (19.80-25.72): paper. Document card (no face, ever) +
// unlabeled server-room stand-in. (Cards are backgrounds only — all
// text is a sibling at film coordinates, never nested inside the card.)
const S06: React.FC = () => (
	<Camera frames={178} scaleStops={[[0, 1], [1, 1.06]]}>
		{BG(TOKENS.paper)}
		<PaperCard top={260} left={60} width={960} height={600} rotate={-0.5}>
			{null}
		</PaperCard>
		<HeroWord text="ALICE HUANG" fontSize={140} top={300} left={100} delay={1.54} color={TOKENS.heroRed} />
		<MonoTag text="CHINESE CITIZEN" top={480} left={100} delay={2.72} />
		<MonoTag text="SENIOR EXECUTIVE" top={545} left={100} delay={4.16} />
		<HeroWord text="MEGASPEED" fontSize={100} top={630} left={100} delay={5.24} color={TOKENS.ink} />
		<PhotoCard src="a06-datacenter-standin.jpg" top={900} left={60} width={460} height={307} rotate={1} delay={0} />
	</Camera>
);

// S07 THE MONEY (25.72-31.30): paper. Whip in. $4.8B count-up + scale bar.
const S07: React.FC = () => (
	<ShotEnter enter="whip">
		<Camera frames={167} scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.paper)}
			<PaperCard top={260} left={60} width={960} height={700}>
				{null}
			</PaperCard>
			<MonoTag text="SINGAPORE" top={300} left={100} delay={0.52} />
			<BigNumber value={4.8} decimals={1} prefix="$" top={380} left={100} delay={1.9} dur={1.5} fontSize={170} color={TOKENS.ink} />
			<HeroWord text="BILLION" fontSize={90} top={580} left={100} delay={1.9} color={TOKENS.heroRed} />
			<ScaleBar value={4.8} top={700} left={100} width={880} delay={1.9} dur={1.5} />
			<MonoTag text="UNDER TWO YEARS" top={830} left={100} delay={4.76} />
			<MonoTag text="JUNE 2024 – FEB 2026" top={880} left={100} delay={4.76} color={TOKENS.serifGrey} />
		</Camera>
	</ShotEnter>
);

// S08 THE INTELLIGENCE CLAIM (31.30-41.04): BLACK stage (pattern
// interrupt). Red MSS hero + H200 card. Zoom punch on "recruited"
// (local 2.36).
const S08: React.FC = () => (
	<Camera
		frames={292}
		scaleStops={[[0, 1], [0.23, 1.01], [0.27, 1.1], [1, 1.12]]}
	>
		{BG(TOKENS.bgBlack)}
		<MonoTag text="US INTELLIGENCE SAYS" top={260} left={60} delay={0.64} color={TOKENS.heroRed} />
		<HeroWord text="MINISTRY OF" fontSize={120} top={330} left={60} delay={3.58} color={TOKENS.heroRed} />
		<HeroWord text="STATE SECURITY" fontSize={120} top={460} left={60} delay={3.58} color={TOKENS.heroRed} />
		<MonoTag text="MSS — CHINA'S SPY AGENCY" top={610} left={60} delay={3.58} color={TOKENS.textOnBlack} />
		<PhotoCard src="a07-h200-official.jpg" top={680} left={60} width={420} height={409} delay={8.6} />
		<HeroWord text="BEST CHIPS" fontSize={90} top={760} left={520} delay={8.6} color={TOKENS.textOnBlack} />
		<HeroWord text="TO CHINA" fontSize={110} top={1130} left={60} delay={9.44} color={TOKENS.heroRed} />
	</Camera>
);

// S09 DENIAL 1 (41.04-44.28): paper. Logo card + NORMAL MEETINGS.
const S09: React.FC = () => (
	<Camera frames={97} scaleStops={[[0, 1], [1, 1.04]]}>
		{BG(TOKENS.paper)}
		<LogoCard top={300} left={60} width={400} height={180} delay={0} />
		<HeroWord text="NORMAL" fontSize={150} top={560} left={60} delay={2.26} color={TOKENS.ink} />
		<HeroWord text="MEETINGS" fontSize={150} top={720} left={60} delay={2.26} color={TOKENS.ink} />
	</Camera>
);

// S10 DENIAL 2 (44.28-48.34): paper. Letter returns, zoomed to the board
// paragraph; "no reason to believe" as a quote card with a solid sweep
// (the phrase is the board's words, NOT in the letter text — never sweep
// the letter with words it does not contain). The quote text is gated to
// the sweep start (local 1.76) so it never appears before the voice.
const S10: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	return (
		<Camera frames={122} scaleStops={[[0, 1], [1, 1.04]]}>
			{BG(TOKENS.paper)}
			<LetterZoom top={240} left={60} width={960} height={700} focusY={0.84} focusX={0.5} zoom={1.2} delay={0} />
			{/* Paint order: card background -> solid sweep -> quote text, so the
			    text sits ON the yellow bar, never under it. */}
			<PaperCard top={1000} left={60} width={960} height={180} rotate={0}>
				{null}
			</PaperCard>
			<MarkerBar top={1048} leftPct={15} widthPct={70} height={84} delay={1.76} solid />
			{t >= 1.76 && (
				<div
					style={{
						position: "absolute",
						top: 1056,
						left: 60,
						width: 960,
						textAlign: "center",
						fontFamily: "Inter, sans-serif",
						fontWeight: 800,
						fontSize: 64,
						color: TOKENS.ink,
					}}
				>
					no reason to believe
				</div>
			)}
		</Camera>
	);
};

// S11 DENIAL 3 (48.34-50.06): paper. One word card.
const S11: React.FC = () => (
	<Camera frames={52} scaleStops={[[0, 1], [1, 1.05]]}>
		{BG(TOKENS.paper)}
		<PaperCard top={500} left={60} width={960} height={300} rotate={1}>
			{null}
		</PaperCard>
		<HeroWord text="A SMEAR" fontSize={160} top={600} left={60} width={960} textAlign="center" delay={1.38} color={TOKENS.heroRed} />
	</Camera>
);

// S12 ESCALATION (50.06-53.38): BLACK stage. Red hero.
const S12: React.FC = () => (
	<Camera frames={100} scaleStops={[[0, 1], [1, 1.08]]}>
		{BG(TOKENS.bgBlack)}
		<HeroWord text="INDEPENDENT" fontSize={130} top={500} left={60} delay={2.42} color={TOKENS.heroRed} />
		<HeroWord text="INVESTIGATION" fontSize={130} top={640} left={60} delay={2.42} color={TOKENS.heroRed} />
	</Camera>
);

// S13 CONGRESS (53.38-57.70): paper. Capitol photo + date card.
const S13: React.FC = () => (
	<Camera frames={130} scaleStops={[[0, 1], [1, 1.06]]}>
		{BG(TOKENS.paper)}
		<PhotoCard src="a05-capitol.jpg" top={240} left={60} width={560} height={840} delay={0} />
		<MonoTag text="CONGRESS" top={520} left={680} delay={0.58} />
		<HeroWord text="NOVEMBER" fontSize={64} top={600} left={680} delay={3.56} color={TOKENS.heroRed} />
		<HeroWord text="18" fontSize={160} top={690} left={680} delay={3.56} color={TOKENS.heroRed} />
		<MonoTag text="CLOSED-DOOR" top={900} left={680} delay={3.56} fontSize={28} />
		<MonoTag text="BRIEFING" top={940} left={680} delay={3.56} fontSize={28} />
	</Camera>
);

// S14 THE STOCK (57.70-60.18): paper. Whip in. Falling red line + −3%.
const S14: React.FC = () => (
	<ShotEnter enter="whip">
		<Camera frames={74} scaleStops={[[0, 1], [1, 1.05]]}>
			{BG(TOKENS.paper)}
			<FallingLine top={300} left={60} width={960} height={420} startDelay={0.5} drawDur={1.8} />
			<BigNumber value={3} decimals={0} prefix="−" suffix="%" top={800} left={60} delay={1.44} dur={0.8} fontSize={200} color={TOKENS.heroRed} />
			<MonoTag text="OVERNIGHT" top={1030} left={60} delay={1.44} />
		</Camera>
	</ShotEnter>
);

// S15 PAYOFF (60.18-67.38): BLACK stage. Letter thumbnail in the corner;
// the open question is the hero.
const S15: React.FC = () => (
	<Camera frames={216} scaleStops={[[0, 1], [1, 1.06]]}>
		{BG(TOKENS.bgBlack)}
		<div
			style={{
				position: "absolute",
				top: 260,
				left: 780,
				width: 240,
				height: 384,
				background: "#FFFFFF",
				padding: 8,
				boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
				transform: "rotate(2deg)",
			}}
		>
			<img
				src={staticFile("a01-apology-letter-screenshot.jpg")}
				style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}}
				alt=""
			/>
		</div>
		<HeroWord text="THE AFFAIR IS" fontSize={110} top={700} left={60} delay={1.2} color={TOKENS.textOnBlack} />
		<HeroWord text="ADMITTED." fontSize={110} top={820} left={60} delay={1.2} color={TOKENS.textOnBlack} />
		<HeroWord text="WHAT DID BEIJING" fontSize={110} top={1010} left={60} delay={4.24} color={TOKENS.heroRed} />
		<HeroWord text="WANT?" fontSize={110} top={1140} left={60} delay={4.24} color={TOKENS.heroRed} />
	</Camera>
);

// S16 LOOP (67.38-70.42): paper. Hook words return + letter thumbnail.
const S16: React.FC = () => (
	<Camera frames={91} scaleStops={[[0, 1.05], [1, 1.08]]}>
		{BG(TOKENS.paper)}
		<div
			style={{
				position: "absolute",
				top: 260,
				left: 840,
				width: 200,
				height: 320,
				background: "#FFFFFF",
				padding: 8,
				boxShadow: "0 8px 30px rgba(0,0,0,0.30)",
				transform: "rotate(-2deg)",
			}}
		>
			<img
				src={staticFile("a01-apology-letter-screenshot.jpg")}
				style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}}
				alt=""
			/>
		</div>
		<HeroWord text="ONE CONFESSION." fontSize={130} top={600} left={60} delay={0.66} color={TOKENS.heroRed} />
		<HeroWord text="ONE ALLEGED SPY." fontSize={130} top={800} left={60} delay={1.96} color={TOKENS.ink} />
	</Camera>
);

export const NvidiaHuangAffair: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bgBlack}}>
			<Sequence {...F(0.0, 4.42)}>
				<S01 />
			</Sequence>
			<Sequence {...F(4.42, 8.56)}>
				<S02 />
			</Sequence>
			<Sequence {...F(8.56, 9.9)}>
				<S03 />
			</Sequence>
			<Sequence {...F(9.9, 14.68)}>
				<S04 />
			</Sequence>
			<Sequence {...F(14.68, 19.8)}>
				<S05 />
			</Sequence>
			<Sequence {...F(19.8, 25.72)}>
				<S06 />
			</Sequence>
			<Sequence {...F(25.72, 31.3)}>
				<S07 />
			</Sequence>
			<Sequence {...F(31.3, 41.04)}>
				<S08 />
			</Sequence>
			<Sequence {...F(41.04, 44.28)}>
				<S09 />
			</Sequence>
			<Sequence {...F(44.28, 48.34)}>
				<S10 />
			</Sequence>
			<Sequence {...F(48.34, 50.06)}>
				<S11 />
			</Sequence>
			<Sequence {...F(50.06, 53.38)}>
				<S12 />
			</Sequence>
			<Sequence {...F(53.38, 57.7)}>
				<S13 />
			</Sequence>
			<Sequence {...F(57.7, 60.18)}>
				<S14 />
			</Sequence>
			<Sequence {...F(60.18, 67.38)}>
				<S15 />
			</Sequence>
			<Sequence {...F(67.38, 70.42)}>
				<S16 />
			</Sequence>
			<Captions />
		</AbsoluteFill>
	);
};
