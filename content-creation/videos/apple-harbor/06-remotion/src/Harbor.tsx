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
	usePop,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S06 covers it with opaque white (the pattern interrupt at ~46%).
// All figures are real photos (Apple Newsroom press, credited in the
// manifest) or our own readable rebuilt components — never a zoomed
// screenshot. Leak sources appear on screen at the moment each claim is
// made (Abhiram's order 2026-11-11 15:36 IST): outlet + date, leaker
// handle @aaronp613.
// Gate A: hook H1, approved by Abhiram 2026-11-11 21:25 IST ("Go for it").
// Timings: DRAFT at 3.0 wps (207 words, VO ends 69.0s + 1.4s end-card
// hold = 71.7s). Re-timed by lock_timings.py after the Chatterbox VO lands.
// Chatterbox TTS default voice (locked 2026-11-11).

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

export const HarborComposition = () => {
	return (
		<Composition
			id="Harbor"
			component={Harbor}
			durationInFrames={2151} // 71.7s * 30fps (VO 69.0s + 1.4s hold + draft slack)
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
		    photo shots (QA rule — no text over busy footage without one). */}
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

// GentlePop: like Pop but a 1.12 overshoot instead of 1.35 — wide cards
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

// LogoCard: an evidence card holding one real logo. `light` = white card
// (for black line-art logos like Ollama); otherwise dark card.
const LogoCard: React.FC<{
	src: string;
	label: string;
	top: number;
	left: number;
	width: number;
	height: number;
	at: number;
	light?: boolean;
	imgWidth?: number;
	imgHeight?: number;
}> = ({src, label, top, left, width, height, at, light, imgWidth, imgHeight}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left,
				width,
				height,
				backgroundColor: light ? TOKENS.white : TOKENS.card,
				border: light ? `4px solid ${TOKENS.paperBorder}` : `3px solid ${TOKENS.line}`,
				borderRadius: 20,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				gap: 24,
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			<img
				src={staticFile(src)}
				style={{
					width: imgWidth,
					height: imgHeight,
					objectFit: "contain",
				}}
				alt={label}
			/>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 32,
					letterSpacing: 3,
					color: light ? TOKENS.ink : TOKENS.text,
				}}
			>
				{label}
			</div>
		</div>
	);
};

