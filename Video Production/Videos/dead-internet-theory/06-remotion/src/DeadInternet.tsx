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
	KineticText,
	MonoTag,
	PhotoCard,
	Pop,
	RectStamp,
	ShotEnter,
	TOKENS,
	WordChip,
	PaperCard,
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

export const DeadInternetComposition = () => {
	return (
		<Composition
			id="DeadInternetExplainer"
			component={DeadInternetExplainer}
			durationInFrames={1838} // 61.27s * 30fps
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

// SplitBar: HUMANS 49% vs BOTS 51%. The two segments fill left-to-right
// starting at `at` (shot-local seconds) over 1.0s — the bar draws exactly
// when the VO says "bots passed humans".
const SplitBar: React.FC<{at: number; top: number}> = ({at, top}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const fill = interpolate(t, [at, at + 1.0], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const labelOp = interpolate(t, [at, at + 0.12], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div style={{position: "absolute", top, left: 60, width: 960}}>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 3,
					opacity: labelOp,
				}}
			>
				<span style={{color: TOKENS.muted}}>HUMANS 49%</span>
				<span style={{color: TOKENS.accentBlue}}>BOTS 51%</span>
			</div>
			<div
				style={{
					display: "flex",
					height: 64,
					borderRadius: 12,
					overflow: "hidden",
					marginTop: 16,
					border: "3px solid #2E2C28",
				}}
			>
				<div
					style={{
						width: `${49 * fill}%`,
						backgroundColor: "#6B7280",
					}}
				/>
				<div
					style={{
						width: `${51 * fill}%`,
						backgroundColor: TOKENS.accentBlue,
					}}
				/>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 28,
					letterSpacing: 3,
					color: TOKENS.muted,
					marginTop: 12,
					opacity: labelOp,
				}}
			>
				<span>49% OF REQUESTS</span>
				<span>51% OF REQUESTS</span>
			</div>
		</div>
	);
};

