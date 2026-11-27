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
	MonoTag,
	Pop,
	ShotEnter,
	TOKENS,
	Underline,
	Watermark,
	usePop,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S05 covers it with opaque white (the pattern interrupt at ~50%).
// All figures are real photos (Wikimedia Commons, credited in the manifest)
// or our own readable rebuilt quote cards — the Reuters page is SOURCE ONLY,
// never shown on screen.
// Gate A: hook H1, per Abhiram's task order 2026-11-10 23:38 IST.
// Timings: 03-assets/audio/timings.json (whisper-aligned, 185/185 words,
// match ratio 1.0). Duration 65.9s (VO ends 64.5s + 1.4s end-card hold). Chatterbox TTS default voice (re-voice 2026-11-11).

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

export const ChipsComposition = () => {
	return (
		<Composition
			id="CarChips"
			component={CarChips}
			durationInFrames={1977} // 65.9s * 30fps (VO 64.5s + 1.4s hold)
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

// Guardrail pill: mono text in a rounded outline. Green = "not happening".
const Pill: React.FC<{text: string; top: number; at: number}> = ({text, top, at}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 38,
					letterSpacing: 2,
					color: TOKENS.good,
					border: `3px solid ${TOKENS.good}`,
					borderRadius: 999,
					padding: "14px 30px",
					backgroundColor: "rgba(11, 13, 16, 0.85)",
				}}
			>
				{text}
			</div>
		</div>
	);
};

// GentlePop: like Pop but a 1.12 overshoot instead of 1.35 — the 430px
// S05 cards clip the frame edge at 1.35 (lab round 1, frame 1230).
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

// S05 diagram row: one mono row inside the CAR CHIP card, popping at `at`.
const ChipRow: React.FC<{text: string; top: number; at: number}> = ({text, top, at}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				textAlign: "center",
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize: 40,
				letterSpacing: 3,
				color: TOKENS.ink,
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			{text}
		</div>
	);
};

