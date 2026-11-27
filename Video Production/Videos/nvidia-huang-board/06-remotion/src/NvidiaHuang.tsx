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
	EvidenceCard,
	Pop,
	ShotEnter,
	SourcePill,
	TOKENS,
	Watermark,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal - one solid colour per beat. The composition root is solid
// #0B0D10; S08 covers it with opaque white (the pattern interrupt at ~57%).
// All figures are real photos (verified Huang portrait, verified Kress
// portrait, both credited in the manifest) or our own readable rebuilt
// components - never a zoomed screenshot. Sources appear on screen at the
// moment each claim is made (Abhiram's order): outlet + date. No affair
// details anywhere - this video is about the resignation and the leadership
// vacuum only.
// Gate A v2: hook H1, approved by Abhiram 2026-11-12 21:00 IST ("Make the
// video and post it immediately"). v2 supersedes v1 (approved 10:00 IST,
// stale after Nvidia announced the resignation 19:18 IST Nov 12).
// Timings: LOCKED from the Kokoro af_heart VO (Whisper word timings,
// 175 words, VO 64.99s + 1.4s end-card hold = 66.30s). Re-timed by
// lock_timings.py 2026-11-12 21:35 IST after the Kokoro VO landed.
// Kokoro af_heart = the old voice model, per Abhiram 2026-11-12 21:28 IST
// ("go for our old voice model"). Chatterbox was blocked on memory.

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

