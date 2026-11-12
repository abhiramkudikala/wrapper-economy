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
	ChecklistRow,
	HighlightBar,
	MarkerRing,
	Pop,
	ShotEnter,
	TOKENS,
	Ticker,
	Watermark,
	Zoomable,
	usePop,
} from "./components";
// NO animated background (upload-77, 2026-11-10): backgrounds are static and
// minimal — one solid colour per beat. The composition root is solid
// #0B0D10; S07 covers it with opaque white. No ShaderBackground/Pixelfx.
// All figures are real launch media or our own readable cards — the evidence
// captures are SOURCE ONLY, never shown on screen.
// Gate B approved (hook H2). Storyboard defaults: S07 keeps the white-stage
// flip; S12 keeps mark + wordmark + quote in one shot; S05 chart is
// cropped/scaled to fit 9:16.
// Timings: 03-assets/audio/timings.json (whisper-aligned, 131/131 words).
// Duration 51.96s (VO ends 50.56s + 1.4s end-card hold).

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

export const EmberComposition = () => {
	return (
		<Composition
			id="MuseEmber"
			component={MuseEmber}
			durationInFrames={1559} // 51.96s * 30fps (VO 50.56s + 1.4s hold)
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

// CountUp: a number that counts 0 -> value over [startAt, startAt+dur],
// landing on the word. Rendered over a card's own printed number (the card
// is B-roll; the patch behind it hides the printed number until the
// count-up starts). Opacity 0 before startAt.
const CountUp: React.FC<{
	value: number;
	decimals?: number;
	prefix?: string;
	top: number;
	left: number;
	startAt: number;
	dur?: number;
	fontSize?: number;
	color?: string;
}> = ({
	value,
	decimals = 0,
	prefix = "",
	top,
	left,
	startAt,
	dur = 0.9,
	fontSize = 128,
	color = TOKENS.accentLight,
}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const raw = interpolate(t, [startAt, startAt + dur], [0, value], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const n = decimals > 0 ? raw.toFixed(decimals) : Math.round(raw).toLocaleString("en-US");
	const opacity = interpolate(t, [startAt, startAt + 0.1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left,
				top,
				fontFamily: "Anton, sans-serif",
				fontSize,
				lineHeight: 1,
				color,
				opacity,
				pointerEvents: "none",
			}}
		>
			{prefix}
			{n}
		</div>
	);
};

// Wordmark: "MUSE EMBER" with letters staggering 1 frame apart from `at`.
const Wordmark: React.FC<{top: number; at?: number}> = ({top, at = 0.6}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const text = "MUSE EMBER";
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: 0,
				right: 0,
				textAlign: "center",
				fontFamily: "Anton, sans-serif",
				fontSize: 110,
				lineHeight: 1,
				letterSpacing: 6,
				color: TOKENS.text,
			}}
		>
			{text.split("").map((ch, i) => {
				const lt = at + i * (1 / 30);
				const o = interpolate(t, [lt, lt + 0.15], [0, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				const s = interpolate(t, [lt, lt + 0.15], [1.3, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<span
						key={i}
						style={{
							display: "inline-block",
							opacity: o,
							transform: `scale(${s})`,
						}}
					>
						{ch === " " ? "\u00A0" : ch}
					</span>
				);
			})}
		</div>
	);
};

// RevealMark: the Meta mark scales in (0.92 -> 1) + fades over 0.75s.
const RevealMark: React.FC<{top: number; size?: number}> = ({top, size = 480}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const s = interpolate(t, [0, 0.75], [0.92, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	const o = interpolate(t, [0, 0.5], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				top,
				left: (1080 - size) / 2,
				width: size,
				height: size,
				opacity: o,
				transform: `scale(${s})`,
			}}
		>
			<img
				src={staticFile("logos/meta-mark.png")}
				style={{width: "100%", height: "100%", objectFit: "contain"}}
				alt="Meta"
			/>
		</div>
	);
};

const MuseEmber: React.FC = () => {
	return (
		<AbsoluteFill style={{backgroundColor: TOKENS.bg}}>
			{/* Solid dark stage (#0B0D10) for every shot; S07 covers it with
			    opaque white. Camera drift on every shot is the motion now
			    that the animated shader is gone — scale + translate must
			    stay strictly monotonic so freezedetect never flags a dead
			    zone. Displays land EXACTLY on their whisper word times
			    (shot-local), never before. */}

			{/* S01 — HOOK (0.00–4.19). Frame 1 IS the hook: "36 = 36" then
			    "1/3 THE PRICE" at the VO word "third" (2.16 local). No
			    logo, no wordmark — hold the reveal. */}
			<Sequence {...F(0, 4.19)}>
				<ShotEnter enter="none">
					<Camera
						frames={126}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -12]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 470,
								left: 0,
								right: 0,
								textAlign: "center",
								fontFamily: "Anton, sans-serif",
								fontSize: 170,
								lineHeight: 1,
								letterSpacing: 2,
							}}
						>
							<span style={{color: TOKENS.accentLight}}>36</span>
							<span style={{color: TOKENS.muted}}> = </span>
							<span style={{color: TOKENS.accentLight}}>36</span>
						</div>
						<Pop at={2.16} top={700}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 110,
									lineHeight: 1,
									letterSpacing: 2,
									color: TOKENS.accent,
									textAlign: "center",
								}}
							>
								1/3 THE PRICE
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S02 — USE CASES intro (4.19–7.47). Blog hero full-bleed; the
			    phrase card pops on the VO word "built" (0.95 local). */}
			<Sequence {...F(4.19, 7.47)}>
				<ShotEnter enter="none">
					<Camera
						frames={98}
						scaleStops={[[0, 1], [1, 1.08]]}
						xStops={[[0, 0], [1, -14]]}
						yStops={[[0, 0], [1, 10]]}
					>
						<img
							src={staticFile("images/blog-hero.webp")}
							style={{
								position: "absolute",
								inset: 0,
								width: "100%",
								height: "100%",
								objectFit: "cover",
								objectPosition: "center",
							}}
							alt="Muse Ember launch art"
						/>
						{/* Caption scrim: the hero is pale, so white captions
						    need a dark band behind them (QA: no text over
						    busy footage without a scrim). Static, not a
						    background effect. */}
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
						<Pop at={0.95} top={800}>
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
									lineHeight: 1.2,
									color: TOKENS.text,
									textAlign: "center",
									boxShadow: "0 18px 50px rgba(0,0,0,0.5)",
								}}
							>
								built for the work agents repeat all day
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S03 — USE CASES list (7.47–13.15). Checklist rows pop on
			    their VO words; the Box chip appears with "Reading long
			    documents" (4.33 local). */}
			<Sequence {...F(7.47, 13.15)}>
				<ShotEnter enter="none">
					<Camera
						frames={170}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<ChecklistRow label="Tool calls" top={380} at={0.15} />
						<ChecklistRow label="Coding subtasks" top={520} at={1.19} />
						<ChecklistRow label="Routing" top={660} at={2.69} />
						<ChecklistRow label="Extraction" top={800} at={3.39} />
						<ChecklistRow label="Reading long documents" top={940} at={4.33}>
							<div
								style={{
									backgroundColor: "#FFFFFF",
									borderRadius: 999,
									padding: "10px 22px",
									display: "flex",
									alignItems: "center",
									boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
								}}
							>
								<img
									src={staticFile("logos/box-logo.png")}
									style={{height: 52, width: "auto", objectFit: "contain"}}
									alt="Box"
								/>
							</div>
						</ChecklistRow>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S04 — USE CASES close (13.15–16.59). Lead at 0; hero line
			    pops on "hundreds" (1.51 local); ticker cycles quietly
			    behind. Quick slide in. */}
			<Sequence {...F(13.15, 16.59)}>
				<ShotEnter enter="whip">
					<Camera
						frames={103}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 430,
								left: 0,
								right: 0,
								textAlign: "center",
								fontFamily: "Inter, sans-serif",
								fontWeight: 800,
								fontSize: 56,
								color: TOKENS.muted,
							}}
						>
							Not the hardest problems,
						</div>
						<Pop at={1.51} top={560}>
							<div
								style={{
									fontFamily: "Anton, sans-serif",
									fontSize: 96,
									lineHeight: 1.05,
									letterSpacing: 1,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 960,
									margin: "0 auto",
								}}
							>
								the{" "}
								<span style={{color: TOKENS.accent}}>hundreds</span>
								{" "}of
								<br />
								small jobs in between
							</div>
						</Pop>
						<Ticker
							labels={["TOOL CALL", "CODING SUBTASK", "ROUTING", "EXTRACTION", "LONG DOCUMENT"]}
							top={900}
							step={0.7}
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S05 — BENCHMARKS intro (16.59–21.93). Official frontier
			    chart, full width; zoom punch into the Ember dot at the VO
			    word "36" (3.09 local); marker ring on the dot. */}
			<Sequence {...F(16.59, 21.93)}>
				<ShotEnter enter="none">
					<Camera
						frames={160}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 425,
								left: 0,
								width: 1080,
								height: 619,
							}}
						>
							<Zoomable at={3.09} dur={0.35} scale={1.6} ox={419} oy={208}>
								<img
									src={staticFile("evidence/chart-frontier.png")}
									style={{width: 1080, height: 619, objectFit: "fill"}}
									alt="Intelligence vs Cost Per Task"
								/>
								<MarkerRing at={3.09} left={419} top={208} size={70} />
							</Zoomable>
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S06 — BENCHMARKS table (21.93–27.13). Table card at 0.68
			    scale; zoom punch into the AutomationBench row at the VO
			    word "37.8" (1.81 local); marker sweep on the number. */}
			<Sequence {...F(21.93, 27.13)}>
				<ShotEnter enter="none">
					<Camera
						frames={156}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 220,
								left: 173,
								width: 734,
								height: 1020,
							}}
						>
							{/* No Zoomable: the table is 4 rows tall and any zoom
							    pushes the bottom row into the captions (the
							    Coding Agent Index numbers land on the caption
							    zone). HighlightBar + Camera carry the beat. */}
							<img
								src={staticFile("cards/benchmark-table.png")}
								style={{width: 734, height: 1020, objectFit: "fill"}}
								alt="Benchmark table"
							/>
							<HighlightBar at={1.81} left={122} top={421} width={82} height={34} />
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S07 — HONEST LOSS (27.13–30.27). WHITE stage (the flip).
			    Loss card full width; captions are black on this beat. */}
			<Sequence {...F(27.13, 30.27)}>
				<AbsoluteFill style={{backgroundColor: TOKENS.white}} />
				<ShotEnter enter="none">
					<Camera
						frames={94}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, 12]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<img
							src={staticFile("cards/frontiercode-loss.png")}
							style={{
								position: "absolute",
								top: 300,
								left: 0,
								width: 1080,
								height: 820,
								objectFit: "fill",
							}}
							alt="FrontierCode 2.0 — Haiku leads"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S08 — PIVOT (30.27–33.37). "EMBER WINS" pops on "Ember"
			    (1.91 local); the 37.8 proof number pops on "wins" (2.29). */}
			<Sequence {...F(30.27, 33.37)}>
				<ShotEnter enter="none">
					<Camera
						frames={93}
						scaleStops={[[0, 1], [1, 1.06]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<Pop at={1.91} top={500}>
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
								EMBER WINS
							</div>
						</Pop>
						<Pop at={2.29} top={680}>
							<div style={{textAlign: "center"}}>
								<div
									style={{
										fontFamily: "'JetBrains Mono', monospace",
										fontWeight: 700,
										fontSize: 36,
										letterSpacing: 5,
										color: TOKENS.muted,
									}}
								>
									AUTOMATIONBENCH
								</div>
								<div
									style={{
										fontFamily: "Anton, sans-serif",
										fontSize: 150,
										lineHeight: 1.05,
										color: TOKENS.accentLight,
									}}
								>
									37.8
								</div>
							</div>
						</Pop>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S09 — PRICING (33.37–37.29). Pricing card, full, at 0.8
			    scale. The $0.10 in / $0.50 out is the top of the card. */}
			<Sequence {...F(33.37, 37.29)}>
				<ShotEnter enter="none">
					<Camera
						frames={118}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<img
							src={staticFile("cards/pricing-card.png")}
							style={{
								position: "absolute",
								top: 220,
								left: 108,
								width: 864,
								height: 1024,
								objectFit: "fill",
							}}
							alt="Pricing — $0.10 in / $0.50 out per million tokens"
						/>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S10 — PRICING per task (37.29–43.03). Same card; zoom punch
			    into the per-task half at "fourteen" (0.37 local). The
			    $0.14 counts up 0 -> 0.14 over [0.37, 1.27] on top of a
			    patch hiding the card's printed number. */}
			<Sequence {...F(37.29, 43.03)}>
				<ShotEnter enter="none">
					<Camera
						frames={172}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -10]]}
						yStops={[[0, 0], [1, 8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 220,
								left: 108,
								width: 864,
								height: 1024,
							}}
						>
							<Zoomable at={0.37} dur={0.35} scale={1.5} ox={190} oy={450}>
								<img
									src={staticFile("cards/pricing-card.png")}
									style={{width: 864, height: 1024, objectFit: "fill"}}
									alt="Pricing — $0.14 per task vs Muse Spark $2.39"
								/>
								{/* Patch hiding the card's printed $0.14 (box fill).
								    Card coords x 93-382, y 505-621 -> displayed (0.8x)
								    x 74-306, y 404-497. */}
								<div
									style={{
										position: "absolute",
										left: 74,
										top: 404,
										width: 232,
										height: 93,
										backgroundColor: TOKENS.card,
									}}
								/>
								<CountUp
									value={0.14}
									decimals={2}
									prefix="$"
									top={401}
									left={74}
									startAt={0.37}
									dur={0.9}
									fontSize={88}
									color={TOKENS.accentLight}
								/>
							</Zoomable>
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S11 — ACCESS (43.03–48.03). Access card full width. The
			    muse-ember-1.0 pill is hidden behind a patch until the VO
			    says the model id (3.29 local), then pops in. */}
			<Sequence {...F(43.03, 48.03)}>
				<ShotEnter enter="none">
					<Camera
						frames={150}
						scaleStops={[[0, 1], [1, 1.05]]}
						xStops={[[0, 0], [1, 10]]}
						yStops={[[0, 0], [1, -8]]}
					>
						<div
							style={{
								position: "absolute",
								top: 400,
								left: 0,
								width: 1080,
								height: 700,
							}}
						>
							<img
								src={staticFile("cards/access-card.png")}
								style={{width: 1080, height: 700, objectFit: "fill"}}
								alt="Live today on Muse Code and Meta Model API"
							/>
							<PillPatch at={3.29} />
							<PillPop at={3.29} />
						</div>
					</Camera>
				</ShotEnter>
			</Sequence>

			{/* S12 — REVEAL + CLOSE (48.03–51.96). THE REVEAL: Meta mark
			    scales in, "MUSE EMBER" letters stagger, the quote pops on
			    "Wonder" (0.15 local). End-card holds 1.4s after the VO. */}
			<Sequence {...F(48.03, 51.96)}>
				<ShotEnter enter="none">
					<Camera
						frames={118}
						scaleStops={[[0, 1], [1, 1.04]]}
						xStops={[[0, 0], [1, -8]]}
						yStops={[[0, 0], [1, 6]]}
					>
						<RevealMark top={340} size={480} />
						<Wordmark top={880} at={0.6} />
						<Pop at={0.15} top={1060}>
							<div
								style={{
									fontFamily: "Inter, sans-serif",
									fontWeight: 800,
									fontSize: 54,
									lineHeight: 1.25,
									color: TOKENS.text,
									textAlign: "center",
									maxWidth: 900,
									margin: "0 auto",
								}}
							>
								Wonder plans. Ember handles the volume.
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

// PillPatch: covers the access card's baked muse-ember-1.0 pill (card bg
// #0B0D10) until `at`, then lifts. PillPop: the real pill, popping in at
// `at` (ease-out-back). Both live inside the card container (card coords).
const PillPatch: React.FC<{at: number}> = ({at}) => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = frame / fps;
	const o = interpolate(t, [at, at + 0.1], [1, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
	return (
		<div
			style={{
				position: "absolute",
				left: 65,
				top: 365,
				width: 560,
				height: 110,
				backgroundColor: TOKENS.bg,
				opacity: o,
				pointerEvents: "none",
			}}
		/>
	);
};

const PillPop: React.FC<{at: number}> = ({at}) => {
	const {scale, opacity} = usePop(at);
	return (
		<div
			style={{
				position: "absolute",
				left: 72,
				top: 370,
				width: 548,
				height: 100,
				backgroundColor: TOKENS.accent,
				borderRadius: 50,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: "'JetBrains Mono', monospace",
				fontWeight: 700,
				fontSize: 44,
				letterSpacing: 1,
				color: "#FFFFFF",
				opacity,
				transform: `scale(${scale})`,
				pointerEvents: "none",
			}}
		>
			muse-ember-1.0
		</div>
	);
};
