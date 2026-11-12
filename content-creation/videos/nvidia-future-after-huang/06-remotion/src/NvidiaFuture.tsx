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
	Camera,
	Captions,
	Pop,
	ShotEnter,
	SourcePill,
	TOKENS,
	Watermark,
} from "./components";
// nvidia-future-after-huang. Gate A APPROVED 2026-11-13 00:06 IST ("Go for it").
// 140 words, 25 sentences. 8 shots, 1080x1920, 30fps, 1442 frames draft
// (VO 46.67s at 3.0 wps + 1.4s end hold = 48.07s). Timings re-locked by
// lock_timings.py after the Kokoro af_heart VO lands (Chatterbox blocked
// on memory, ~550 MB free, needs ~4.5 GB).
// Rules: no em dashes, no affair details, no reason for the resignation,
// never the brand name in the video, hold the reveal (no photo/logo/name
// in frame 1), static minimal stages (dark #0B0D10, S03 white interrupt),
// every display lands exactly on its VO word, real photos only,
// claim to proof on screen at the spoken moment. TeraFab is PROPOSED.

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

export const NvidiaFutureComposition = () => {
	return (
		<Composition
			id="NvidiaFuture"
			component={NvidiaFuture}
			durationInFrames={1613} // 53.78s * 30fps (Kokoro VO 52.38s + 1.4s hold)
			fps={30}
			width={1080}
			height={1920}
			defaultProps={{}}
		/>
	);
};

// Frame range for a shot: {from, durationInFrames} from storyboard seconds.
// Sequences are CONTIGUOUS so the visual holds through VO pauses - no empty gaps.
const F = (start: number, end: number) => ({
	from: Math.round(start * 30),
	durationInFrames: Math.round(end * 30) - Math.round(start * 30),
});

// Full-bleed photo + flat dark scrim (static legibility scrim, not a
// background effect). `scrim` is the overlay opacity.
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
				objectPosition: "center",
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
		{/* Caption scrim: white captions need a dark band behind them on
		    photo shots (QA rule - no text over busy footage without one). */}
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

// GentlePop: like Pop but a 1.12 overshoot instead of 1.35 - wide cards
// clip the frame edge at 1.35.
const GentlePop: React.FC<{
	at: number;
	top: number;
	left?: number;
	children: React.ReactNode;
}> = ({at, top, left, children}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const scale = interpolate(t, [at, at + 0.22], [1.12, 1], {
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
				left: left !== undefined ? left : 0,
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

// ChipCard: one S04 typography card (Amazon / OpenAI / Microsoft have no
// simple-icons entry, so all four chips are typography cards, consistent).
// Google gets its logo only as a small mark on the TPU card.
const ChipCard: React.FC<{
	at: number;
	left: number;
	top: number;
	company: string;
	chip: string;
	googleMark?: boolean;
}> = ({at, left, top, company, chip, googleMark = false}) => {
	return (
		<Pop at={at} top={top} left={left}>
			<div
				style={{
					width: 480,
					height: 300,
					backgroundColor: TOKENS.card,
					border: `3px solid ${TOKENS.line}`,
					borderRadius: 18,
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					justifyContent: "center",
					gap: 18,
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 16,
						fontFamily: "Anton, sans-serif",
						fontSize: 62,
						lineHeight: 1,
						letterSpacing: 2,
						color: TOKENS.text,
					}}
				>
					{googleMark && (
						<img
							src={staticFile("logos/google.svg")}
							style={{width: 52, height: 52, filter: "invert(1)"}}
							alt="Google"
						/>
					)}
					{company}
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 4,
						color: TOKENS.accentLight,
					}}
				>
					{chip}
				</div>
			</div>
		</Pop>
	);
};

// LogoCard: one S05 white card holding a monochrome logo (AMD / Intel /
// TeraFab SVGs are black-on-transparent, so they sit on a white card).
const LogoCard: React.FC<{
	at: number;
	left: number;
	top: number;
	logo: string;
	label: string;
}> = ({at, left, top, logo, label}) => (
	<Pop at={at} top={top} left={left}>
		<div
			style={{
				width: 300,
				height: 260,
				backgroundColor: TOKENS.white,
				borderRadius: 18,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: 14,
				boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
			}}
		>
			<img
				src={staticFile(logo)}
				style={{width: 230, height: 110, objectFit: "contain"}}
				alt={label}
			/>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 3,
					color: TOKENS.ink,
				}}
			>
				{label}
			</div>
		</div>
	</Pop>
);