export const NvidiaHuangComposition = () => {
	return (
		<Composition
			id="NvidiaHuang"
			component={NvidiaHuang}
			durationInFrames={1989} // 66.30s * 30fps (Kokoro VO 64.99s + 1.4s hold)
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

const NvidiaHuang: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S08 covers it with
			    opaque white. Camera drift on every shot is the motion now
			    that the animated shader is gone - scale + translate must
			    stay strictly monotonic so freezedetect never flags a dead
			    zone. Displays land EXACTLY on their draft word times
			    (shot-local), never before. Re-timed after the VO lands. */}

			{/* S01 - HOOK (0.00-3.00). Frame 1 IS the hook: kinetic text on
			    dark. "THE MAN WHO BUILT / THE AI BOOM" pops on "The" (0);
			    "IS GONE" pops on "is" (2.33). No photo, no logo, no name
			    in frame 1 - hold the reveal. */}
			<Sequence {...F(0.0, 2.08)}>
				<ShotEnter enter="none">
					<Camera
						frames={62}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={0} top={470}>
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
								THE MAN WHO BUILT
								<br />
								THE <span style={{color: TOKENS.accent}}>AI BOOM</span>
							</div>
						</Pop>
						<Pop at={1.48} top={900}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1.1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								IS GONE
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 - ANNOUNCEMENT (3.00-8.33). Dark stage. Nvidia evidence
			    card (official announcement, GlobeNewswire 12 Nov 2026).
			    Source pill on "Nvidia" (0); card pops on "announced"
			    (0.33); marker sweep on "resigned" (2.33). */}
			<Sequence {...F(2.08, 9.46)}>
				<ShotEnter enter="punch">
					<Camera
						frames={221}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<SourcePill text="NVIDIA · 12 NOV 2026" at={0.56} top={250} />
						<EvidenceCard
							quote={[
								{text: "Nvidia announced today that Jensen Huang has "},
								{text: "resigned", hl: true},
								{text: " as president, CEO, and board member, effective immediately."},
							]}
							publisher="NVIDIA · 12 NOV 2026"
							top={420}
							width={900}
							hlAt={2.84}
							at={0.78}
							quoteSize={46}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 - MEETING (8.33-11.33). Dark stage. Two big Anton tags.
			    "MET LAST NIGHT" on "met" (0.67); "HUANG WAS OUT" on
			    "Huang" (2.00). */}
			<Sequence {...F(9.46, 12.88)}>
				<ShotEnter enter="slide">
					<Camera
						frames={90}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={0.96} top={480}>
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
								MET LAST NIGHT
							</div>
						</Pop>
						<Pop at={2.46} top={680}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								HUANG WAS OUT
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 - TENURE (11.33-19.33). Dark stage. HERO REVEAL: the
			    Huang photo in a card. Source pill "NVIDIA" on "founded"
			    (0.33); photo pops on "Nvidia" (0.67); "FOUNDED 1993" on
			    "1993" (1.33); "33" count-up on "33" (3.33). */}
			<Sequence {...F(12.88, 22.28)}>
				<ShotEnter enter="whip">
					<Camera
						frames={282}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<SourcePill text="NVIDIA" at={0.66} top={250} />
						<GentlePop at={1.0} top={680} left={370}>
							<img
								src={staticFile("images/jensen-huang-2024.jpg")}
								style={{
									width: 340,
									height: 505,
									objectFit: "cover",
									objectPosition: "center top",
									borderRadius: 16,
									border: `3px solid ${TOKENS.line}`,
								}}
								alt="Jensen Huang"
							/>
						</GentlePop>
						<Pop at={2.14} top={600}>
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
								FOUNDED 1993
							</div>
						</Pop>
						{/* 33 count-up: built inline (BigNumber is full-width
						    centered, which is what this layout wants). */}
						<CountUp33 at={4.42} top={330} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 - KRESS (19.33-25.67). Dark stage. INTERIM CEO REVEAL:
			    the Kress photo in a card (verified Commons portrait,
			    credited in the manifest). Source pill "NVIDIA · 12 NOV
			    2026" on "Kress" (0.33); name pops on "Colette" (0); photo
			    pops on "Nvidia's" (0.67); "CFO SINCE 2013" on "2013"
			    (2.33); "INTERIM CEO" on "interim" (3.00). */}
			<Sequence {...F(22.28, 31.24)}>
				<ShotEnter enter="fade">
					<Camera
						frames={269}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="NVIDIA · 12 NOV 2026" at={0.7} top={250} />
						<Pop at={0.42} top={320}>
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
								COLETTE KRESS
							</div>
						</Pop>
						<Pop at={3.72} top={440}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 36,
									letterSpacing: 4,
									color: TOKENS.muted,
									textAlign: "center",
								}}
							>
								CFO SINCE 2013
							</div>
						</Pop>
						<Pop at={5.56} top={500}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 140,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								INTERIM CEO
							</div>
						</Pop>
						<GentlePop at={1.54} top={690} left={370}>
							<img
								src={staticFile("images/colette-kress.jpg")}
								style={{
									width: 340,
									height: 480,
									objectFit: "cover",
									objectPosition: "center top",
									borderRadius: 16,
									border: `3px solid ${TOKENS.line}`,
								}}
								alt="Colette Kress"
							/>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 - SUCCESSION (25.67-29.00). Dark stage. "DOES NOT
			    BELIEVE IN / SUCCESSION PLANNING" on "does" (1.33). */}
			<Sequence {...F(31.24, 34.42)}>
				<ShotEnter enter="slide">
					<Camera
						frames={95}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={1.26} top={660}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									lineHeight: 1.4,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								DOES NOT BELIEVE IN
								<br />
								SUCCESSION PLANNING
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 - PROXY (29.00-34.00). Dark stage. Evidence card with
			    the proxy quote; marker sweep on "highly dependent" (2.67).
			    Card pops on "Nvidia's" (0). */}
			<Sequence {...F(34.42, 41.4)}>
				<ShotEnter enter="punch">
					<Camera
						frames={209}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<EvidenceCard
							quote={[
								{text: "Nvidia's proxy statement warns the company is "},
								{text: "highly dependent", hl: true},
								{text: " on the services of our longstanding executive team."},
							]}
							publisher="NVIDIA PROXY STATEMENT"
							top={420}
							width={900}
							hlAt={3.84}
							at={0.54}
							quoteSize={44}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 - MARKET (34.00-40.67). WHITE stage (the flip, ~57%).
			    Stock chart B-roll large at 0; "-8.6%" counts down on "8"
			    (3.33); "FELL FURTHER / AFTER THE ANNOUNCEMENT" on "fell"
			    (5.00) with NO new number. Source pill on "Shares" (2.33).
			    The v1 prediction-market beat is gone (moot now). */}
			<Sequence {...F(41.4, 48.14)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="whip">
					<Camera
						frames={202}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="NASDAQ / FINNHUB · 11 NOV 2026" at={2.62} top={230} />
						<GentlePop at={0.3} top={300} left={60}>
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
						<CountDown86 at={3.4} top={860} />
						<Pop at={5.28} top={1050}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 72,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								FELL FURTHER
							</div>
						</Pop>
						<Pop at={5.28} top={1150}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 36,
									letterSpacing: 4,
									color: TOKENS.paperMuted,
									textAlign: "center",
								}}
							>
								AFTER THE ANNOUNCEMENT
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 - FACE (40.67-50.33). Dark stage. Huang photo
			    full-bleed with scrim. "NOT A NORMAL CEO EXIT" on "This"
			    (0); "THE FACE OF" on "face" (5.33); "THE AI BOOM" on "AI"
			    (6.33); "THE MAN WHO SAW IT / BEFORE ANYONE ELSE" on "saw"
			    (8.00). */}
			<Sequence {...F(48.14, 57.14)}>
				<ShotEnter enter="slide">
					<Camera
						frames={270}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<Photo src="images/jensen-huang-2024.jpg" scrim={0.5} />
						<Pop at={0.6} top={340}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 3,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								NOT A NORMAL CEO EXIT
							</div>
						</Pop>
						<Pop at={5.62} top={480}>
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
								THE FACE OF
							</div>
						</Pop>
						<Pop at={6.28} top={640}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1.05,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								THE AI BOOM
							</div>
						</Pop>
						<Pop at={7.86} top={820}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 38,
									lineHeight: 1.4,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								THE MAN WHO SAW IT
								<br />
								BEFORE ANYONE ELSE
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 - CLOSE (50.33-59.73). Dark stage. "MOST VALUABLE
			    COMPANY" on "most" (1.00); "BUILD A PLAN / FOR A WORLD" on
			    "build" (5.00); "WITHOUT JENSEN HUANG" + logo on "without"
			    (7.00). End-card holds 1.4s after the VO. */}
			<Sequence {...F(57.14, 66.3)}>
				<ShotEnter enter="punch">
					<Camera
						frames={275}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -8]]}
						yStops={[[0, 0], [1, 6]]}
					>
						<Pop at={1.4} top={300}>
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
								MOST VALUABLE COMPANY
							</div>
						</Pop>
						<Pop at={5.08} top={470}>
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
								BUILD A PLAN
								<br />
								FOR A WORLD
							</div>
						</Pop>
						<Pop at={6.46} top={740}>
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
								WITHOUT JENSEN HUANG
							</div>
						</Pop>
						<GentlePop at={6.46} top={900} left={450}>
							<img
								src={staticFile("logos/nvidia-eye-green.png")}
								style={{width: 180, height: 180, objectFit: "contain"}}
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

