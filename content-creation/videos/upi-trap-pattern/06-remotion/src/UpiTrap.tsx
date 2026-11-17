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
	CountUp,
	EvidenceCard,
	FONT_ANTON,
	FONT_INTER,
	FONT_MONO,
	LogoChip,
	PersonFigure,
	Pop,
	ShotEnter,
	TOKENS,
	Watermark,
} from "./components";
// upi-trap-pattern. Gate A APPROVED 2026-11-16 23:31 IST ("Go for it").
// Gate B storyboard APPROVED 2026-11-16 23:44 IST. c12 fix APPROVED.
// 204 words, 7 beats, 12 shots, 1080x1920, 30fps, 2697 frames (89.9s).
// Timings re-locked by lock_timings.py from the Kokoro af_heart VO
// (89.56s, 205 words). Voice: Kokoro af_heart (Chatterbox blocked on
// memory, ~688 MB free, needs ~4.5 GB).
// Rules: no em dashes, no brand name in the video, hold the reveal
// (S01 opens on "FREE" only, logos land on their spoken words), one solid
// colour per case (black UPI, Jio blue #0A2885, black Android + close),
// every display lands exactly on its VO word, real media only, claim to
// proof on screen at the spoken moment. No source text on frames (the
// storyboard's "(PIB, 18 Apr 2025)" line is rendered as the date only).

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