const NvidiaFuture: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* S01 - HOOK (0.00-5.67). Frame 1 is kinetic text on dark only:
			    no photo, no logo, no name - hold the reveal. "QUIT AS CEO"
			    on "quit" (1.33); "QUIT THE BOARD TOO" on "quit" (2.67);
			    "HE DID NOT HAVE TO" on "He" (4.00). Source pill on "Jensen" (0). */}
			<Sequence {...F(0.0, 5.12)}>
				<ShotEnter enter="none">
					<Camera
						frames={154}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="NVIDIA · 12 NOV 2026" at={0} top={250} />
						<Pop at={1.12} top={520}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								QUIT AS CEO
							</div>
						</Pop>
						<Pop at={2.64} top={760}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								QUIT THE BOARD TOO
							</div>
						</Pop>
						<Pop at={4.0} top={1000}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 4,
									color: TOKENS.muted,
									textAlign: "center",
								}}
							>
								HE DID NOT HAVE TO
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 - QUESTION (5.67-10.67). Dark stage. Nvidia logo reveal.
			    "THE FUTURE / OF NVIDIA" on "future" (2.67); logo pops on
			    "Nvidia" (3.33). Source pill on "His" (0). */}
			<Sequence {...F(5.12, 10.20)}>
				<ShotEnter enter="punch">
					<Camera
						frames={152}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<SourcePill text="NVIDIA · 12 NOV 2026" at={0.4} top={250} />
						<Pop at={0.4} top={700}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 3,
									color: TOKENS.muted,
									textAlign: "center",
								}}
							>
								HIS PERSONAL LIFE IS HIS OWN
							</div>
						</Pop>
						<Pop at={2.68} top={380}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								THE FUTURE
								<br />
								OF NVIDIA
							</div>
						</Pop>
						<GentlePop at={3.2} top={820} left={450}>
							<img
								src={staticFile("logos/nvidia-eye-green.png")}
								style={{width: 180, height: 180, objectFit: "contain"}}
								alt="Nvidia"
							/>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 - VERDICT (10.67-14.33). WHITE stage (pattern interrupt).
			    Stock chart B-roll large at 0; "NOT FOR LONG" on "Not"
			    (2.67) with the -8.6% after-hours number under it. Source
			    pill NASDAQ / FINNHUB on "I" (0). */}
			<Sequence {...F(10.20, 14.06)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="whip">
					<Camera
						frames={116}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="NASDAQ / FINNHUB" at={0.42} top={230} />
						<GentlePop at={0.42} top={300} left={60}>
							<img
								src={staticFile("evidence/nvda-chart.png")}
								style={{
									width: 960,
									height: 540,
									objectFit: "contain",
								}}
								alt="NVDA stock chart"
							/>
						</GentlePop>
						<Pop at={3.2} top={880}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								NOT FOR LONG
							</div>
						</Pop>
						<Pop at={3.2} top={1060}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 4,
									color: TOKENS.bad,
									textAlign: "center",
								}}
							>
								-8.6% AFTER HOURS
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 - CHIPS (14.33-20.33). Dark stage. Four typography cards
			    in a 2x2 grid, one per name: Amazon (2.33), OpenAI (2.67),
			    Google TPU (3.00, small Google mark), Microsoft Maia (4.67).
			    Header on "Everyone" (0). */}
			<Sequence {...F(14.06, 23.24)}>
				<ShotEnter enter="slide">
					<Camera
						frames={275}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={0.46} top={300}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 84,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								EVERYONE BUILDS
								<br />
								THEIR OWN CHIP
							</div>
						</Pop>
						<ChipCard at={3.06} left={60} top={620} company="AMAZON" chip="TRAINIUM" />
						<ChipCard at={4.12} left={540} top={620} company="OPENAI" chip="JALAPENO" />
						<ChipCard at={5.34} left={60} top={950} company="GOOGLE" chip="TPU" googleMark />
						<ChipCard at={7.58} left={540} top={950} company="MICROSOFT" chip="MAIA" />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 - WINDOW (20.33-27.67). Dark stage. AMD, Intel, TeraFab
			    logos on white cards in a row, one per name (2.33 / 2.67 /
			    3.33). "THEIR WINDOW" on "This" (0.33); "SELLING IN PANIC"
			    in red on "Shareholders" (3.67); red down arrow on "selling" (4.33). */}
			<Sequence {...F(23.24, 31.54)}>
				<ShotEnter enter="fade">
					<Camera
						frames={249}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={0.26} top={320}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								THEIR WINDOW
							</div>
						</Pop>
						<LogoCard at={1.5} left={60} top={560} logo="logos/amd.svg" label="AMD" />
						<LogoCard at={2.56} left={390} top={560} logo="logos/intel.svg" label="INTEL" />
						<LogoCard at={3.14} left={720} top={560} logo="logos/logo-terafab.svg" label="TERAFAB" />
						<Pop at={4.2} top={900}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 100,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.bad,
									textAlign: "center",
								}}
							>
								SELLING IN PANIC
							</div>
						</Pop>
						<Pop at={4.94} top={1060}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1,
									color: TOKENS.bad,
									textAlign: "center",
								}}
							>
								▼
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 - TEAMUP (27.67-33.33). Dark stage. "TERAFAB + JENSEN?"
			    on "Jensen" (1.00); "AN OLD FRIEND BUILDING CHIPS" on "old"
			    (0.67); TeraFab site image left + Huang photo right, side by
			    side, on "friend" (1.33) and "Jensen" (5.33). PROPOSED tag
			    rides on the TeraFab image. The team-up is a question, not a fact. */}
			<Sequence {...F(31.54, 37.96)}>
				<ShotEnter enter="slide">
					<Camera
						frames={193}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={0.5} top={300}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 100,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								TERAFAB + JENSEN?
							</div>
						</Pop>
						<Pop at={0.5} top={470}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 36,
									letterSpacing: 3,
									color: TOKENS.muted,
									textAlign: "center",
								}}
							>
								AN OLD FRIEND BUILDING CHIPS
							</div>
						</Pop>
						<GentlePop at={2.28} top={560} left={60}>
							<div style={{position: "relative", width: 480, height: 270}}>
								<img
									src={staticFile("images/terafab-site.jpg")}
									style={{
										width: 480,
										height: 270,
										objectFit: "cover",
										borderRadius: 16,
										border: `3px solid ${TOKENS.line}`,
									}}
									alt="TeraFab site"
								/>
								<div
									style={{
										position: "absolute",
										top: 14,
										left: 14,
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 3,
										color: TOKENS.accentLight,
										border: `3px solid ${TOKENS.accent}`,
										borderRadius: 999,
										padding: "8px 18px",
										backgroundColor: "rgba(11, 13, 16, 0.85)",
									}}
								>
									PROPOSED
								</div>
								<div
									style={{
										position: "absolute",
										bottom: 14,
										left: 0,
										right: 0,
										textAlign: "center",
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 32,
										letterSpacing: 3,
										color: TOKENS.text,
										textShadow: "0 2px 12px rgba(0,0,0,0.9)",
									}}
								>
									TERAFAB
								</div>
							</div>
						</GentlePop>
						<GentlePop at={5.96} top={560} left={540}>
							<img
								src={staticFile("images/jensen-huang-2024.jpg")}
								style={{
									width: 480,
									height: 640,
									objectFit: "cover",
									objectPosition: "center top",
									borderRadius: 16,
									border: `3px solid ${TOKENS.line}`,
								}}
								alt="Jensen Huang"
							/>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 - JOBS (33.33-42.33). Dark stage. Jobs photo in a card
			    with a slow push-in (visible from the shot start, it is the
			    shot's B-roll). "1985 KICKED OUT" on "kicked" (2.33);
			    "1997 BEGGED BACK" in green on "begs" (4.33); Apple logo
			    small on "Apple" (8.67). History, not a prediction. */}
			<Sequence {...F(37.96, 47.08)}>
				<ShotEnter enter="whip">
					<Camera
						frames={274}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<Pop at={2.82} top={260}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								1985 · KICKED OUT
							</div>
						</Pop>
						<Pop at={5.16} top={400}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								1997 · BEGGED BACK
							</div>
						</Pop>
						<GentlePop at={0.33} top={580} left={190}>
							<img
								src={staticFile("images/steve-jobs-iphone.jpg")}
								style={{
									width: 700,
									height: 470,
									objectFit: "cover",
									borderRadius: 16,
									border: `3px solid ${TOKENS.line}`,
								}}
								alt="Steve Jobs presenting the iPhone, 2007"
							/>
						</GentlePop>
						<GentlePop at={8.82} top={1100} left={495}>
							<img
								src={staticFile("logos/apple.svg")}
								style={{width: 90, height: 90, filter: "invert(1)"}}
								alt="Apple"
							/>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 - CLOSE (42.33-48.07). Dark stage. Huang photo full-bleed
			    with scrim, slow push-in. "NO JENSEN, / NO GROWTH" on "No"
			    (2.33); Nvidia logo small on "No" (2.33). End hold 1.4s after the VO. */}
			<Sequence {...F(47.08, 53.78)}>
				<ShotEnter enter="punch">
					<Camera
						frames={201}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<Photo src="images/jensen-huang-2024.jpg" scrim={0.5} />
						<Pop at={3.1} top={420}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								NO JENSEN,
								<br />
								<span style={{color: TOKENS.accent}}>NO GROWTH</span>
							</div>
						</Pop>
						<GentlePop at={3.1} top={1560} left={60}>
							<img
								src={staticFile("logos/nvidia-eye-green.png")}
								style={{width: 120, height: 120, objectFit: "contain"}}
								alt="Nvidia"
							/>
						</GentlePop>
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
