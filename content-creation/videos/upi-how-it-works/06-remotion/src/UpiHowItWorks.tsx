import {
	AbsoluteFill,
	Audio,
	Composition,
	Easing,
	interpolate,
	Sequence,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";
import {loadFont} from "@remotion/fonts";
import {
	Camera,
	Captions,
	EvidenceCard,
	FONT_ANTON,
	FONT_INTER,
	FONT_MONO,
	LogoChip,
	Pop,
	ShotEnter,
	TOKENS,
	Watermark,
} from "./components";
// upi-how-it-works. Gate A APPROVED 2026-11-17 00:12 IST ("Next video").
// Gate B storyboard APPROVED. c12 fix APPROVED ("they expire", no number,
// 00:21 IST Nov 17). Voice: Kokoro af_heart (explicit go 00:20 IST Nov 17;
// Chatterbox blocked on memory).
// 219 words, 8 beats, 13 shots, 1080x1920, 30fps, 2501 frames (83.38s).
// Timings re-locked by lock_timings.py from the Kokoro af_heart VO
// (82.99s, 219 words). The S01/S02 boundary is at "Because" (not after
// "app.") so the UPI logo lands on its word in S02 while S01 stays
// logo-free per the hold-the-reveal note. Shot count and VO unchanged.
// Rules: no em dashes, no brand name in the video, hold the reveal
// (S01 opens on the railway photo + question only), one solid colour per
// act (black mechanism, deep green #0C3B2E money act), every display lands
// exactly on its VO word, real media only, claim to proof on screen at
// the spoken moment. No source text on frames. The flow diagram is built
// from the NPCI participant list and carries a "SIMPLIFIED LAYOUT"
// footnote; it is never presented as a quoted NPCI diagram.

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
await loadFont({family: "DejaVu Sans", url: staticFile("fonts/DejaVuSans.ttf")});
await loadFont({
	family: "DejaVu Sans",
	url: staticFile("fonts/DejaVuSans-Bold.ttf"),
	weight: "700",
});

export const UpiHowItWorksComposition = () => {
	return (
		<Composition
			id="UpiHowItWorks"
			component={UpiHowItWorks}
			durationInFrames={2501} // 83.38s * 30fps (Kokoro VO 82.99s + 0.39s hold)
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from locked seconds.
// Sequences are CONTIGUOUS so the visual holds through VO pauses.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// ---------------------------------------------------------------------------
// TimedEnter: a display that enters on its spoken word (SHOT-LOCAL time
// `at`) from a direction, opacity 0 -> 1. Before `at` it is invisible, so
// nothing appears before the voice says it.
// ---------------------------------------------------------------------------
const TimedEnter: React.FC<{
	at: number;
	fromX?: number;
	fromY?: number;
	dur?: number;
	children: React.ReactNode;
}> = ({at, fromX = 0, fromY = 0, dur = 0.35, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const x = interpolate(t, [at, at + dur], [fromX, 0], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const y = interpolate(t, [at, at + dur], [fromY, 0], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const o = interpolate(t, [at, at + dur * 0.6], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				transform: `translate(${x}px, ${y}px)`,
				opacity: o,
			}}
		>
			{children}
		</div>
	);
};

// ---------------------------------------------------------------------------
// TimedShow: stays in flow (no absolute positioning) - for elements nested
// inside a card. Invisible (opacity 0) before its spoken word (SHOT-LOCAL
// `at`), then fades/scales in. The space is reserved, so the card never
// jumps.
// ---------------------------------------------------------------------------
const TimedShow: React.FC<{at: number; children: React.ReactNode}> = ({
	at,
	children,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const scale = interpolate(t, [at, at + 0.2], [0.9, 1], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{opacity: o, transform: `scale(${scale})`}}>{children}</div>
	);
};

// ---------------------------------------------------------------------------
// ThesisLine: one S13 thesis line, visible from `at` until `until`
// (SHOT-LOCAL seconds). Fades in on its word, fades out as the next line
// takes over. The last line (until=null) holds to the end.
// ---------------------------------------------------------------------------
const ThesisLine: React.FC<{
	at: number;
	until: number | null;
	children: React.ReactNode;
}> = ({at, until, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const fadeIn = interpolate(t, [at, at + 0.18], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const fadeOut =
		until === null
			? 1
			: interpolate(t, [until - 0.15, until], [1, 0], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 780,
				display: "flex",
				justifyContent: "center",
				opacity: fadeIn * fadeOut,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					fontFamily: FONT_ANTON,
					fontSize: 118,
					lineHeight: 1.15,
					textAlign: "center",
					maxWidth: 960,
				}}
			>
				{children}
			</div>
		</div>
	);
};

// Full-bleed photo + flat dark scrim + caption scrim (static legibility
// scrims, not background effects).
const Photo: React.FC<{src: string; scrim?: number}> = ({src, scrim = 0.55}) => (
	<>
		<img
			src={staticFile(src)}
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				objectFit: "cover",
				objectPosition: "50% 50%",
			}}
			alt=""
		/>
		<div
			style={{
				position: "absolute",
				inset: 0,
				backgroundColor: `rgba(11, 13, 16, ${scrim})`,
			}}
		/>
		{/* Caption scrim: white captions need a dark band behind them. */}
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 1220,
				height: 250,
				backgroundColor: "rgba(11, 13, 16, 0.55)",
			}}
		/>
	</>
);