export const UpiTrapComposition = () => {
	return (
		<Composition
			id="UpiTrap"
			component={UpiTrap}
			durationInFrames={2697} // 89.9s * 30fps (Kokoro VO 89.56s + 0.34s hold)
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
// nothing appears before the voice says it. At frame 0 of a shot with
// at=0 the opacity is 0, which is how S01 holds the reveal (frame 1 =
// "FREE" only).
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
// TimedShow: like Pop but stays in flow (no absolute positioning) - for
// elements nested inside a card. Invisible (opacity 0) before its spoken
// word (SHOT-LOCAL `at`), then fades/scales in. The space is reserved,
// so the card never jumps.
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
// RupeeLight: one ₹ symbol that is dim until its spoken word (SHOT-LOCAL
// `at`), then turns yellow. Used for the S07 "every rupee visible" beat.
// ---------------------------------------------------------------------------
const RupeeLight: React.FC<{at: number}> = ({at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const color = t < at ? TOKENS.dim : TOKENS.accent;
	const scale = interpolate(t, [at, at + 0.2], [0.85, 1], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<span
			style={{
				fontFamily: FONT_ANTON,
				fontSize: 96,
				lineHeight: 1,
				color,
				transform: `scale(${scale})`,
				display: "inline-block",
				margin: "0 14px",
			}}
		>
			₹
		</span>
	);
};

// ---------------------------------------------------------------------------
// ThesisLine: one S12 thesis line, visible from `at` until `until`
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
const Photo: React.FC<{src: string; scrim?: number}> = ({src, scrim = 0.45}) => (
	<>
		<img
			src={staticFile(src)}
			style={{
				position: "absolute",
				inset: 0,
				width: "100%",
				height: "100%",
				objectFit: "cover",
				// Bias right so the woman's face (right of frame) and the
				// BharatQR standee (centre) both survive the 9:16 crop.
				objectPosition: "60% 50%",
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
		{/* Top scrim so the count-up numbers read over the busy shelves. */}
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 0,
				height: 760,
				background:
					"linear-gradient(rgba(11, 13, 16, 0.72), rgba(11, 13, 16, 0))",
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

const UpiTrap: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			<Audio src={staticFile("vo_full-kokoro.wav")} />

			{/* S01 0.00-7.16 HOOK. Black. "FREE" only at frame 1; the three
			    logos land on their spoken words: UPI 0.00, Jio 1.57,
			    Android 2.96. Logos sit on white chips (grey/blue logos
			    need white behind them on black). */}
			<Sequence {...F(0.0, 7.16)}>
				<Camera frames={215} scaleStops={[[0, 1], [1, 1.04]]} origin="50% 45%">
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							top: 520,
							textAlign: "center",
							fontFamily: FONT_ANTON,
							fontSize: 300,
							lineHeight: 1,
							color: TOKENS.text,
							letterSpacing: 6,
						}}
					>
						FREE
					</div>
					<div
						style={{
							position: "absolute",
							left: 0,
							right: 0,
							top: 980,
							display: "flex",
							justifyContent: "center",
							alignItems: "center",
							gap: 36,
						}}
					>
						<TimedEnter at={0.0} fromX={-500}>
							<LogoChip width={400} height={190}>
								<img
									src={staticFile("logos/upi-logo.png")}
									style={{width: 340, height: 120, objectFit: "contain"}}
									alt="UPI"
								/>
							</LogoChip>
						</TimedEnter>
						<TimedEnter at={1.57} fromX={500}>
							<LogoChip width={200} height={200}>
								<img
									src={staticFile("logos/jio-logo.png")}
									style={{width: 172, height: 172, objectFit: "contain"}}
									alt="Jio"
								/>
							</LogoChip>
						</TimedEnter>
						<TimedEnter at={2.96} fromY={-400}>
							<LogoChip width={280} height={190}>
								<img
									src={staticFile("logos/android-robot.png")}
									style={{width: 230, height: 129, objectFit: "contain"}}
									alt="Android"
								/>
							</LogoChip>
						</TimedEnter>
					</div>
				</Camera>
			</Sequence>

			{/* S02 7.16-17.50 UPI SCALE. Kirana photo full-screen, slow
			    push-in. Count-up 25.47bn on "25" (local 6.46), ₹31.53
			    lakh crore on "31" (local 8.38). OCT 2026 tag with the
			    first number. Enter: slide. */}
			<Sequence {...F(7.16, 17.5)}>
				<ShotEnter enter="slide">
					<Camera frames={310} scaleStops={[[0, 1], [1, 1.08]]}>
						<Photo src="images/upi-kirana.jpg" />
						<Pop at={6.46} top={280} left={80}>
							<div style={{display: "flex", flexDirection: "column", gap: 6}}>
								<div style={{display: "flex", alignItems: "baseline", gap: 18}}>
									<CountUp at={6.46} dur={1.2} to={25.47} decimals={2} fontSize={150} />
									<span
										style={{
											fontFamily: FONT_INTER,
											fontWeight: 800,
											fontSize: 48,
											color: TOKENS.text,
										}}
									>
										BILLION
									</span>
								</div>
								<div
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 48,
										color: TOKENS.text,
									}}
								>
									TRANSACTIONS
								</div>
								<div
									style={{
										fontFamily: FONT_MONO,
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 4,
										color: TOKENS.accent,
										marginTop: 10,
									}}
								>
									OCT 2026
								</div>
							</div>
						</Pop>
						<Pop at={8.38} top={640} left={80}>
							<div style={{display: "flex", flexDirection: "column", gap: 6}}>
								<div style={{display: "flex", alignItems: "baseline", gap: 18}}>
									<CountUp
										at={8.38}
										dur={1.0}
										to={31.53}
										decimals={2}
										prefix="₹"
										fontSize={130}
									/>
									<span
										style={{
											fontFamily: FONT_INTER,
											fontWeight: 800,
											fontSize: 48,
											color: TOKENS.text,
										}}
									>
										LAKH CRORE
									</span>
								</div>
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 17.50-19.68 ONE IN THREE. Countable visual: 3 figures,
			    centre one lit yellow. Lit figure pulses on "three"
			    (local 0.52). Enter: whip. */}
			<Sequence {...F(17.5, 19.68)}>
				<ShotEnter enter="whip">
					<Camera frames={65} scaleStops={[[0, 1], [1, 1.03]]}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 620,
								display: "flex",
								justifyContent: "center",
								alignItems: "flex-end",
								gap: 70,
							}}
						>
							<PersonFigure lit={false} size={190} />
							<PulsingFigure />
							<PersonFigure lit={false} size={190} />
						</div>
						<Pop at={0} top={1020}>
							<div
								style={{
									fontFamily: FONT_ANTON,
									fontSize: 110,
									lineHeight: 1,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								1 IN{" "}
								<span style={{color: TOKENS.accent}}>3</span>{" "}
								INDIANS
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 19.68-26.30 THE FEE. White evidence card: 0.4% MDR,
			    above ₹2,000, capped ₹300. Card pops in on "0.4%"
			    (local 1.82). Enter: cut. */}
			<Sequence {...F(19.68, 26.3)}>
				<Camera frames={199} scaleStops={[[0, 1.02], [1, 1]]}>
					<Pop at={1.82} top={560}>
						<EvidenceCard width={880} padding={48}>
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
										fontSize: 150,
										lineHeight: 1,
										color: TOKENS.paperInk,
									}}
								>
									0.4%
								</span>
								<span
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 64,
										color: TOKENS.paperInk,
									}}
								>
									MDR
								</span>
							</div>
							<div
								style={{
									height: 2,
									backgroundColor: "#D8D5CE",
									margin: "34px 0 30px",
								}}
							/>
							<div
								style={{
									fontFamily: FONT_INTER,
									fontWeight: 800,
									fontSize: 52,
									color: TOKENS.paperInk,
									textAlign: "center",
									lineHeight: 1.35,
								}}
							>
								ABOVE ₹2,000
								<br />
								CAPPED ₹300
							</div>
						</EvidenceCard>
					</Pop>
				</Camera>
			</Sequence>

			{/* S05 26.30-32.02 THE STATUS. Four pills stagger in on their
			    words: Announced 0.00, Delayed 1.84, Not live yet 2.92,
			    Consumers pay ₹0 (yellow) 4.52. Enter: fade. */}
			<Sequence {...F(26.3, 32.02)}>
				<ShotEnter enter="fade">
					<Camera frames={172} scaleStops={[[0, 1], [1, 1.04]]}>
						<StatusPill at={0.0} top={560} text="ANNOUNCED SEP 2026" />
						<StatusPill at={1.84} top={688} text="DEFERRED OCT 2026" />
						<StatusPill at={2.92} top={816} text="NOT LIVE YET" />
						<StatusPill at={4.52} top={944} text="CONSUMERS PAY ₹0" filled />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 32.02-37.70 THE TAX PART. White quote card: "NO GST ON
			    UPI" + date line. Card pops in on "no" (local 1.50).
			    Date only, no source name (no-source-text rule).
			    Enter: slide. */}
			<Sequence {...F(32.02, 37.7)}>
				<ShotEnter enter="slide">
					<Camera frames={170} scaleStops={[[0, 1.04], [1, 1]]}>
						<Pop at={1.5} top={600}>
							<EvidenceCard width={880} padding={52}>
								<div
									style={{
										fontFamily: FONT_ANTON,
										fontSize: 104,
										lineHeight: 1.05,
										color: TOKENS.paperInk,
										textAlign: "center",
									}}
								>
									NO GST ON UPI
								</div>
								<div
									style={{
										fontFamily: FONT_MONO,
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 4,
										color: TOKENS.paperMuted,
										textAlign: "center",
										marginTop: 26,
									}}
								>
									18 APR 2025
								</div>
							</EvidenceCard>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 37.70-47.47 KARNATAKA. White card on "Karnataka"
			    (local 2.04). Five ₹ symbols light up one per word of
			    "Free payments made every rupee" (local 7.44-8.62).
			    Enter: whip. */}
			<Sequence {...F(37.7, 47.47)}>
				<ShotEnter enter="whip">
					<Camera
						frames={293}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, -10], [1, 10]]}
					>
						<Pop at={2.04} top={460}>
							<EvidenceCard width={880} padding={48}>
								<div
									style={{
										fontFamily: FONT_ANTON,
										fontSize: 92,
										lineHeight: 1.05,
										color: TOKENS.paperInk,
										textAlign: "center",
									}}
								>
									KARNATAKA
								</div>
								<div
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 52,
										color: TOKENS.paperInk,
										textAlign: "center",
										marginTop: 8,
									}}
								>
									GST NOTICES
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
									JUL 2025
								</div>
								<div
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 40,
										color: TOKENS.paperMuted,
										textAlign: "center",
										marginTop: 18,
									}}
								>
									THOUSANDS OF SMALL TRADERS
								</div>
							</EvidenceCard>
						</Pop>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 1020,
								display: "flex",
								justifyContent: "center",
								alignItems: "center",
							}}
						>
							<RupeeLight at={7.44} />
							<RupeeLight at={7.62} />
							<RupeeLight at={7.96} />
							<RupeeLight at={8.28} />
							<RupeeLight at={8.62} />
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 47.47-55.12 JIO. Jio blue stage. Circular wipe in
			    (0.45s, the only wipe). White card: Jio logo, FREE DATA
			    SEP 2016, count-up 100M on "100" (local 4.47).
			    Enter: wipe. */}
			<Sequence {...F(47.47, 55.12)}>
				<ShotEnter enter="wipe">
					<AbsoluteFill style={{backgroundColor: TOKENS.jio}}>
						<Camera frames={230} scaleStops={[[0, 1], [1, 1.03]]}>
							<div
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: 430,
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
											src={staticFile("logos/jio-logo.png")}
											style={{width: 180, height: 180, objectFit: "contain"}}
											alt="Jio"
										/>
									</div>
									<div
										style={{
											fontFamily: FONT_ANTON,
											fontSize: 96,
											lineHeight: 1,
											color: TOKENS.paperInk,
											textAlign: "center",
											marginTop: 28,
										}}
									>
										FREE DATA
									</div>
									<div
										style={{
											fontFamily: FONT_MONO,
											fontWeight: 700,
											fontSize: 36,
											letterSpacing: 4,
											color: TOKENS.paperMuted,
											textAlign: "center",
											marginTop: 14,
										}}
									>
										SEP 2016
									</div>
									<TimedShow at={4.47}>
										<div
											style={{
												display: "flex",
												alignItems: "baseline",
												justifyContent: "center",
												gap: 18,
												marginTop: 34,
											}}
										>
											<CountUp
												at={4.47}
												dur={1.2}
												to={100}
												decimals={0}
												fontSize={150}
												color="#0A2885"
											/>
											<span
												style={{
													fontFamily: FONT_INTER,
													fontWeight: 800,
													fontSize: 46,
													color: TOKENS.paperInk,
												}}
											>
												M USERS IN 170 DAYS
											</span>
										</div>
									</TimedShow>
								</EvidenceCard>
							</div>
						</Camera>
					</AbsoluteFill>
				</ShotEnter>
			</Sequence>

			{/* S09 55.12-69.16 JIO NUMBERS. Blue stage. Three rows punch
			    in one per phrase: ₹303 (local 3.84), 511M (local 7.08),
			    Tariffs +12-25% (local 9.94). Enter: cut. */}
			<Sequence {...F(55.12, 69.16)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.jio}}>
					<Camera frames={421} scaleStops={[[0, 1.03], [1, 1]]}>
						<Pop at={3.84} top={520}>
							<NumberRow
								number="₹303"
								label="/ MONTH, APR 2017"
							/>
						</Pop>
						<Pop at={7.08} top={760}>
							<NumberRow number="511M" label="SUBSCRIBERS" />
						</Pop>
						<Pop at={9.94} top={1000}>
							<NumberRow number="TARIFFS +12-25%" label="JUL 2024" numberSize={96} />
						</Pop>
					</Camera>
				</AbsoluteFill>
			</Sequence>

			{/* S10 69.16-74.96 ANDROID. Black. Robot large, slow push-in.
			    "72% WORLDWIDE / 95% INDIA" lands on "Every"
			    (local 4.24). Enter: fade. */}
			<Sequence {...F(69.16, 74.96)}>
				<ShotEnter enter="fade">
					<Camera frames={174} scaleStops={[[0, 1], [1, 1.06]]}>
						<div
							style={{
								position: "absolute",
								left: 0,
								right: 0,
								top: 400,
								display: "flex",
								justifyContent: "center",
							}}
						>
							<img
								src={staticFile("logos/android-robot.png")}
								style={{width: 600, height: 335, objectFit: "contain"}}
								alt="Android"
							/>
						</div>
						<Pop at={4.24} top={880}>
							<div
								style={{
									fontFamily: FONT_ANTON,
									fontSize: 92,
									lineHeight: 1.15,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								<span style={{color: TOKENS.accent}}>72%</span> WORLDWIDE
								<br />
								<span style={{color: TOKENS.accent}}>95%</span> INDIA
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 74.96-83.43 THE FINE. White card: €4.34BN EU fine
			    2018, confirmed €4.125BN Jul 2026. Enters at shot start
			    (local 0.00). Gemini card slides in on "Gemini"
			    (local 5.52). Enter: slide. */}
			<Sequence {...F(74.96, 83.43)}>
				<ShotEnter enter="slide">
					<Camera frames={254} scaleStops={[[0, 1.02], [1, 1]]}>
						<Pop at={0} top={420}>
							<EvidenceCard width={880} padding={48}>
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
											fontSize: 130,
											lineHeight: 1,
											color: TOKENS.paperInk,
										}}
									>
										€4.34BN
									</span>
								</div>
								<div
									style={{
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 48,
										color: TOKENS.paperInk,
										textAlign: "center",
										marginTop: 10,
									}}
								>
									EU FINE, 2018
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
										fontFamily: FONT_INTER,
										fontWeight: 800,
										fontSize: 40,
										color: TOKENS.paperMuted,
										textAlign: "center",
									}}
								>
									CONFIRMED €4.125BN, JUL 2026
								</div>
							</EvidenceCard>
						</Pop>
						<SlideInCard at={5.52} top={940}>
							<img
								src={staticFile("logos/android-robot.png")}
								style={{width: 110, height: 62, objectFit: "contain"}}
								alt="Android"
							/>
							<div
								style={{
									fontFamily: FONT_INTER,
									fontWeight: 800,
									fontSize: 44,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								GEMINI IS THE DEFAULT
								<br />
								ASSISTANT ON YOUR PHONE
							</div>
						</SlideInCard>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 83.43-89.88 THE THESIS. Three lines, each replacing
			    the last: line 1 at 0.00, line 2 at 1.65, payoff at 3.51
			    holds to the end. Enter: whip. */}
			<Sequence {...F(83.43, 89.9)}>
				<ShotEnter enter="whip">
					<Camera frames={194} scaleStops={[[0, 1], [1, 1.05]]}>
						<ThesisLine at={0} until={1.65}>
							<span style={{color: TOKENS.text}}>Free is never the </span>
							<span style={{color: TOKENS.accent}}>product.</span>
						</ThesisLine>
						<ThesisLine at={1.65} until={3.51}>
							<span style={{color: TOKENS.text}}>Free is the </span>
							<span style={{color: TOKENS.accent}}>distribution.</span>
						</ThesisLine>
						<ThesisLine at={3.51} until={null}>
							<span style={{color: TOKENS.text}}>Own the </span>
							<span style={{color: TOKENS.accent}}>distribution.</span>
							<br />
							<span style={{color: TOKENS.text}}>Own the </span>
							<span style={{color: TOKENS.accent}}>price.</span>
						</ThesisLine>
					</Camera>
				</ShotEnter>
			</Sequence>

			<Captions />
			<Watermark />
		</AbsoluteFill>
	);
};

