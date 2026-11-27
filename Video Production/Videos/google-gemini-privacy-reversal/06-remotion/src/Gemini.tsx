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
	EvidenceCard,
	KineticText,
	MonoTag,
	Pop,
	ShotEnter,
	TOKENS,
	Underline,
	usePop,
	Watermark,
	WordChip,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S03–S04 cover it with opaque white. No ShaderBackground/Pixelfx.
// All figures are rebuilt as our own readable components — the evidence
// screenshots (e01–e05) are SOURCE ONLY, never shown on screen.
// Gate B approved (hook H1). Storyboard defaults: S07 keeps logo + strip
// in one shot; keep the white-to-black flip; C8 stays in caption/sources.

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
	family: "Inter",
	url: staticFile("fonts/Inter-Variable.woff2"),
	weight: "700",
});
await loadFont({
	family: "JetBrains Mono",
	url: staticFile("fonts/JetBrainsMono-Variable.woff2"),
	weight: "700",
});

export const GeminiComposition = () => {
	return (
		<Composition
			id="GeminiPrivacy"
			component={GeminiPrivacy}
			durationInFrames={1530} // 51.0s * 30fps (VO 50.30s + 0.7s tail)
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

// AppChips: the Gmail / Docs / Drive / Gemini pills (S03–S04). Each pops
// on its VO word (shot-local seconds). `at` = [gmail, docs, drive, gemini];
// pass all 0 for the hold shot (S04) so they are already visible.
// NOTE: the chips are flex children in normal flow — each chip uses
// usePop directly (NOT the absolute-positioned <Pop />), or all four
// would stack at top:0, left:0 and only one would show.
const Chip: React.FC<{label: string; at: number}> = ({label, at}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize: 38,
				letterSpacing: 2,
				color: TOKENS.ink,
				backgroundColor: "#FFFFFF",
				border: `3px solid ${TOKENS.paperBorder}`,
				borderRadius: 999,
				padding: "12px 24px",
				boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			{label}
		</div>
	);
};

const AppChips: React.FC<{top: number; at: number[]}> = ({top, at}) => {
	const labels = ["GMAIL", "DOCS", "DRIVE", "GEMINI"];
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				justifyContent: "center",
				gap: 18,
				pointerEvents: "none",
			}}
		>
			{labels.map((label, i) => (
				<Chip key={label} label={label} at={at[i]} />
			))}
		</div>
	);
};

// PromiseBeat: the 2023-promise layout shared by S03 (enter) and S04
// (hold). `enter` = card/tag/chips pop on their word times; `hold` = all
// already visible, and the highlight sweeps at `hlAt` (shot-local).
const PromiseBeat: React.FC<{
	hlAt?: number;
	enter: boolean;
}> = ({hlAt, enter}) => {
	const cardAt = enter ? 0.1 : 0;
	const tagAt = enter ? 0.12 : 0;
	const chipAt = enter ? [2.42, 3.34, 3.82, 4.3] : [0, 0, 0, 0];
	return (
		<>
			<MonoTag text="2023" top={300} at={tagAt} fontSize={64} color={TOKENS.ink} />
			<EvidenceCard
				quote={[
					{text: "your content from Gmail, Docs and Drive is "},
					{text: "not seen by human reviewers", hl: true},
				]}
				publisher="Google — The Keyword Blog · 2023"
				top={420}
				hlAt={hlAt}
				at={cardAt}
				quoteSize={46}
			/>
			<AppChips top={980} at={chipAt} />
		</>
	);
};

// StrikeLine: a red bar that draws left-to-right (scaleX 0 -> 1) across
// a word, at `at` (shot-local seconds) over `dur`. Used for the S02
// "NEVER" strike — positioned at 52% of the word's height (mid-strike),
// unlike <Underline /> which anchors to the container's 50% and lands
// near the baseline.
const StrikeLine: React.FC<{at: number; dur: number}> = ({at, dur}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const sx = interpolate(t, [at, at + dur], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<span
			style={{
				position: "absolute",
				left: "-4%",
				right: "-4%",
				top: "52%",
				height: 12,
				backgroundColor: TOKENS.accent,
				borderRadius: 6,
				transform: `scaleX(${sx})`,
				transformOrigin: "left center",
			}}
		/>
	);
};

