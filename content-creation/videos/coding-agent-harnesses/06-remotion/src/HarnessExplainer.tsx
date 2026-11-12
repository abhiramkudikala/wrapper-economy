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

export const HarnessComposition = () => {
	return (
		<Composition
			id="HarnessExplainer"
			component={HarnessExplainer}
			durationInFrames={1965} // 65.50s * 30fps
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

// Pixelfx burst centred on a number (shot-local frame). firework-burst is a
// 3.6s one-shot; mounts only inside its shot's Sequence, so the sim stays short.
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

// One lineup row: real logo + name + verdict. Pops in at `at` (shot-local s).
const LineupRow: React.FC<{
	logo: string;
	name: string;
	tag: string;
	sub?: string;
	top: number;
	at: number;
	children?: React.ReactNode;
}> = ({logo, name, tag, sub, top, at, children}) => (
	<Pop at={at} top={top} left={60}>
		<div
			style={{
				width: 960,
				height: 130,
				backgroundColor: "#17181C",
				borderRadius: 16,
				border: "3px solid #2E2C28",
				display: "flex",
				alignItems: "center",
				padding: "0 28px",
				gap: 24,
			}}
		>
			<img
				src={staticFile(logo)}
				alt={name}
				style={{
					width: 92,
					height: 92,
					borderRadius: 46,
					objectFit: "cover",
					backgroundColor: "#F5F5F2",
					flexShrink: 0,
				}}
			/>
			<div style={{flex: 1}}>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 52,
						lineHeight: 1,
						color: TOKENS.text,
						letterSpacing: 1,
					}}
				>
					{name}
				</div>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 28,
						letterSpacing: 2,
						color: TOKENS.accent,
						marginTop: 8,
					}}
				>
					{tag}
				</div>
				{sub && (
					<div
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 22,
							letterSpacing: 2,
							color: TOKENS.muted,
							marginTop: 4,
						}}
					>
						{sub}
					</div>
				)}
			</div>
			{children}
		</div>
	</Pop>
);

// Timed: word-timed pop for elements inside normal flow (flex children).
// Unlike Pop (absolute), this keeps its place in the layout — use it for
// anything nested inside a card or a row, where absolute coords would be
// relative to the wrong ancestor.
const Timed: React.FC<{at: number; children: React.ReactNode}> = ({
	at,
	children,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const opacity = interpolate(t, [at, at + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const scale = interpolate(t, [at, at + 0.22], [1.35, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{opacity, transform: `scale(${scale})`}}>{children}</div>
	);
};
const CompareCard: React.FC<{
	header: string;
	headerColor: string;
	number: string;
	numberAt: number;
	sub: string;
	subAt: number;
	stamp: string;
	stampAt: number;
	stampColor: string;
	left: number;
	at: number;
}> = ({header, headerColor, number, numberAt, sub, subAt, stamp, stampAt, stampColor, left, at}) => (
	<Pop at={at} top={380} left={left}>
		<div
			style={{
				width: 460,
				height: 560,
				backgroundColor: "#17181C",
				borderRadius: 20,
				border: `4px solid ${headerColor}`,
				paddingTop: 36,
				textAlign: "center",
			}}
		>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 40,
					letterSpacing: 3,
					color: headerColor,
				}}
			>
				{header}
			</div>
			<Pop at={numberAt} top={130}>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 170,
						lineHeight: 1,
						color: TOKENS.text,
					}}
				>
					{number}
				</div>
			</Pop>
			<Pop at={subAt} top={330}>
				<div
					style={{
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 4,
						color: TOKENS.text,
					}}
				>
					{sub}
				</div>
			</Pop>
			<RectStamp
				text={stamp}
				top={430}
				left={110}
				at={stampAt}
				color={stampColor}
				fontSize={64}
			/>
		</div>
	</Pop>
);

const HarnessExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Aurora shader at COMPOSITION level so its time is absolute and
			    never jumps at shot boundaries. S04 covers it with opaque black. */}
			<ShaderBackground />

			{/* S01 — HOOK (0.00–8.86) */}
			<Sequence {...F(0, 8.86)}>
				<ShotEnter enter="none">
					<Camera frames={266} scaleStops={[[0, 1], [1, 1.06]]}>
						<KineticText
							text="THE BEST AI MODEL IN THE WORLD JUST FAILED."
							fontSize={100}
							top={250}
							accentIdx={[8]}
							times={[0, 0.1, 0.32, 0.72, 1.1, 1.26, 1.36, 1.62, 1.88]}
						/>
						<PhotoCard
							src="retro-game.jpg"
							width={900}
							height={460}
							top={600}
							objectPosition="50% 30%"
						/>
						<WordChip text="DIFFERENT HARNESS" top={1090} at={5.94} accent />
						<RectStamp
							text="PLAYABLE"
							top={640}
							left={620}
							at={7.1}
							color={TOKENS.good}
							fontSize={56}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — DEFINITION (8.86–19.84) */}
			<Sequence {...F(8.86, 19.84)}>
				<ShotEnter enter="slide">
					<Camera frames={329} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="THE MODEL IS THE BRAIN."
							fontSize={76}
							top={250}
							times={[0, 0.14, 0.46, 0.7, 0.84]}
						/>
						<MonoTag
							text="THE HARNESS IS EVERYTHING AROUND IT"
							top={380}
							at={1.86}
							fontSize={36}
							color={TOKENS.accent}
						/>
						<Pop at={0.84} top={470} left={290}>
							<div
								style={{
									width: 500,
									height: 210,
									border: `5px solid ${TOKENS.accent}`,
									borderRadius: 20,
									backgroundColor: "#17181C",
									textAlign: "center",
									paddingTop: 28,
								}}
							>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 110,
										lineHeight: 1,
										color: TOKENS.text,
									}}
								>
									MODEL
								</div>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 34,
										letterSpacing: 5,
										color: TOKENS.muted,
										marginTop: 12,
									}}
								>
									THE BRAIN
								</div>
							</div>
						</Pop>
						<WordChip text="LOOP — KEEPS IT WORKING" top={740} at={3.8} />
						<WordChip text="TOOLS — IT CAN TOUCH" top={850} at={5.6} />
						<WordChip text="MEMORY — WHAT IT DID" top={960} at={7.28} />
						<WordChip text="TESTS — WHEN IT'S DONE" top={1070} at={8.92} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — GAME EXPERIMENT (19.84–32.82) */}
			<Sequence {...F(19.84, 32.82)}>
				<ShotEnter enter="whip">
					<Camera frames={389} scaleStops={[[0, 1], [1, 1.03]]}>
						<MonoTag
							text="SAME MODEL · SAME PROMPT"
							top={250}
							at={0}
							fontSize={40}
							color={TOKENS.text}
						/>
						<CompareCard
							header="NO HARNESS"
							headerColor={TOKENS.bad}
							number="$9"
							numberAt={5.28}
							sub="20 MIN"
							subAt={5.96}
							stamp="BROKEN"
							stampAt={6.42}
							stampColor={TOKENS.bad}
							left={60}
							at={4.44}
						/>
						<CompareCard
							header="FULL HARNESS"
							headerColor={TOKENS.good}
							number="$200"
							numberAt={8.4}
							sub="6 HOURS"
							subAt={9.34}
							stamp="WORKS"
							stampAt={10.42}
							stampColor={TOKENS.good}
							left={560}
							at={7.34}
						/>
						<Pop at={11.32} top={1010}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 72,
									letterSpacing: 2,
									color: TOKENS.accent,
									border: `5px solid ${TOKENS.accent}`,
									borderRadius: 14,
									padding: "14px 30px",
									backgroundColor: "rgba(11,13,16,0.85)",
									transform: "rotate(-2deg)",
								}}
							>
								THE MODEL NEVER CHANGED
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — LANGCHAIN (32.82–40.56) · BLACK STAGE, pattern interrupt */}
			<Sequence {...F(32.82, 40.56)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera frames={232} scaleStops={[[0, 1], [1, 1.05]]}>
						<MonoTag
							text="TERMINAL-BENCH 2.0"
							top={280}
							at={0}
							fontSize={40}
							color={TOKENS.muted}
						/>
						<Burst frame={Math.round(4.9 * 30)} top={480} />
						<BigNumber
							value={66.5}
							decimals={1}
							suffix="%"
							from={52.8}
							top={440}
							startAt={3.7}
							dur={1.2}
							fontSize={250}
							label="DEEPAGENTS-CLI · GPT-5.2-CODEX"
						/>
						<Pop at={5.64} top={920}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								TOP 30 <span style={{color: TOKENS.accent}}>→</span> TOP 5
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — LINEUP (40.56–54.06) */}
			<Sequence {...F(40.56, 54.06)}>
				<ShotEnter enter="slide">
					<Camera frames={405} scaleStops={[[0, 1], [1, 1.03]]}>
						<MonoTag
							text="SO THE FIGHT ISN'T WHICH MODEL."
							top={240}
							at={0.32}
							fontSize={36}
							color={TOKENS.text}
						/>
						<KineticText
							text="IT'S WHICH HARNESS."
							fontSize={80}
							top={320}
							accentIdx={[2]}
							times={[1.84, 1.98, 2.12]}
						/>
						<LineupRow
							logo="logo-claude-code.png"
							name="CLAUDE CODE"
							tag="GOES DEEPEST"
							top={480}
							at={3.06}
						/>
						<LineupRow
							logo="logo-codex.png"
							name="CODEX"
							tag="THE SAFEST"
							top={626}
							at={4.82}
						/>
						<LineupRow
							logo="logo-opencode.png"
							name="OPENCODE"
							tag="FREE · ANY MODEL"
							top={772}
							at={6.6}
						/>
						<LineupRow
							logo="logo-deepseek.png"
							name="DEEPSEEK"
							tag="EVERYTHING IS A PLUGIN"
							top={918}
							at={8.88}
						/>
						<LineupRow
							logo="logo-t3code.png"
							name="T3 CODE"
							tag="DRIVES THEM ALL FROM YOUR PHONE"
							sub="CONTROL SURFACE — NOT A HARNESS"
							top={1064}
							at={10.84}
						>
							<Timed at={12.76}>
								<CanvasImage
									src={staticFile("phone-hero.jpg")}
									style={{
										width: 72,
										height: 110,
										objectFit: "cover",
										borderRadius: 10,
										border: "3px solid #3A3733",
										flexShrink: 0,
									}}
								/>
							</Timed>
						</LineupRow>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — PAYOFF (54.06–65.50) */}
			<Sequence {...F(54.06, 65.5)}>
				<ShotEnter enter="punch">
					<Camera frames={343} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="HARNESS ENGINEERING"
							fontSize={88}
							top={250}
							accentIdx={[0]}
							times={[0.38, 0.68]}
						/>
						<MonoTag
							text="THE SKILL EVERYONE'S CHASING NOW"
							top={390}
							at={1.2}
							fontSize={36}
							color={TOKENS.muted}
						/>
						<Burst frame={Math.round(5.72 * 30)} top={620} />
						<Pop at={4.02} top={520} left={90}>
							<div
								style={{
									width: 900,
									height: 500,
									backgroundColor: "#17181C",
									borderRadius: 20,
									border: `4px solid ${TOKENS.accent}`,
									padding: "44px 48px",
								}}
							>
								<div style={{display: "flex", alignItems: "center", gap: 28}}>
									<img
										src={staticFile("logo-learnharness.png")}
										alt="Learn Harness Engineering"
										style={{
											width: 120,
											height: 120,
											borderRadius: 60,
											objectFit: "cover",
											backgroundColor: "#F5F5F2",
											flexShrink: 0,
										}}
									/>
									<div
										style={{
											fontFamily: "Anton, sans-serif",
											fontSize: 62,
											lineHeight: 1.05,
											color: TOKENS.text,
										}}
									>
										LEARN HARNESS
										<br />
										ENGINEERING
									</div>
								</div>
								<div
									style={{
										display: "flex",
										justifyContent: "space-around",
										marginTop: 64,
									}}
								>
									<Timed at={7.48}>
										<div style={{textAlign: "center"}}>
											<div
												style={{
													fontFamily: "Anton, sans-serif",
													fontSize: 120,
													lineHeight: 1,
													color: TOKENS.accent,
												}}
											>
												14
											</div>
											<div
												style={{
													fontFamily: "'JetBrains Mono', monospace",
													fontWeight: 700,
													fontSize: 32,
													letterSpacing: 3,
													color: TOKENS.text,
													marginTop: 8,
												}}
											>
												LECTURES
											</div>
										</div>
									</Timed>
									<Timed at={8.52}>
										<div style={{textAlign: "center"}}>
											<div
												style={{
													fontFamily: "Anton, sans-serif",
													fontSize: 120,
													lineHeight: 1,
													color: TOKENS.accent,
												}}
											>
												8
											</div>
											<div
												style={{
													fontFamily: "'JetBrains Mono', monospace",
													fontWeight: 700,
													fontSize: 32,
													letterSpacing: 3,
													color: TOKENS.text,
													marginTop: 8,
												}}
											>
												PROJECTS
											</div>
										</div>
									</Timed>
								</div>
							</div>
						</Pop>
						<RectStamp
							text="FREE"
							top={540}
							left={800}
							at={4.02}
							color={TOKENS.good}
							fontSize={56}
						/>
						<MonoTag
							text="LINK'S IN THE DESCRIPTION"
							top={1100}
							at={10.44}
							fontSize={44}
							color={TOKENS.accent}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
		</AbsoluteFill>
	);
};