const DeadInternetExplainer: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Aurora shader at COMPOSITION level so its time is absolute and
			    never jumps at shot boundaries. S04 covers it with opaque black. */}
			<ShaderBackground />

			{/* S01 — HOOK (0.00–5.34). Frame 1 IS the hook: words + real phone
			    photo. The theory's name appears NOWHERE in this shot. */}
			<Sequence {...F(0, 5.34)}>
				<ShotEnter enter="none">
					<Camera frames={160} scaleStops={[[0, 1], [1, 1.06]]}>
						<KineticText
							text="HALF THE INTERNET ISN'T HUMAN ANYMORE."
							fontSize={100}
							top={250}
							accentIdx={[4]}
							times={[0, 0.24, 0.38, 0.76, 1.14, 1.38]}
						/>
						<PhotoCard
							src="a01-phone-scroll.jpg"
							width={900}
							height={460}
							top={620}
							objectPosition="50% 30%"
						/>
						<WordChip text="YOU CAN'T TELL WHICH HALF" top={1120} at={4.14} accent />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — THE CLAIM (5.34–16.54) */}
			<Sequence {...F(5.34, 16.54)}>
				<ShotEnter enter="slide">
					<Camera frames={336} scaleStops={[[0, 1], [1, 1.04]]}>
						<PaperCard
							title="MOST OF THE INTERNET IS FAKE"
							meta="AGORA ROAD · JAN 2021"
							top={250}
							at={1.72}
							titleSize={60}
						/>
						<WordChip text="2016–17 · THE 'DEATH'" top={640} at={3.64} />
						<WordChip text="BOTS AND AI TOOK OVER" top={750} at={5.28} />
						<MonoTag
							text="THEY CALLED IT"
							top={880}
							at={8.98}
							fontSize={36}
							color={TOKENS.muted}
						/>
						<KineticText
							text="DEAD INTERNET THEORY"
							fontSize={84}
							top={960}
							accentIdx={[0, 1, 2]}
							times={[9.54, 9.8, 10.22]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — PROOF 1: THE TRAFFIC (16.54–29.28) */}
			<Sequence {...F(16.54, 29.28)}>
				<ShotEnter enter="whip">
					<Camera frames={382} scaleStops={[[0, 1], [1, 1.03]]}>
						<MonoTag
							text="IMPERVA BAD BOT REPORT · 2024"
							top={250}
							at={0}
							fontSize={38}
							color={TOKENS.text}
						/>
						<SplitBar at={4.48} top={380} />
						<Burst frame={Math.round(8.24 * 30)} top={560} />
						<BigNumber
							value={51}
							decimals={0}
							suffix="%"
							from={0}
							top={640}
							startAt={7.04}
							dur={1.2}
							fontSize={250}
							label="OF ALL WEB TRAFFIC"
						/>
						<MonoTag
							text="FIRST TIME IN 12 YEARS OF TRACKING"
							top={1060}
							at={5.74}
							fontSize={32}
							color={TOKENS.muted}
						/>
						<WordChip text="BAD BOTS 37%" top={1140} at={10.76} accent />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — PROOF 2: THE CONTENT (29.28–41.60) · BLACK STAGE, pattern interrupt */}
			<Sequence {...F(29.28, 41.6)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.black}} />
				<ShotEnter enter="none">
					<Camera frames={370} scaleStops={[[0, 1], [1, 1.05]]}>
						<PhotoCard
							src="a02-feed.jpg"
							width={900}
							height={420}
							top={200}
							objectPosition="50% 20%"
						/>
						<BigNumber
							value={35}
							decimals={0}
							suffix="%"
							from={0}
							top={660}
							startAt={2.2}
							dur={1.2}
							fontSize={190}
							label="OF NEW WEBSITES"
						/>
						<MonoTag
							text="AI-WRITTEN OR AI-ASSISTED"
							top={950}
							at={3.86}
							fontSize={34}
							color={TOKENS.text}
						/>
						<MonoTag
							text="EUROPOL · 2022 PREDICTION"
							top={1030}
							at={7.14}
							fontSize={34}
							color={TOKENS.accent}
						/>
						<WordChip
							text="UP TO 90% SYNTHETIC BY 2026"
							top={1110}
							at={7.72}
							accent
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — THE FLIP (41.60–51.68) */}
			<Sequence {...F(41.6, 51.68)}>
				<ShotEnter enter="fade">
					<Camera frames={302} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="BUT THE CONSPIRACY PART?"
							fontSize={80}
							top={250}
							accentIdx={[2]}
							times={[0, 0.16, 0.26, 0.66]}
						/>
						<RectStamp
							text="NO PROOF"
							top={480}
							left={330}
							at={1.58}
							color={TOKENS.bad}
							fontSize={72}
						/>
						<WordChip text="NO SECRET PLAN" top={640} at={3.4} />
						<WordChip text="NO GOVERNMENT SWITCH" top={750} at={4.74} />
						<WordChip text="NO DATE" top={860} at={5.68} />
						<Pop at={8.9} top={1000}>
							<div
								style={{
									width: 960,
									fontFamily: "Anton, sans-serif",
									fontSize: 52,
									lineHeight: 1.15,
									letterSpacing: 2,
									color: TOKENS.text,
									textAlign: "center",
								}}
							>
								THE BOTS ARE REAL —{" "}
								<span style={{color: TOKENS.bad}}>THE PLOT IS NOT</span>
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — PAYOFF (51.68–61.27) */}
			<Sequence {...F(51.68, 61.27)}>
				<ShotEnter enter="punch">
					<Camera frames={288} scaleStops={[[0, 1], [1, 1.04]]}>
						<KineticText
							text="THE INTERNET ISN'T DEAD."
							fontSize={88}
							top={250}
							accentIdx={[3]}
							times={[0.16, 0.3, 0.68, 1.06]}
						/>
						<MonoTag
							text="IT'S JUST CROWDED"
							top={420}
							at={2.24}
							fontSize={40}
							color={TOKENS.accent}
						/>
						<PhotoCard
							src="a03-servers.jpg"
							width={900}
							height={460}
							top={600}
							objectPosition="50% 50%"
						/>
						<KineticText
							text="IS A HUMAN STILL LISTENING?"
							fontSize={76}
							top={1120}
							accentIdx={[2]}
							times={[7.32, 7.48, 7.68, 8.24, 8.46]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* Locked caption system, composition-level, every shot. */}
			<Captions />
		</AbsoluteFill>
	);
};