// StruckNever: "NEVER" in red Anton with a strike line already drawn
// (the S13 echo — the strike happened in S02).
const StruckNever: React.FC<{top: number; fontSize?: number}> = ({
	top,
	fontSize = 150,
}) => {
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				textAlign: "center",
			}}
		>
			<span
				style={{
					position: "relative",
					display: "inline-block",
					fontFamily: "Anton, sans-serif",
					fontSize,
					lineHeight: 1,
					color: TOKENS.accent,
					letterSpacing: 2,
				}}
			>
				NEVER
				<span
					style={{
						position: "absolute",
						left: "-4%",
						right: "-4%",
						top: "52%",
						height: 12,
						backgroundColor: TOKENS.accent,
						borderRadius: 6,
					}}
				/>
			</span>
		</div>
	);
};

// ToggleDiagram: the Connected Apps toggle (S12). ON (red) flips to OFF
// (green) at `flipAt` (shot-local seconds) — knob slides, track crossfades,
// label swaps. Tick SFX at the flip.
const ToggleDiagram: React.FC<{top: number; flipAt: number}> = ({
	top,
	flipAt,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const f = interpolate(t, [flipAt, flipAt + 0.3], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	// Knob: right (ON) -> left (OFF). Track 360x120, knob 96.
	const knobX = interpolate(f, [0, 1], [252, 12]);
	const onOp = 1 - f;
	const offOp = f;
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
			}}
		>
			<div
				style={{
					position: "relative",
					width: 360,
					height: 120,
					borderRadius: 60,
					backgroundColor: TOKENS.bad,
					opacity: onOp,
				}}
			>
				<div
					style={{
						position: "absolute",
						left: 28,
						top: 34,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 2,
						color: "#FFFFFF",
					}}
				>
					ON
				</div>
			</div>
			<div
				style={{
					position: "absolute",
					top: 0,
					width: 360,
					height: 120,
					borderRadius: 60,
					backgroundColor: TOKENS.good,
					opacity: offOp,
				}}
			>
				<div
					style={{
						position: "absolute",
						right: 28,
						top: 34,
						fontFamily: "'JetBrains Mono', monospace",
						fontWeight: 700,
						fontSize: 44,
						letterSpacing: 2,
						color: "#FFFFFF",
					}}
				>
					OFF
				</div>
			</div>
			<div
				style={{
					position: "absolute",
					top: 12,
					left: `calc(50% - 180px + ${knobX}px)`,
					width: 96,
					height: 96,
					borderRadius: "50%",
					backgroundColor: "#FFFFFF",
					boxShadow: "0 8px 24px rgba(0,0,0,0.45)",
				}}
			/>
			<div
				style={{
					fontFamily: "'JetBrains Mono', monospace",
					fontWeight: 700,
					fontSize: 36,
					letterSpacing: 3,
					color: onOp > 0.5 ? TOKENS.bad : TOKENS.good,
					marginTop: 40,
					textAlign: "center",
				}}
			>
				{onOp > 0.5 ? "DATA → REVIEWERS + TRAINING" : "DATA STAYS PRIVATE"}
			</div>
		</div>
	);
};

// SplitColumns: the personal-vs-exempt diagram (S11). Each column pops on
// its VO word (shot-local seconds).
const SplitColumns: React.FC<{personalAt: number; exemptAt: number}> = ({
	personalAt,
	exemptAt,
}) => {
	const col = (
		title: string,
		lines: string[],
		color: string,
		border: string,
		at: number,
		left: number,
	) => (
		<Pop at={at} top={480} left={left}>
			<div
				style={{
					width: 440,
					backgroundColor: "#141210",
					border: `3px solid ${border}`,
					borderRadius: 18,
					padding: "36px 32px 30px",
					boxShadow: "0 18px 50px rgba(0,0,0,0.6)",
				}}
			>
				<div
					style={{
						fontFamily: "Anton, sans-serif",
						fontSize: 58,
						lineHeight: 1,
						color,
					}}
				>
					{title}
				</div>
				{lines.map((l) => (
					<div
						key={l}
						style={{
							fontFamily: "'JetBrains Mono', monospace",
							fontWeight: 700,
							fontSize: 30,
							letterSpacing: 2,
							color: TOKENS.text,
							marginTop: 16,
						}}
					>
						{l}
					</div>
				))}
			</div>
		</Pop>
	);
	return (
		<>
			{col("PERSONAL", ["CONNECTED APPS ON", "REVIEWED + TRAINED"], TOKENS.bad, TOKENS.bad, personalAt, 60)}
			{col("BUSINESS / SCHOOL", ["EXEMPT"], TOKENS.good, TOKENS.good, exemptAt, 580)}
		</>
	);
};