// CountUp33: "33" counts 0 -> 33 over 0.9s from `at`, label "YEARS".
const CountUp33: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const raw = interpolate(t, [at, at + 0.9], [0, 33], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const n = Math.round(raw);
	const scale = interpolate(t, [at + 0.9, at + 1.02, at + 1.2], [1, 1.06, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.15], [0, 1], {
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
				textAlign: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 190,
					lineHeight: 1,
					color: TOKENS.accent,
				}}
			>
				{n}
			</div>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 40,
					letterSpacing: 5,
					color: TOKENS.text,
					marginTop: 14,
				}}
			>
				YEARS
			</div>
		</div>
	);
};

// CountDown86: "-8.6%" counts 0 -> -8.6 over 0.9s from `at`, label
// "AFTER HOURS". Dark ink on the white stage.
const CountDown86: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const raw = interpolate(t, [at, at + 0.9], [0, -8.6], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const n = raw.toFixed(1);
	const scale = interpolate(t, [at + 0.9, at + 1.02, at + 1.2], [1, 1.06, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const opacity = interpolate(t, [at, at + 0.15], [0, 1], {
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
				textAlign: "center",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			<div
				style={{
					fontFamily: "Anton, sans-serif",
					fontSize: 120,
					lineHeight: 1,
					color: TOKENS.bad,
				}}
			>
				{n}%
			</div>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 34,
					letterSpacing: 5,
					color: TOKENS.ink,
					marginTop: 10,
				}}
			>
				AFTER HOURS
			</div>
		</div>
	);
};