// The lit centre figure in S03, pulsing on "three" (local 0.52).
const PulsingFigure: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [0.27, 0.52, 0.77], [1, 1.18, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{transform: `scale(${scale})`}}>
			<PersonFigure lit size={210} />
		</div>
	);
};

// One S05 status pill. `filled` = yellow fill + dark ink (the payoff).
const StatusPill: React.FC<{
	at: number;
	top: number;
	text: string;
	filled?: boolean;
}> = ({at, top, text, filled = false}) => {
	return (
		<Pop at={at} top={top}>
			<div
				style={{
					borderRadius: 999,
					border: filled ? "none" : `3px solid ${TOKENS.text}`,
					backgroundColor: filled ? TOKENS.accent : "transparent",
					padding: "26px 52px",
					fontFamily: FONT_INTER,
					fontWeight: 800,
					fontSize: 48,
					letterSpacing: 1,
					color: filled ? TOKENS.ink : TOKENS.text,
					whiteSpace: "nowrap",
				}}
			>
				{text}
			</div>
		</Pop>
	);
};

// One S09 number row: big yellow number + white label below.
const NumberRow: React.FC<{
	number: string;
	label: string;
	numberSize?: number;
}> = ({number, label, numberSize = 130}) => {
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: 4,
			}}
		>
			<div
				style={{
					fontFamily: FONT_ANTON,
					fontSize: numberSize,
					lineHeight: 1,
					color: TOKENS.accent,
					textAlign: "center",
				}}
			>
				{number}
			</div>
			<div
				style={{
					fontFamily: FONT_INTER,
					fontWeight: 800,
					fontSize: 44,
					color: TOKENS.text,
					textAlign: "center",
				}}
			>
				{label}
			</div>
		</div>
	);
};

// The S11 Gemini card: dark card with accent border, slides in from the
// right on its spoken word (SHOT-LOCAL `at`).
const SlideInCard: React.FC<{
	at: number;
	top: number;
	children: React.ReactNode;
}> = ({at, top, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const x = interpolate(t, [at, at + 0.3], [1080, 0], {
		easing: Easing.out(Easing.cubic),
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const o = interpolate(t, [at, at + 0.18], [0, 1], {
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
				transform: `translateX(${x}px)`,
				opacity: o,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					width: 880,
					backgroundColor: TOKENS.card,
					border: `3px solid ${TOKENS.accent}`,
					borderRadius: 28,
					padding: "36px 48px",
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 18,
				}}
			>
				{children}
			</div>
		</div>
	);
};