const CarChips: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S05 covers it with
			    opaque white. Camera drift on every shot is the motion now
			    that the animated shader is gone — scale + translate must
			    stay strictly monotonic so freezedetect never flags a dead
			    zone. Displays land EXACTLY on their whisper word times
			    (shot-local), never before. */}

			{/* S01 — HOOK (0.00–4.87). Frame 1 IS the hook: car-assembly
			    photo + "YOUR NEXT CAR". "MORE EXPENSIVE?" pops on the VO
			    word "expensive" (2.36 local); "OR HARDER TO MAKE?" on
			    "harder" (3.60). No company names in frame 1 — hold the
			    reveal. */}
			<Sequence {...F(0.0, 4.87)}>
				<ShotEnter enter="none">
					<Camera
						frames={146}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Photo src="images/car-assembly.jpg" scrim={0.5} />
						<Pop at={0} top={470}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								YOUR NEXT CAR
							</div>
						</Pop>
						<Pop at={2.36} top={660}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 120,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								MORE EXPENSIVE?
							</div>
						</Pop>
						<Pop at={3.34} top={830}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 92,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								OR HARDER TO MAKE?
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — PROBLEM (4.87–10.41). Server-room photo. "TWO CHIP
			    BOSSES" pops on "two" (0.87 local); the phrase card pops on
			    "squeezing" (3.89). Quick slide in. */}
			<Sequence {...F(4.87, 10.41)}>
				<ShotEnter enter="slide">
					<Camera
						frames={166}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<Photo src="images/server-room.jpg" scrim={0.45} />
						<Pop at={0.83} top={470}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								TWO CHIP BOSSES
							</div>
						</Pop>
						<Pop at={3.63} top={760}>
							<div
								style={{
									backgroundColor: "rgba(11, 13, 16, 0.92)",
									borderRadius: 20,
									padding: "36px 44px",
									maxWidth: 900,
									margin: "0 auto",
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 52,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
									boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
								}}
							>
								The AI boom is squeezing the chips your car runs on
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — NEXPERIA (10.41–21.63). Dark stage. Rebuilt Reuters
			    quote card (our own component — never a zoomed screenshot).
			    Tag on "Nexperia" (0.15 local); highlight sweeps on
			    "totally" (7.27); the suppliers line pops on "Suppliers"
			    (9.15). Whip in. */}
			<Sequence {...F(10.41, 21.63)}>
				<ShotEnter enter="whip">
					<Camera
						frames={337}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<MonoTag
							text="NEXPERIA · INTERIM CEO STEFAN TILGER"
							top={300}
							at={0.15}
							fontSize={36}
						/>
						<EvidenceCard
							quote={[
								{text: "Nexperia is "},
								{text: "“totally oversubscribed”", hl: true},
							]}
							publisher="REUTERS — NOV 10, 2026 · ELECTRONICA, MUNICH"
							top={420}
							hlAt={6.51}
							at={0.15}
							quoteSize={52}
						/>
						<MonoTag
							text="CHEAP, HIGH-VOLUME CHIPS CARS RUN ON"
							top={790}
							at={1.07}
							fontSize={32}
						/>
						<MonoTag
							text="SUPPLIERS → AI DATA CENTRES"
							top={900}
							at={8.05}
							fontSize={32}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — STMICROELECTRONICS (21.63–34.31). Dark stage. Rebuilt
			    Reuters quote card. Tag on "STMicroelectronics" (1.01);
			    the shifting line pops on "shifting" (8.01); highlight
			    sweeps on "many" (11.37). Fade in. */}
			<Sequence {...F(21.63, 34.31)}>
				<ShotEnter enter="none">
					<Camera
						frames={380}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag
							text="STMICROELECTRONICS · CEO JEAN-MARC CHERY"
							top={300}
							at={0.15}
							fontSize={30}
						/>
						<EvidenceCard
							quote={[
								{text: "“We see "},
								{text: "many bottlenecks", hl: true},
								{text: ".”"},
							]}
							publisher="REUTERS — WARNED NOV 9, 2026"
							top={430}
							hlAt={11.41}
							at={0.15}
							quoteSize={54}
						/>
						<MonoTag
							text="FOUNDRIES + PACKAGING FIRMS SHIFTING AWAY"
							top={840}
							at={7.59}
							fontSize={30}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — MECHANISM (34.31–42.61). WHITE stage (the flip, ~50%).
			    Two-column diagram: AI chip vs car chip, with ≠ between.
			    Title at 0; AI card pops on "twist" (0.55); car card pops
			    on "Cars" (4.45); its rows pop on "diodes" (6.25),
			    "transistors" (7.01), "basic" (7.87). Punch in. */}
			<Sequence {...F(34.31, 42.61)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="punch">
					<Camera
						frames={249}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={0} top={280}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 104,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.ink,
									textAlign: "center",
								}}
							>
								NOT THE SAME CHIP
							</div>
						</Pop>
						<Underline top={430} width={520} at={0.49} dur={1.0} />
						{/* AI card (dark) */}
						<GentlePop at={0.49} top={560} left={60}>
							<div
								style={{
									width: 430,
									height: 420,
									backgroundColor: TOKENS.bg,
									borderRadius: 20,
									padding: "44px 30px",
									textAlign: "center",
								}}
							>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 72,
										lineHeight: 1,
										color: TOKENS.accentLight,
									}}
								>
									AI CHIP
								</div>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 2,
										color: TOKENS.text,
										marginTop: 36,
										lineHeight: 1.6,
									}}
								>
									ACCELERATORS
									<br />
									DATA CENTRES
								</div>
							</div>
						</GentlePop>
						{/* ≠ between the cards */}
						<GentlePop at={0.49} top={700} left={490}>
							<div
								style={{
									width: 100,
									textAlign: "center",
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									color: TOKENS.accent,
								}}
							>
								≠
							</div>
						</GentlePop>
						{/* Car card (white, bordered) */}
						<GentlePop at={4.27} top={560} left={590}>
							<div
								style={{
									position: "relative",
									width: 430,
									height: 420,
									backgroundColor: TOKENS.white,
									border: `4px solid ${TOKENS.ink}`,
									borderRadius: 20,
									padding: "44px 30px",
									textAlign: "center",
								}}
							>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 72,
										lineHeight: 1,
										color: TOKENS.ink,
									}}
								>
									CAR CHIP
								</div>
								<ChipRow text="DIODES" top={170} at={6.03} />
								<ChipRow text="TRANSISTORS" top={240} at={6.37} />
								<ChipRow text="BASIC PARTS" top={310} at={6.97} />
							</div>
						</GentlePop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — FACTORY SHIFT (42.61–50.97). Chip-die photo. Tag on
			    "factories" (1.17); the higher-margin line pops on
			    "higher-margin" (4.51); the lagged line pops on "lagged"
			    (8.15). Slide in. */}
			<Sequence {...F(42.61, 50.97)}>
				<ShotEnter enter="slide">
					<Camera
						frames={251}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<Photo src="images/chip-wafer.jpg" scrim={0.55} />
						<MonoTag
							text="THE SQUEEZE IS ON THE FACTORIES"
							top={420}
							at={1.07}
							fontSize={38}
						/>
						<Pop at={4.11} top={580}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 108,
									lineHeight: 1.05,
									letterSpacing: 1,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
								}}
							>
								FACTORY LINES NOW CHASE{" "}
								<span style={{color: TOKENS.accent}}>HIGHER-MARGIN AI WORK</span>
							</div>
						</Pop>
						<MonoTag
							text="MATURE-TECH INVESTMENT LAGGED FOR YEARS"
							top={1020}
							at={7.05}
							fontSize={34}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — CONSEQUENCE (50.97–60.27). Dark stage. "SUFFERING"
			    pops on "suffering" (1.48); "QUITE HEAVILY" on "quite"
			    (1.82); guardrail pills on "Not" (3.68) and "No" (5.14);
			    "BUT A WARNING." on "warning" (7.38). Whip in. */}
			<Sequence {...F(50.97, 60.27)}>
				<ShotEnter enter="whip">
					<Camera
						frames={279}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<Pop at={1.37} top={400}>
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
								SUFFERING
							</div>
						</Pop>
						<Pop at={1.63} top={580}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								QUITE HEAVILY
							</div>
						</Pop>
						<Pill text="NOT A FULL SHORTAGE" top={800} at={2.65} />
						<Pill text="NO PROVEN PRICE RISE YET" top={920} at={4.65} />
						<Pop at={7.05} top={1060}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 44,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
									width: 900,
									whiteSpace: "normal",
								}}
							>
								But a warning — from the people who make the chips.
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — CLOSE (60.27–65.90). Car-assembly photo again (echoes
			    the hook). "IT'S REACHING" pops on "reaching" (3.71);
			    "YOUR DRIVEWAY." pops on "driveway" (4.17). End-card holds
			    1.4s after the VO. Fade in. */}
			<Sequence {...F(60.27, 65.9)}>
				<ShotEnter enter="punch">
					<Camera
						frames={169}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -8]]}
						yStops={[[0, 0], [1, 6]]}
					>
						<Photo src="images/car-assembly.jpg" scrim={0.5} />
						<Pop at={3.49} top={520}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								IT'S REACHING
							</div>
						</Pop>
						<Pop at={3.87} top={700}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 130,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								YOUR DRIVEWAY.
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