// ---------------------------------------------------------------------------
// FlowNode: one node of the S03 money-flow diagram. Dim (border dim,
// opacity 0.35) until its clause word (SHOT-LOCAL `at`), then lit
// (accent border for the NPCI node, text border otherwise). `windowedAt`:
// after that time the node dims to a thin window frame (the app node on
// "The app is just the window").
// ---------------------------------------------------------------------------
const FlowNode: React.FC<{
	at: number;
	top: number;
	accent?: boolean;
	windowedAt?: number | null;
	children: React.ReactNode;
}> = ({at, top, accent = false, windowedAt = null, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const lit = t >= at;
	const windowed = windowedAt !== null && t >= windowedAt;
	// The card background stays OPAQUE so the money dot is hidden behind
	// unlit nodes; only the text and border dim. (A whole-node opacity
	// let the dot glow through the dim card and read as a glitch.)
	const contentOpacity = windowed ? 0.45 : lit ? 1 : 0.35;
	const borderColor = windowed
		? TOKENS.accent
		: lit
			? accent
				? TOKENS.accent
				: TOKENS.text
			: TOKENS.dim;
	return (
		<div
			style={{
				position: "absolute",
				left: 180,
				width: 720,
				top,
				backgroundColor: windowed ? "transparent" : TOKENS.card,
				border: `3px solid ${borderColor}`,
				borderRadius: 20,
				padding: "26px 32px",
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: 6,
			}}
		>
			<div
				style={{
					opacity: contentOpacity,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 6,
					width: "100%",
				}}
			>
				{children}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------------------
// RangeCountUp: a number that ticks from `from` to `to` between SHOT-LOCAL
// times `at` and `at + dur`, then holds. Used for S08's Rs.28 CR -> Rs.558 CR.
// ---------------------------------------------------------------------------
const RangeCountUp: React.FC<{
	at: number;
	dur: number;
	from: number;
	to: number;
	prefix?: string;
	suffix?: string;
	fontSize?: number;
	color?: string;
}> = ({
	at,
	dur,
	from,
	to,
	prefix = "",
	suffix = "",
	fontSize = 120,
	color = TOKENS.accent,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const v = interpolate(t, [at, at + dur], [from, to], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const shown = t < at ? "" : `${prefix}${Math.round(v)}${suffix}`;
	return (
		<span
			style={{
				fontFamily: FONT_ANTON,
				fontSize,
				lineHeight: 1,
				color,
			}}
		>
			{shown}
		</span>
	);
};

// ---------------------------------------------------------------------------
// BarRow: one row of the S06 share chart. The fill grows from 0 to its
// share width between SHOT-LOCAL `at` and `at + 0.8`. The value label
// appears when the bar finishes. Top-two bars light in accent when the
// "8 OUT OF 10" callout lands (`accentAt`).
// ---------------------------------------------------------------------------
const BarRow: React.FC<{
	at: number;
	top: number;
	label: string;
	share: number;
	accentAt?: number | null;
}> = ({at, top, label, share, accentAt = null}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const maxW = 620;
	const target = (share / 45.57) * maxW;
	const w = interpolate(t, [at, at + 0.8], [0, target], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const valueO = interpolate(t, [at + 0.8, at + 0.95], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const fillColor =
		accentAt !== null && t >= accentAt ? TOKENS.accent : TOKENS.text;
	return (
		<div
			style={{
				position: "absolute",
				left: 90,
				top,
				width: 900,
			}}
		>
			<div
				style={{
					fontFamily: FONT_INTER,
					fontWeight: 800,
					fontSize: 38,
					color: TOKENS.text,
					marginBottom: 10,
				}}
			>
				{label}
			</div>
			<div
				style={{
					position: "relative",
					width: maxW,
					height: 44,
					backgroundColor: TOKENS.line,
					borderRadius: 22,
				}}
			>
				<div
					style={{
						width: Math.max(w, t >= at ? 6 : 0),
						height: 44,
						backgroundColor: fillColor,
						borderRadius: 22,
					}}
				/>
				<div
					style={{
						position: "absolute",
						left: Math.min(target + 18, maxW + 18),
						top: 0,
						fontFamily: FONT_INTER,
						fontWeight: 800,
						fontSize: 40,
						lineHeight: "44px",
						color: TOKENS.text,
						opacity: valueO,
						whiteSpace: "nowrap",
					}}
				>
					{share}%
				</div>
			</div>
		</div>
	);
};

const UpiHowItWorks: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			<Audio src={staticFile("vo_full-kokoro.wav")} />

			{/* S01 0.00-1.94 HOOK. Railway photo full-screen, slow push-in.
			    "WHY 40 UPI APPS?" only, no logo, no name (hold the reveal).
			    Enter: none (first shot). */}
			<Sequence {...F(0.0, 1.94)}>
				<Camera frames={58} scaleStops={[[0, 1], [1, 1.08]]}>
					<Photo src="images/railway-tracks-2.jpg" />
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							top: 700,
							textAlign: "center",
							fontFamily: FONT_ANTON,
							fontSize: 118,
							lineHeight: 1.1,
							color: TOKENS.text,
						}}
					>
						WHY 40
						<br />
						UPI APPS?
					</div>
				</Camera>
			</Sequence>

			{/* S02 1.94-6.70 THE RAILWAY LINE. Black stage. UPI logo lands
			    centre on "UPI" (local 0.22, "Because UPI is not an app").
			    "IT'S A RAILWAY LINE." lands on "It's" (local 1.76). Five
			    app-icon trains slide in along the rail on "Anyone"
			    (local 3.26), 40-80ms apart. Enter: zoom punch. */}
			<Sequence {...F(1.94, 6.7)}>
				<ShotEnter enter="punch">
					<Camera frames={143} scaleStops={[[0, 1], [1, 1.04]]}>
						<TimedEnter at={1.76} fromY={-40}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 340,
									textAlign: "center",
									fontFamily: FONT_ANTON,
									fontSize: 88,
									lineHeight: 1.05,
									color: TOKENS.text,
								}}
							>
								IT&rsquo;S A<br />
								RAILWAY LINE.
							</div>
						</TimedEnter>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 600,
								display: "flex",
								justifyContent: "center",
							}}
						>
							<TimedEnter at={0.22} fromY={-300}>
								<LogoChip width={400} height={190}>
									<img
										src={staticFile("logos/upi-logo.png")}
										style={{width: 340, height: 120, objectFit: "contain"}}
										alt="UPI"
									/>
								</LogoChip>
							</TimedEnter>
						</div>
						{/* The rail + five app-icon trains. */}
						<div
							style={{
								position: "absolute",
								left: 90,
								right: 90,
								top: 1000,
								height: 6,
								backgroundColor: TOKENS.line,
								borderRadius: 3,
							}}
						/>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 942,
								display: "flex",
								justifyContent: "center",
								gap: 56,
							}}
						>
							<TimedEnter at={3.26} fromX={500}>
								<LogoChip width={120} height={120}>
									<img
										src={staticFile("logos/phonepe-logo.png")}
										style={{width: 100, height: 31, objectFit: "contain"}}
										alt="PhonePe"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={3.34} fromX={500}>
								<LogoChip width={120} height={120}>
									<img
										src={staticFile("logos/googlepay-logo.png")}
										style={{width: 96, height: 96, objectFit: "contain"}}
										alt="Google Pay"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={3.42} fromX={500}>
								<LogoChip width={120} height={120}>
									<img
										src={staticFile("logos/paytm-logo.png")}
										style={{width: 100, height: 32, objectFit: "contain"}}
										alt="Paytm"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={3.5} fromX={500}>
								<LogoChip width={120} height={120}>
									<img
										src={staticFile("logos/navi-logo.png")}
										style={{width: 96, height: 96, objectFit: "contain"}}
										alt="Navi"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={3.58} fromX={500}>
								<LogoChip width={120} height={120}>
									<img
										src={staticFile("logos/supermoney-logo.png")}
										style={{width: 96, height: 96, objectFit: "contain"}}
										alt="super.money"
									/>
								</LogoChip>
							</TimedEnter>
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 6.70-17.08 THE FLOW. Black stage. The money-flow diagram
			    builds in one frame, one node per clause: YOU, IN AN APP
			    (+ UPI PIN tag) 1.26, YOUR BANK DEBITS 2.28, NPCI SWITCH
			    4.16, SELLER'S BANK CREDITS 6.72, SELLER 7.80. A money dot
			    travels the rail between nodes. On "The app is just the
			    window" (local 8.56) the app node dims to a thin window
			    frame. "SIMPLIFIED LAYOUT" footnote. Enter: cut. */}
			<Sequence {...F(6.7, 17.08)}>
				<Camera frames={311} scaleStops={[[0, 1], [1, 1.05]]}>
					{/* Vertical rail behind the nodes. */}
					<div
						style={{
							position: "absolute",
							left: 537,
							top: 355,
							width: 6,
							height: 584,
							backgroundColor: TOKENS.line,
							borderRadius: 3,
						}}
					/>
					<MoneyDot />
					<FlowNode at={1.26} top={300} windowedAt={8.56}>
						<div
							style={{
								fontFamily: FONT_INTER,
								fontWeight: 800,
								fontSize: 44,
								color: TOKENS.text,
								textAlign: "center",
							}}
						>
							YOU, IN AN APP
						</div>
						<div
							style={{
								fontFamily: FONT_MONO,
								fontWeight: 700,
								fontSize: 30,
								letterSpacing: 3,
								color: TOKENS.accent,
							}}
						>
							UPI PIN
						</div>
					</FlowNode>
					<FlowNode at={2.28} top={446}>
						<div
							style={{
								fontFamily: FONT_INTER,
								fontWeight: 800,
								fontSize: 44,
								color: TOKENS.text,
								textAlign: "center",
							}}
						>
							YOUR BANK DEBITS
						</div>
					</FlowNode>
					<FlowNode at={4.16} top={592} accent>
						<div
							style={{
								fontFamily: FONT_INTER,
								fontWeight: 800,
								fontSize: 48,
								color: TOKENS.text,
								textAlign: "center",
							}}
						>
							NPCI, THE SWITCH
						</div>
					</FlowNode>
					<FlowNode at={6.72} top={738}>
						<div
							style={{
								fontFamily: FONT_INTER,
								fontWeight: 800,
								fontSize: 44,
								color: TOKENS.text,
								textAlign: "center",
							}}
						>
							SELLER&rsquo;S BANK CREDITS
						</div>
					</FlowNode>
					<FlowNode at={7.8} top={884}>
						<div
							style={{
								fontFamily: FONT_INTER,
								fontWeight: 800,
								fontSize: 44,
								color: TOKENS.text,
								textAlign: "center",
							}}
						>
							SELLER
						</div>
					</FlowNode>
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							top: 1060,
							textAlign: "center",
							fontFamily: FONT_MONO,
							fontWeight: 700,
							fontSize: 28,
							letterSpacing: 4,
							color: TOKENS.muted,
						}}
					>
						SIMPLIFIED LAYOUT
					</div>
				</Camera>
			</Sequence>

			{/* S04 17.08-21.94 THE FIVE APPS. Black stage. The five logos
			    land in a row, one on its spoken name: Google 0.00,
			    PhonePe 1.19, Paytm 1.73, Navi 2.28, super.money 3.16.
			    "NONE OF THEM ARE BANKS." lands on "None" (local 3.70).
			    Enter: slide. */}
			<Sequence {...F(17.08, 21.94)}>
				<ShotEnter enter="slide">
					<Camera frames={146} scaleStops={[[0, 1], [1, 1.04]]}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 680,
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
								gap: 24,
							}}
						>
							<TimedEnter at={0.0} fromY={-300}>
								<LogoChip width={150} height={150}>
									<img
										src={staticFile("logos/googlepay-logo.png")}
										style={{width: 130, height: 130, objectFit: "contain"}}
										alt="Google Pay"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={1.19} fromY={-300}>
								<LogoChip width={200} height={120}>
									<img
										src={staticFile("logos/phonepe-logo.png")}
										style={{width: 180, height: 55, objectFit: "contain"}}
										alt="PhonePe"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={1.73} fromY={-300}>
								<LogoChip width={200} height={120}>
									<img
										src={staticFile("logos/paytm-logo.png")}
										style={{width: 180, height: 57, objectFit: "contain"}}
										alt="Paytm"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={2.28} fromY={-300}>
								<LogoChip width={150} height={150}>
									<img
										src={staticFile("logos/navi-logo.png")}
										style={{width: 130, height: 130, objectFit: "contain"}}
										alt="Navi"
									/>
								</LogoChip>
							</TimedEnter>
							<TimedEnter at={3.16} fromY={-300}>
								<LogoChip width={150} height={150}>
									<img
										src={staticFile("logos/supermoney-logo.png")}
										style={{width: 130, height: 130, objectFit: "contain"}}
										alt="super.money"
									/>
								</LogoChip>
							</TimedEnter>
						</div>
						<TimedEnter at={3.7} fromY={40}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 980,
									textAlign: "center",
									fontFamily: FONT_ANTON,
									fontSize: 84,
									lineHeight: 1.1,
									color: TOKENS.text,
								}}
							>
								NONE OF THEM
								<br />
								ARE BANKS.
							</div>
						</TimedEnter>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 21.94-28.92 TPAP. Black stage. Definition card on
			    "They're" (local 0.00): "TPAP = A NON-BANK APP THAT OFFERS
			    UPI THROUGH A PSP BANK" + mini-diagram APP -> PSP BANK ->
			    NPCI. On "That's" (local 4.24) the card fades and the rails
			    return with many small train tiles; "40 ON THE SAME RAILS"
			    lands on "40" (local 4.72). Enter: cut. */}
			<Sequence {...F(21.94, 28.92)}>
				<Camera frames={209} scaleStops={[[0, 1], [1, 1.04]]}>
					<TpapCardFade at={4.24}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 460,
								display: "flex",
								justifyContent: "center",
							}}
						>
							<EvidenceCard width={880} padding={48}>
								<div
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 52,
										lineHeight: 1.3,
										color: TOKENS.paperInk,
										textAlign: "center",
									}}
								>
									TPAP = A NON-BANK APP THAT OFFERS UPI
									THROUGH A PSP BANK.
								</div>
								<div
									style={{
										height: 2,
										backgroundColor: "#D8D5CE",
										margin: "30px 0 26px",
									}}
								/>
								<div
									style={{
										fontFamily: FONT_MONO,
										fontWeight: 700,
										fontSize: 36,
										letterSpacing: 2,
										color: TOKENS.paperMuted,
										textAlign: "center",
									}}
								>
									APP -&gt; PSP BANK -&gt; NPCI
								</div>
							</EvidenceCard>
						</div>
					</TpapCardFade>
					{/* Rails return: many small train tiles + the payoff. */}
					<TimedEnter at={4.24} fromX={500}>
						<div
							style={{
								position: "absolute",
								left: 90,
								right: 90,
								top: 760,
								height: 6,
								backgroundColor: TOKENS.line,
								borderRadius: 3,
							}}
						/>
					</TimedEnter>
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							top: 700,
							display: "flex",
							justifyContent: "center",
							gap: 28,
						}}
					>
						{[
							"logos/phonepe-logo.png",
							"logos/googlepay-logo.png",
							"logos/paytm-logo.png",
							"logos/navi-logo.png",
							"logos/supermoney-logo.png",
							"logos/phonepe-logo.png",
							"logos/googlepay-logo.png",
							"logos/paytm-logo.png",
						].map((src, i) => (
							<TimedEnter key={i} at={4.24 + i * 0.08} fromX={400}>
								<LogoChip width={72} height={72}>
									<img
										src={staticFile(src)}
										style={{width: 58, height: 58, objectFit: "contain"}}
										alt=""
									/>
								</LogoChip>
							</TimedEnter>
						))}
					</div>
					<TimedEnter at={4.72} fromY={40}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 940,
								textAlign: "center",
								fontFamily: FONT_ANTON,
								fontSize: 96,
								lineHeight: 1.1,
								color: TOKENS.accent,
							}}
						>
							40 ON THE
							<br />
							SAME RAILS
						</div>
					</TimedEnter>
				</Camera>
			</Sequence>

			{/* S06 28.92-42.58 THE SHARES. Black stage. Horizontal bar
			    chart (rebuilt from NPCI/MediaNama data): PhonePe 45.57%
			    (1.98), Google Pay 32.23% (3.64), Paytm 8.1% (5.84, on
			    "Together"), Navi 4.76% (9.24), super.money 1.69% (11.75).
			    "8 OUT OF 10" callout lands on "8" (local 6.64) and the
			    top two bars light in accent. "SEP 2026" data tag.
			    Enter: zoom punch. */}
			<Sequence {...F(28.92, 42.58)}>
				<ShotEnter enter="punch">
					<Camera frames={410} scaleStops={[[0, 1], [1, 1.03]]}>
						<TimedEnter at={6.64} fromY={-40}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 260,
									textAlign: "center",
									fontFamily: FONT_ANTON,
									fontSize: 104,
									lineHeight: 1,
									color: TOKENS.accent,
								}}
							>
								8 OUT OF 10
							</div>
						</TimedEnter>
						<BarRow at={1.98} top={420} label="PHONEPE" share={45.57} accentAt={6.64} />
						<BarRow at={3.64} top={560} label="GOOGLE PAY" share={32.23} accentAt={6.64} />
						<BarRow at={5.84} top={700} label="PAYTM" share={8.1} />
						<BarRow at={9.24} top={840} label="NAVI" share={4.76} />
						<BarRow at={11.75} top={980} label="SUPER.MONEY" share={1.69} />
						<div
							style={{
								position: "absolute",
								left: 90,
								top: 1140,
								fontFamily: FONT_MONO,
								fontWeight: 700,
								fontSize: 32,
								letterSpacing: 4,
								color: TOKENS.accent,
							}}
						>
							SEP 2026
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 42.58-50.12 ZERO CHARGES. DEEP GREEN stage. Pattern
			    interrupt: the stage flip (circular wipe in). Evidence
			    card: giant "Rs.0" + "UPI ITSELF EARNS NOTHING" + "ZERO
			    CHARGES SINCE JAN 2020". On "So" (local 3.86) the card
			    fades and "SO HOW DO THE APPS MAKE MONEY?" takes the
			    frame. Enter: wipe. */}
			<Sequence {...F(42.58, 50.12)}>
				<ShotEnter enter="wipe">
					<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
						<Camera frames={226} scaleStops={[[0, 1], [1, 1.03]]}>
							<Rs0CardFade at={3.86}>
								<div
									style={{
										position: "absolute",
										left: 0,
										right: 0,
										top: 440,
										display: "flex",
										justifyContent: "center",
									}}
								>
									<EvidenceCard width={880} padding={52}>
										<div
											style={{
												display: "flex",
												alignItems: "baseline",
												justifyContent: "center",
												gap: 20,
											}}
										>
											<span
												style={{
													fontFamily: FONT_ANTON,
													fontSize: 190,
													lineHeight: 1,
													color: TOKENS.paperInk,
												}}
											>
												Rs.0
											</span>
										</div>
										<div
											style={{
												fontFamily: FONT_INTER,
												fontWeight: 800,
												fontSize: 48,
												color: TOKENS.paperInk,
												textAlign: "center",
												marginTop: 18,
											}}
										>
											UPI ITSELF EARNS NOTHING
										</div>
										<div
											style={{
												fontFamily: FONT_MONO,
												fontWeight: 700,
												fontSize: 34,
												letterSpacing: 4,
												color: TOKENS.paperMuted,
												textAlign: "center",
												marginTop: 22,
											}}
										>
											ZERO CHARGES SINCE JAN 2020
										</div>
									</EvidenceCard>
								</div>
							</Rs0CardFade>
							<TimedEnter at={3.86} fromY={40}>
								<div
									style={{
										position: "absolute",
										left: 0,
										right: 0,
										top: 640,
										textAlign: "center",
										fontFamily: FONT_ANTON,
										fontSize: 108,
										lineHeight: 1.15,
										color: TOKENS.text,
									}}
								>
									SO HOW DO THE
									<br />
									APPS MAKE MONEY?
								</div>
							</TimedEnter>
						</Camera>
					</AbsoluteFill>
				</ShotEnter>
			</Sequence>

			{/* S08 50.12-59.76 PHONEPE. Deep green stage. Evidence card
			    with the PhonePe logo: "657M USERS" lands on "657"
			    (local 0.84); the count-up "Rs.28 CR -> Rs.558 CR" runs
			    from "28" (local 5.76) to "558" (local 6.88). "FY23 TO
			    FY25" tag. Enter: cut. */}
			<Sequence {...F(50.12, 59.76)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
					<Camera frames={289} scaleStops={[[0, 1.03], [1, 1]]}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 420,
								display: "flex",
								justifyContent: "center",
							}}
						>
							<EvidenceCard width={880} padding={48}>
								<div
									style={{
										display: "flex",
										justifyContent: "center",
									}}
								>
									<img
										src={staticFile("logos/phonepe-logo.png")}
										style={{width: 300, height: 91, objectFit: "contain"}}
										alt="PhonePe"
									/>
								</div>
								<TimedShow at={0.84}>
									<div
										style={{
											fontFamily: FONT_ANTON,
											fontSize: 110,
											lineHeight: 1,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 30,
										}}
									>
										657M USERS
									</div>
								</TimedShow>
								<div
									style={{
										height: 2,
										backgroundColor: "#D8D5CE",
										margin: "30px 0 26px",
									}}
								/>
								<TimedShow at={5.76}>
									<div
										style={{
											display: "flex",
											alignItems: "baseline",
											justifyContent: "center",
											gap: 16,
										}}
									>
										<span
											style={{
												fontFamily: FONT_INTER,
												fontWeight: 800,
												fontSize: 44,
												color: TOKENS.paperMuted,
											}}
										>
											Rs.28 CR -&gt;
										</span>
										<RangeCountUp
											at={5.76}
											dur={1.12}
											from={28}
											to={558}
											prefix="Rs."
											suffix=" CR"
											fontSize={120}
											color={TOKENS.paperInk}
										/>
									</div>
								</TimedShow>
								<TimedShow at={5.76}>
									<div
										style={{
											fontFamily: FONT_MONO,
											fontWeight: 700,
											fontSize: 32,
											letterSpacing: 4,
											color: TOKENS.paperMuted,
											textAlign: "center",
											marginTop: 18,
										}}
									>
										LENDING + INSURANCE, FY23 TO FY25
									</div>
								</TimedShow>
							</EvidenceCard>
						</div>
					</Camera>
				</AbsoluteFill>
			</Sequence>

			{/* S09 59.76-63.16 NAVI. Deep green stage. Navi card: "UPI
			    FREE" from the shot start, struck through by "LOANS"
			    landing on "loans" (local 2.50), with "PERSONAL LOANS UP
			    TO Rs.20 LAKH" and "MUTUAL FUNDS, INSURANCE" below.
			    Enter: slide. */}
			<Sequence {...F(59.76, 63.16)}>
				<ShotEnter enter="slide">
					<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
						<Camera frames={102} scaleStops={[[0, 1], [1, 1.04]]}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 460,
									display: "flex",
									justifyContent: "center",
								}}
							>
								<EvidenceCard width={880} padding={48}>
									<div
										style={{
											display: "flex",
											justifyContent: "center",
										}}
									>
										<img
											src={staticFile("logos/navi-logo.png")}
											style={{width: 130, height: 130, objectFit: "contain"}}
											alt="Navi"
										/>
									</div>
									<div
										style={{
											position: "relative",
											fontFamily: FONT_ANTON,
											fontSize: 104,
											lineHeight: 1.1,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 26,
										}}
									>
										UPI FREE
										<StrikeLine at={2.5} />
									</div>
									<TimedShow at={2.5}>
										<div
											style={{
												fontFamily: FONT_ANTON,
												fontSize: 120,
												lineHeight: 1,
												color: TOKENS.accent,
												textAlign: "center",
												marginTop: 18,
											}}
										>
											LOANS
										</div>
									</TimedShow>
									<TimedShow at={2.5}>
										<div
											style={{
												fontFamily: FONT_INTER,
												fontWeight: 800,
												fontSize: 40,
												color: TOKENS.paperMuted,
												textAlign: "center",
												marginTop: 20,
												lineHeight: 1.4,
											}}
										>
											PERSONAL LOANS UP TO Rs.20 LAKH
											<br />
											MUTUAL FUNDS, INSURANCE
										</div>
									</TimedShow>
								</EvidenceCard>
							</div>
						</Camera>
					</AbsoluteFill>
				</ShotEnter>
			</Sequence>

			{/* S10 63.16-66.56 SUPER.MONEY. Deep green stage. super.money
			    card: "UP TO 5% CASHBACK" from the shot start, "CREDIT
			    CARDS" lands on "credit" (local 2.26). Enter: zoom punch. */}
			<Sequence {...F(63.16, 66.56)}>
				<ShotEnter enter="punch">
					<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
						<Camera frames={102} scaleStops={[[0, 1], [1, 1.04]]}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 480,
									display: "flex",
									justifyContent: "center",
								}}
							>
								<EvidenceCard width={880} padding={48}>
									<div
										style={{
											display: "flex",
											justifyContent: "center",
										}}
									>
										<img
											src={staticFile("logos/supermoney-logo.png")}
											style={{width: 130, height: 130, objectFit: "contain"}}
											alt="super.money"
										/>
									</div>
									<div
										style={{
											fontFamily: FONT_ANTON,
											fontSize: 100,
											lineHeight: 1.1,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 26,
										}}
									>
										UP TO 5%<br />
										CASHBACK
									</div>
									<TimedShow at={2.26}>
										<div
											style={{
												fontFamily: FONT_ANTON,
												fontSize: 108,
												lineHeight: 1,
												color: TOKENS.accent,
												textAlign: "center",
												marginTop: 22,
											}}
										>
											CREDIT CARDS
										</div>
									</TimedShow>
								</EvidenceCard>
							</div>
						</Camera>
					</AbsoluteFill>
				</ShotEnter>
			</Sequence>

			{/* S11 66.56-72.94 NAVI COINS. Deep green stage. Navi Coins
			    card: the card pops on "Navi" (local 1.20); a code-drawn
			    gold coin stack, "1 COIN = 1 PAISA" on "One" (local
			    3.18), "100 COINS = Rs.1" on "paisa" (local 4.10),
			    "THEY EXPIRE" (no number) on "expire" (local 5.04).
			    Enter: cut. */}
			<Sequence {...F(66.56, 72.94)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
					<Camera frames={191} scaleStops={[[0, 1], [1, 1.04]]}>
						<Pop at={1.2} top={430}>
							<EvidenceCard width={880} padding={48}>
								<div
									style={{
										display: "flex",
										justifyContent: "center",
										alignItems: "flex-end",
										height: 150,
									}}
								>
									<GoldCoin left={-70} top={30} />
									<GoldCoin left={0} top={0} />
									<GoldCoin left={70} top={30} />
								</div>
								<TimedShow at={3.18}>
									<div
										style={{
											fontFamily: FONT_ANTON,
											fontSize: 104,
											lineHeight: 1.05,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 24,
										}}
									>
										1 COIN = 1 PAISA
									</div>
								</TimedShow>
								<TimedShow at={4.1}>
									<div
										style={{
											fontFamily: FONT_INTER,
											fontWeight: 800,
											fontSize: 48,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 14,
										}}
									>
										100 COINS = Rs.1
									</div>
								</TimedShow>
								<TimedShow at={5.04}>
									<div
										style={{
											fontFamily: FONT_ANTON,
											fontSize: 72,
											lineHeight: 1.1,
											color: TOKENS.accent,
											textAlign: "center",
											marginTop: 20,
										}}
									>
										THEY EXPIRE
									</div>
								</TimedShow>
							</EvidenceCard>
						</Pop>
					</Camera>
				</AbsoluteFill>
			</Sequence>

			{/* S12 72.94-78.92 CASHBACK MATCH. Deep green stage. Card pops
			    on "super.money" (shot start): "100% MATCH" on "matches"
			    (local 1.02), "30 DAYS" on "30" (local 2.54), "CAPPED AT
			    Rs.100 PER FRIEND" on "capped" (local 3.40). Official
			    terms only. Enter: slide. */}
			<Sequence {...F(72.94, 78.92)}>
				<ShotEnter enter="slide">
					<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
						<Camera frames={179} scaleStops={[[0, 1], [1, 1.04]]}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 480,
									display: "flex",
									justifyContent: "center",
								}}
							>
								<EvidenceCard width={880} padding={48}>
									<TimedShow at={1.02}>
										<div
											style={{
												fontFamily: FONT_ANTON,
												fontSize: 120,
												lineHeight: 1,
												color: TOKENS.paperInk,
												textAlign: "center",
											}}
										>
											100% MATCH
										</div>
									</TimedShow>
									<TimedShow at={2.54}>
										<div
											style={{
												fontFamily: FONT_INTER,
												fontWeight: 800,
												fontSize: 56,
												color: TOKENS.paperInk,
												textAlign: "center",
												marginTop: 22,
											}}
										>
											30 DAYS
										</div>
									</TimedShow>
									<TimedShow at={3.4}>
										<div
											style={{
												fontFamily: FONT_INTER,
												fontWeight: 800,
												fontSize: 44,
												color: TOKENS.paperMuted,
												textAlign: "center",
												marginTop: 20,
											}}
										>
											CAPPED AT Rs.100 PER FRIEND
										</div>
									</TimedShow>
								</EvidenceCard>
							</div>
						</Camera>
					</AbsoluteFill>
				</ShotEnter>
			</Sequence>

			{/* S13 78.92-83.38 THE THESIS. Deep green stage. Three lines,
			    each replacing the last: line 1 at 0.00, line 2 at 1.78,
			    payoff at 3.08 holds to the end. No attribution: a
			    strategy summary, not a company quote. Enter: cut. */}
			<Sequence {...F(78.92, 83.38)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.green}}>
					<Camera frames={134} scaleStops={[[0, 1], [1, 1.05]]}>
						<ThesisLine at={0} until={1.78}>
							<span style={{color: TOKENS.text}}>Own the </span>
							<span style={{color: TOKENS.accent}}>distribution</span>
							<span style={{color: TOKENS.text}}> first.</span>
						</ThesisLine>
						<ThesisLine at={1.78} until={3.08}>
							<span style={{color: TOKENS.text}}>Then make the </span>
							<span style={{color: TOKENS.accent}}>sales.</span>
						</ThesisLine>
						<ThesisLine at={3.08} until={null}>
							<span style={{color: TOKENS.text}}>That&rsquo;s the </span>
							<span style={{color: TOKENS.accent}}>whole game.</span>
						</ThesisLine>
					</Camera>
				</AbsoluteFill>
			</Sequence>

			<Captions />
			<Watermark />
		</AbsoluteFill>
	);
};