const Harbor: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S06 covers it with
			    opaque white. Camera drift on every shot is the motion now
			    that the animated shader is gone — scale + translate must
			    stay strictly monotonic so freezedetect never flags a dead
			    zone. Displays land EXACTLY on their draft word times
			    (shot-local), never before. Re-timed after the VO lands. */}

			{/* S01 — HOOK (0.00–4.70). Frame 1 IS the hook: kinetic text on
			    dark. "YOUR MAC IS / ABOUT TO BECOME / AN AI SERVER" pops
			    on "Your" (0); "AND APPLE HASN'T ANNOUNCED IT" pops on
			    "And" (3.00). Source pill lands on "AI" (2.50). No Mac
			    photo, no HARBOR name in frame 1 — hold the reveal. */}
			<Sequence {...F(0.0, 4.7)}>
				<ShotEnter enter="none">
					<Camera
						frames={141}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="LEAK · @aaronp613 · 10 NOV 2026" at={2.5} top={250} />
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
								YOUR MAC IS
								<br />
								ABOUT TO BECOME
								<br />
								<span style={{color: TOKENS.accent}}>AN AI SERVER</span>
							</div>
						</Pop>
						<Pop at={3.0} top={900}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 64,
									lineHeight: 1.1,
									letterSpacing: 2,
									color: TOKENS.accentLight,
									textAlign: "center",
								}}
							>
								AND APPLE HASN'T ANNOUNCED IT
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — REVEAL (4.70–11.00). MacBook Pro photo, full-bleed.
			    "HARBOR" pops on "Harbor" (0.67 local); "LEAKED THIS WEEK"
			    on "leaked" (1.33). Source pill on "Harbor" (0.67).
			    Punch in. */}
			<Sequence {...F(4.7, 11.0)}>
				<ShotEnter enter="punch">
					<Camera
						frames={189}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<Photo src="images/macbook-pro.jpg" scrim={0.45} />
						<SourcePill text="9TO5MAC · 10 NOV 2026" at={0.67} top={250} />
						<Pop at={0.67} top={480}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 200,
									lineHeight: 1,
									letterSpacing: 6,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								HARBOR
							</div>
						</Pop>
						<Pop at={1.33} top={720}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 44,
									letterSpacing: 4,
									color: TOKENS.accentLight,
									textAlign: "center",
								}}
							>
								LEAKED THIS WEEK
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — PRIVACY (11.00–14.30). Dark stage. Code diagram: a Mac
			    box with a lock and data dots inside, a cloud with a red X
			    outside. "YOUR DATA NEVER LEAVES / YOUR HARDWARE" pops on
			    "Your" (0) / "your" (1.33); "NOTHING REACHES THE CLOUD"
			    on "Nothing" (2.00). Source pill on "never" (0.67).
			    Slide in. */}
			<Sequence {...F(11.0, 14.3)}>
				<ShotEnter enter="slide">
					<Camera
						frames={99}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="LEAKED COPY · 9TO5MAC" at={0.67} top={250} />
						<Pop at={0} top={360}>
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
								YOUR DATA NEVER LEAVES
							</div>
						</Pop>
						<Pop at={1.33} top={480}>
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
								YOUR HARDWARE
							</div>
						</Pop>
						{/* Mac box with lock + data dots; cloud with red X. */}
						<GentlePop at={0.67} top={640} left={140}>
							<div
								style={{
									position: "relative",
									width: 380,
									height: 280,
									backgroundColor: TOKENS.card,
									border: `4px solid ${TOKENS.line}`,
									borderRadius: 24,
								}}
							>
								{/* lock: shackle + body */}
								<div
									style={{
										position: "absolute",
										top: 60,
										left: 160,
										width: 60,
										height: 50,
										border: `10px solid ${TOKENS.accent}`,
										borderBottom: "none",
										borderRadius: "34px 34px 0 0",
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 110,
										left: 140,
										width: 100,
										height: 80,
										backgroundColor: TOKENS.accent,
										borderRadius: 16,
									}}
								/>
								{/* data dots inside the box */}
								{[0, 1, 2, 3, 4, 5].map((i) => (
									<div
										key={i}
										style={{
											position: "absolute",
											top: 210 + (i % 2) * 26,
											left: 60 + i * 52,
											width: 18,
											height: 18,
											borderRadius: "50%",
											backgroundColor: TOKENS.accentLight,
										}}
									/>
								))}
							</div>
						</GentlePop>
						<GentlePop at={2.0} top={640} left={600}>
							<div
								style={{
									position: "relative",
									width: 340,
									height: 280,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								{/* cloud: three overlapping circles + base */}
								<div
									style={{
										position: "absolute",
										top: 60,
										left: 70,
										width: 200,
										height: 120,
										backgroundColor: TOKENS.muted,
										borderRadius: 60,
										opacity: 0.55,
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 20,
										left: 120,
										width: 140,
										height: 110,
										backgroundColor: TOKENS.muted,
										borderRadius: "50%",
										opacity: 0.55,
									}}
								/>
								{/* red X over the cloud */}
								<div
									style={{
										position: "absolute",
										top: 30,
										left: 120,
										width: 100,
										height: 14,
										backgroundColor: TOKENS.bad,
										transform: "rotate(45deg)",
										borderRadius: 7,
									}}
								/>
								<div
									style={{
										position: "absolute",
										top: 30,
										left: 120,
										width: 100,
										height: 14,
										backgroundColor: TOKENS.bad,
										transform: "rotate(-45deg)",
										borderRadius: 7,
									}}
								/>
							</div>
						</GentlePop>
						<Pop at={2.0} top={980}>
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
								NOTHING REACHES THE CLOUD
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — CLUSTERING (14.30–21.30). Dark stage. Two Mac boxes
			    joined by a Thunderbolt cable; their memory bars merge into
			    one pooled bar. Mac A pops on "Mac" (1.00); Mac B on
			    "another" (3.00); cable + "80 Gbps" on "5," (4.00);
			    pooled bar + "POOL THEIR MEMORY INTO ONE MACHINE" on
			    "pool" (5.00). Source pill on "Thunderbolt" (3.67).
			    Whip in. */}
			<Sequence {...F(14.3, 21.3)}>
				<ShotEnter enter="whip">
					<Camera
						frames={210}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<SourcePill text="LEAKED COPY · INTEL TB5 BRIEF" at={3.67} top={250} />
						{/* Mac A box */}
						<GentlePop at={1.0} top={380} left={80}>
							<div
								style={{
									width: 380,
									height: 220,
									backgroundColor: TOKENS.card,
									border: `4px solid ${TOKENS.line}`,
									borderRadius: 24,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									fontFamily: "Anton, sans-serif",
									fontSize: 72,
									letterSpacing: 2,
									color: TOKENS.text,
								}}
							>
								MAC
							</div>
						</GentlePop>
						{/* Mac B box */}
						<GentlePop at={3.0} top={380} left={620}>
							<div
								style={{
									width: 380,
									height: 220,
									backgroundColor: TOKENS.card,
									border: `4px solid ${TOKENS.line}`,
									borderRadius: 24,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									fontFamily: "Anton, sans-serif",
									fontSize: 72,
									letterSpacing: 2,
									color: TOKENS.text,
								}}
							>
								MAC
							</div>
						</GentlePop>
						{/* Thunderbolt cable between the Macs */}
						<GentlePop at={3.67} top={470} left={460}>
							<div
								style={{
									width: 160,
									height: 12,
									backgroundColor: TOKENS.accent,
									borderRadius: 6,
								}}
							/>
						</GentlePop>
						{/* 80 Gbps big number */}
						<Pop at={4.0} top={640}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								80 Gbps
							</div>
						</Pop>
						{/* Memory bars: two small bars, then one pooled bar. */}
						<GentlePop at={1.0} top={860} left={80}>
							<div
								style={{
									width: 380,
									height: 36,
									backgroundColor: TOKENS.accentLight,
									borderRadius: 18,
								}}
							/>
						</GentlePop>
						<GentlePop at={3.0} top={860} left={620}>
							<div
								style={{
									width: 380,
									height: 36,
									backgroundColor: TOKENS.accentLight,
									borderRadius: 18,
								}}
							/>
						</GentlePop>
						<GentlePop at={5.0} top={860} left={80}>
							<div
								style={{
									width: 920,
									height: 36,
									backgroundColor: TOKENS.accent,
									borderRadius: 18,
								}}
							/>
						</GentlePop>
						<Pop at={5.0} top={960}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 36,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								POOL THEIR MEMORY INTO ONE MACHINE
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — UNIFIED MEMORY (21.30–30.60). Dark stage. Two-column
			    comparison drawn to scale: PC = small VRAM slice + separate
			    RAM; Mac = one shared pool. Title at 0; PC card pops on
			    "A normal PC" (3.67); Mac card on "A Mac" (7.67).
			    Slide in. */}
			<Sequence {...F(21.3, 30.6)}>
				<ShotEnter enter="slide">
					<Camera
						frames={279}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={0} top={280}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								SMALL SLICE <span style={{color: TOKENS.accent}}>vs</span> ONE POOL
							</div>
						</Pop>
						{/* PC card */}
						<GentlePop at={3.67} top={460} left={60}>
							<div
								style={{
									width: 430,
									height: 520,
									backgroundColor: TOKENS.card,
									border: `3px solid ${TOKENS.line}`,
									borderRadius: 20,
									padding: "36px 28px",
								}}
							>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 64,
										lineHeight: 1,
										color: TOKENS.text,
										textAlign: "center",
									}}
								>
									PC
								</div>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 2,
										color: TOKENS.muted,
										marginTop: 28,
									}}
								>
									GPU VRAM · 16 GB
								</div>
								<div
									style={{
										width: 60,
										height: 34,
										backgroundColor: TOKENS.bad,
										borderRadius: 17,
										marginTop: 12,
									}}
								/>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 2,
										color: TOKENS.muted,
										marginTop: 36,
									}}
								>
									SYSTEM RAM · 64 GB
								</div>
								<div
									style={{
										width: 240,
										height: 34,
										backgroundColor: TOKENS.muted,
										borderRadius: 17,
										marginTop: 12,
									}}
								/>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 2,
										color: TOKENS.bad,
										marginTop: 36,
									}}
								>
									SPLIT · SMALL SLICE
								</div>
							</div>
						</GentlePop>
						{/* Mac card */}
						<GentlePop at={7.67} top={460} left={590}>
							<div
								style={{
									width: 430,
									height: 520,
									backgroundColor: TOKENS.card,
									border: `3px solid ${TOKENS.accent}`,
									borderRadius: 20,
									padding: "36px 28px",
								}}
							>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 64,
										lineHeight: 1,
										color: TOKENS.accentLight,
										textAlign: "center",
									}}
								>
									MAC
								</div>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 2,
										color: TOKENS.muted,
										marginTop: 28,
									}}
								>
									UNIFIED MEMORY · 192 GB
								</div>
								<div
									style={{
										width: 360,
										height: 34,
										backgroundColor: TOKENS.accent,
										borderRadius: 17,
										marginTop: 12,
									}}
								/>
								<div
									style={{
										fontFamily: "Inter, sans-serif",
										fontWeight: 800,
										fontSize: 40,
										lineHeight: 1.3,
										color: TOKENS.text,
										marginTop: 36,
									}}
								>
									One pool. The GPU and the CPU drink from the same glass.
								</div>
							</div>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — BANDWIDTH (30.60–43.30). WHITE stage (the flip, ~46%).
			    Mac Studio photo card on top (white-bg hero fits the white
			    stage). "512 GB" pops on "512" (1.33); "1.2 TB/s" on
			    "memory bandwidth" (8.00); "EVERY TOKEN READS THE WHOLE
			    MODEL" on "Every" (8.67). Token-read diagram at the
			    bottom. Punch in. */}
			<Sequence {...F(30.6, 43.3)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="punch">
					<Camera
						frames={381}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<GentlePop at={0} top={300} left={340}>
							<img
								src={staticFile("images/mac-studio.jpg")}
								style={{
									width: 400,
									height: 225,
									objectFit: "cover",
									borderRadius: 16,
									border: `3px solid ${TOKENS.paperBorder}`,
								}}
								alt="Mac Studio"
							/>
						</GentlePop>
						<Pop at={1.33} top={560}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 170,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								512 GB
							</div>
						</Pop>
						<Pop at={8.0} top={760}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 170,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								1.2 TB/s
							</div>
						</Pop>
						<Pop at={8.67} top={980}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 44,
									lineHeight: 1.25,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								EVERY TOKEN READS THE WHOLE MODEL
							</div>
						</Pop>
						{/* Token-read diagram: one token reads the whole bar. */}
						<GentlePop at={8.67} top={1080} left={140}>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 24,
								}}
							>
								<div
									style={{
										width: 72,
										height: 72,
										backgroundColor: TOKENS.accent,
										borderRadius: 12,
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 24,
										color: TOKENS.white,
									}}
								>
									1
								</div>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 64,
										color: TOKENS.ink,
									}}
								>
									→
								</div>
								<div
									style={{
										width: 560,
										height: 72,
										backgroundColor: TOKENS.paper,
										border: `3px solid ${TOKENS.ink}`,
										borderRadius: 12,
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 28,
										letterSpacing: 2,
										color: TOKENS.ink,
									}}
								>
									WHOLE MODEL · 512 GB
								</div>
							</div>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — ALREADY EXISTS (43.30–55.60). Dark stage. Three logo
			    evidence cards: Exo (dark) on "Exo" (5.00); Ollama (WHITE
			    card — black line art) on "Ollama" (6.33); LM Studio
			    (dark) on "models." (7.67). Title "BUT HERE'S THE PART"
			    pops on "But" (0) — the shot must not sit empty for 3.7s
			    before FREE; "FREE" tag on "Free." (3.67);
			    "NO COMMAND LINE, NO CONFIG" on "no command line"
			    (10.67). Whip in. */}
			<Sequence {...F(43.3, 55.6)}>
				<ShotEnter enter="whip">
					<Camera
						frames={369}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={0} top={260}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 64,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								BUT HERE'S THE PART
							</div>
						</Pop>
						<Pop at={3.67} top={350}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 100,
									lineHeight: 1,
									letterSpacing: 4,
									color: TOKENS.good,
									textAlign: "center",
								}}
							>
								FREE
							</div>
						</Pop>
						<LogoCard
							src="logos/exo.png"
							label="EXO"
							top={480}
							left={60}
							width={300}
							height={420}
							at={5.0}
							imgWidth={200}
						/>
						<LogoCard
							src="logos/ollama.png"
							label="OLLAMA"
							top={480}
							left={390}
							width={300}
							height={420}
							at={6.33}
							light
							imgHeight={220}
						/>
						<LogoCard
							src="logos/lm-studio.png"
							label="LM STUDIO"
							top={480}
							left={720}
							width={300}
							height={420}
							at={7.67}
							imgWidth={260}
						/>
						<Pop at={10.67} top={1000}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 38,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								NO COMMAND LINE, NO CONFIG
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — CLARIS CAVEAT (55.60–63.30). Dark stage. "APPLE
			    ANNOUNCED" pops on "Apple" (1.33); "NOTHING" on
			    "nothing." (2.00). "LEAK" tag on "leak" (3.00). Claris
			    logo card on "Claris" (4.33). "MAY NEVER REACH YOU" on
			    "might" (6.33). Source pill on "Apple" (1.33).
			    Slide in. */}
			<Sequence {...F(55.6, 63.3)}>
				<ShotEnter enter="slide">
					<Camera
						frames={231}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<SourcePill text="MACRUMORS / APPLEINSIDER · 10 NOV 2026" at={1.33} top={250} />
						<Pop at={1.33} top={360}>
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
								APPLE ANNOUNCED
							</div>
						</Pop>
						<Pop at={2.0} top={500}>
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
								NOTHING
							</div>
						</Pop>
						<Pop at={3.0} top={680}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 40,
									letterSpacing: 4,
									color: TOKENS.bad,
									border: `3px solid ${TOKENS.bad}`,
									borderRadius: 999,
									padding: "12px 30px",
									textAlign: "center",
								}}
							>
								LEAK
							</div>
						</Pop>
						<GentlePop at={4.33} top={800} left={290}>
							<div
								style={{
									width: 500,
									height: 220,
									backgroundColor: TOKENS.card,
									border: `3px solid ${TOKENS.line}`,
									borderRadius: 20,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								<img
									src={staticFile("logos/claris.png")}
									style={{width: 380, objectFit: "contain"}}
									alt="Claris"
								/>
							</div>
						</GentlePop>
						<Pop at={6.33} top={1080}>
							<div
								style={{
									fontFamily: "'JetBrains Mono', monospace",
									fontWeight: 700,
									fontSize: 38,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								MAY NEVER REACH YOU
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — CLOSE (63.30–71.70). MacBook Pro photo again (echoes
			    the reveal). "WILL APPLE LET YOU" pops on "Apple" (5.00);
			    "HAVE IT?" on "have" (6.33). End-card holds 1.4s after
			    the VO. Punch in. */}
			<Sequence {...F(63.3, 71.7)}>
				<ShotEnter enter="punch">
					<Camera
						frames={252}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -8]]}
						yStops={[[0, 0], [1, 6]]}
					>
						<Photo src="images/macbook-pro.jpg" scrim={0.5} />
						<Pop at={5.0} top={520}>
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
								WILL APPLE LET YOU
							</div>
						</Pop>
						<Pop at={6.33} top={680}>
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
								HAVE IT?
							</div>
						</Pop>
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