const GeminiPrivacy: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S03–S04 cover it
			    with opaque white. Camera drift on every shot is the motion
			    now that the animated shader is gone — scale + translate
			    must stay strictly monotonic so freezedetect never flags a
			    dead zone. Displays land EXACTLY on their whisper word
			    times (shot-local), never before. */}

			{/* S01 — HOOK (0.00–2.96). Frame 1 IS the hook: the promise as
			    type. No logo anywhere — hold the reveal. */}
			<Sequence {...F(0, 2.96)}>
				<ShotEnter enter="none">
					<Camera
						frames={89}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<KineticText
							text="NO HUMAN WOULD EVER"
							fontSize={84}
							top={480}
							times={[0.64, 0.96, 1.32, 1.54]}
						/>
						<KineticText
							text="READ YOUR GMAIL"
							fontSize={84}
							top={620}
							times={[1.8, 2.04, 2.16]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — HOOK (2.96–4.58). NEVER struck through in red; GONE.
			    punches on the VO word "gone" (0.76 local). */}
			<Sequence {...F(2.96, 4.58)}>
				<ShotEnter enter="punch">
					<Camera
						frames={48}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 420,
								left: 0,
								right: 0,
								textAlign: "center",
							}}
						>
							<span
								style={{
									position: "relative",
									display: "inline-block",
									fontFamily: "Anton, sans-serif",
									fontSize: 150,
									lineHeight: 1,
									color: TOKENS.accent,
									letterSpacing: 2,
								}}
							>
								NEVER
								<StrikeLine at={0.05} dur={0.3} />
							</span>
						</div>
						<KineticText
							text="GONE."
							fontSize={150}
							top={640}
							accentIdx={[0]}
							times={[0.76]}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — PROBLEM (4.58–9.32). WHITE stage. Evidence card e04
			    (blog, rebuilt) enters; "2023" + app chips pop on their
			    VO words. */}
			<Sequence {...F(4.58, 9.32)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="none">
					<Camera
						frames={143}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -14]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<PromiseBeat enter hlAt={undefined} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — PROBLEM (9.32–12.84). WHITE stage, same card. Marker
			    sweep on "not seen by human reviewers" at VO "never"
			    (1.22 local). */}
			<Sequence {...F(9.32, 12.84)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="none">
					<Camera
						frames={105}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<PromiseBeat enter={false} hlAt={1.22} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — REVEAL (12.84–15.36). BLACK stage — white-to-black
			    flip (pattern interrupt). REVERSED. punches on the VO word
			    "reversed" (1.30 local). Red underline draws to keep the
			    frame alive before the punch. */}
			<Sequence {...F(12.84, 15.36)}>
				<ShotEnter enter="none">
					<Camera
						frames={76}
						scaleStops={[[0, 1], [1, 1.07]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<KineticText
							text="REVERSED."
							fontSize={150}
							top={480}
							accentIdx={[0]}
							times={[1.3]}
						/>
						<Underline top={720} width={520} at={0.1} dur={1.1} color={TOKENS.accent} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — REVEAL (15.36–19.88). Evidence card e01 (help,
			    rebuilt). Sweep on "used and human reviewed" at VO "used"
			    (2.58 local). */}
			<Sequence {...F(15.36, 19.88)}>
				<ShotEnter enter="none">
					<Camera
						frames={135}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<EvidenceCard
							quote={[
								{text: "Data from Connected Apps is "},
								{text: "used and human reviewed", hl: true},
							]}
							publisher="Google — Gemini Apps Help"
							top={480}
							hlAt={2.58}
							at={0.1}
							quoteSize={48}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — REVEAL (19.88–26.04). HERO REVEAL: Gemini logo scales
			    in; update strip e05 below. Sweep on the training phrase
			    at VO "train" (4.34 local). Slide-whip in. */}
			<Sequence {...F(19.88, 26.04)}>
				<ShotEnter enter="whip">
					<Camera
						frames={185}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -16]]}
						yStops={[[0, 0], [1, 12]]}
					>
						<Pop at={0} top={380} left={160}>
							<CanvasImage
								src={staticFile("gemini-logo-2025-white.png")}
								style={{width: 760, height: 172, objectFit: "contain"}}
							/>
						</Pop>
						<EvidenceCard
							quote={[
								{text: "can be used to train generative AI models", hl: true},
								{text: ". It can also be subject to human review in limited circumstances."},
							]}
							publisher="Google — The Keyword Blog · Updated Oct 16, 2026"
							top={640}
							hlAt={4.34}
							at={0.3}
							quoteSize={40}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — PROOF (26.04–30.74). Evidence card e02 (warning,
			    rebuilt). Sweep on "confidential information" at VO
			    "confidential" (3.62 local). */}
			<Sequence {...F(26.04, 30.74)}>
				<ShotEnter enter="none">
					<Camera
						frames={141}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<EvidenceCard
							quote={[
								{text: "Please don't connect your apps to Gemini Apps if they contain "},
								{text: "confidential information", hl: true},
								{text: " that you wouldn't want a reviewer to see."},
							]}
							publisher="Google — Gemini Apps Help · Warning"
							top={420}
							hlAt={3.62}
							at={0.1}
							quoteSize={40}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — PROOF (30.74–32.80). Same warning card (highlight
			    already applied). REVIEWER isolates in red, scale punch
			    on the VO word "reviewer" (0.86 local). */}
			<Sequence {...F(30.74, 32.8)}>
				<ShotEnter enter="none">
					<Camera
						frames={62}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<EvidenceCard
							quote={[
								{text: "Please don't connect your apps to Gemini Apps if they contain "},
								{text: "confidential information", hl: true},
								{text: " that you wouldn't want a "},
								{text: "reviewer", red: true},
								{text: " to see."},
							]}
							publisher="Google — Gemini Apps Help · Warning"
							top={420}
							hlAt={-1}
							redAt={0.86}
							at={0}
							quoteSize={40}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — PROOF (32.80–35.58). Number card n01: UP TO 3 YEARS.
			    Count-up runs from shot start and LANDS on the VO word
			    "three" (1.66 local). Zoom punch + impact on landing. */}
			<Sequence {...F(32.8, 35.58)}>
				<ShotEnter enter="punch">
					<Camera
						frames={83}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<MonoTag text="UP TO" top={300} at={0} fontSize={64} color={TOKENS.text} />
						<BigNumber
							value={3}
							decimals={0}
							from={0}
							top={400}
							startAt={0}
							dur={1.66}
							fontSize={220}
							label="YEARS"
						/>
						<MonoTag text="REVIEWED CHATS KEPT" top={780} at={1.66} fontSize={40} color={TOKENS.muted} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 — PROOF (35.58–41.06). Split diagram d01: PERSONAL
			    (red) pops on "personal" (0.30 local); BUSINESS/SCHOOL
			    (green) pops on "Business" (3.32 local). */}
			<Sequence {...F(35.58, 41.06)}>
				<ShotEnter enter="none">
					<Camera
						frames={165}
						scaleStops={[[0, 1], [1, 1.1]]}
						xStops={[[0, 0], [1, -14]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<SplitColumns personalAt={0.3} exemptAt={3.32} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 — CLOSE (41.06–46.20). Toggle diagram d02: ON (red)
			    flips to OFF (green) at the VO word "off" (4.24 local).
			    Tick at the flip. */}
			<Sequence {...F(41.06, 46.2)}>
				<ShotEnter enter="none">
					<Camera
						frames={154}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, 14]]}
						yStops={[[0, 0], [1, -10]]}
					>
						<MonoTag text="CONNECTED APPS" top={300} at={0} fontSize={48} color={TOKENS.text} />
						<ToggleDiagram top={420} flipAt={4.24} />
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S13 — CLOSE (46.20–51.00). Echo of S01/S02: the promise
			    returns struck; CTA pops on "Check" (3.14 local). */}
			<Sequence {...F(46.2, 51.0)}>
				<ShotEnter enter="none">
					<Camera
						frames={144}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<StruckNever top={400} fontSize={130} />
						<KineticText
							text="CHECK YOUR SETTINGS."
							fontSize={96}
							top={640}
							accentIdx={[0]}
							times={[3.14, 3.36, 3.52]}
						/>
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