// The money dot in S03: travels the vertical rail between node centres
// (355, 501, 647, 793, 939) as the VO reaches each clause: You 1.26,
// Your 2.28, NPCI 4.16, The(other) 6.72, seller 7.80. Before 1.26 it sits
// hidden above the first node.
const MoneyDot: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const y = interpolate(
		t,
		[0, 1.26, 2.28, 4.16, 6.72, 7.8],
		[355, 355, 501, 647, 793, 939],
		{
			easing: Easing.out(Easing.cubic),
			extrapolateLeft: "clamp",
			extrapolateRight: "clamp",
		},
	);
	const o = interpolate(t, [1.26, 1.4], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 527,
				top: y - 13,
				width: 26,
				height: 26,
				borderRadius: "50%",
				backgroundColor: TOKENS.accent,
				opacity: o,
				boxShadow: "0 0 24px rgba(255, 212, 0, 0.7)",
			}}
		/>
	);
};

// The S05 TPAP card: visible from the shot start, fades out on "That's"
// (local `at`) as the rails return.
const TpapCardFade: React.FC<{at: number; children: React.ReactNode}> = ({
	at,
	children,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.3], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return <div style={{opacity: o}}>{children}</div>;
};

// The S07 Rs.0 card: visible from the shot start, fades out on "So"
// (local `at`) as the question takes the frame.
const Rs0CardFade: React.FC<{at: number; children: React.ReactNode}> = ({
	at,
	children,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.3], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return <div style={{opacity: o}}>{children}</div>;
};

// The S09 strike line across "UPI FREE": draws left-to-right on "loans"
// (SHOT-LOCAL `at`).
const StrikeLine: React.FC<{at: number}> = ({at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const w = interpolate(t, [at, at + 0.2], [0, 100], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: "12%",
				right: "12%",
				top: "52%",
				height: 10,
				backgroundColor: TOKENS.accent,
				transform: `scaleX(${w / 100})`,
				transformOrigin: "left center",
				borderRadius: 5,
			}}
		/>
	);
};

// One gold coin in the S11 coin stack: a gold disc with a rupee mark.
const GoldCoin: React.FC<{left: number; top: number}> = ({left, top}) => {
	return (
		<div
			style={{
				position: "relative",
				left,
				top,
				width: 120,
				height: 120,
				borderRadius: "50%",
				backgroundColor: TOKENS.gold,
				border: "6px solid #B8860B",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: FONT_ANTON,
				fontSize: 64,
				color: "#7A5A00",
				margin: "0 -14px",
			}}
		>
			₹
		</div>
	);
};
