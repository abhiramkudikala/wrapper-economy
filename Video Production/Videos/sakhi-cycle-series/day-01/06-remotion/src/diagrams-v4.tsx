// Sakhi Day 1 VISUALS v4 - polished stylised uterus, built from scratch.
// Abhiram's feedback on v3 (17:07 IST Nov 11): the LABELLING was good
// (keep it), but the VISUAL of the uterus was not good. "Use better
// visualization skills and make better components for explaining stuff."
// The v3 Blaus render is accurate but reads as a gritty textbook plate:
// the cross-section texture is raw and messy, the tubes look worm-like,
// the colours are harsh, and the whole thing feels clinical, not like a
// premium explainer visual.
//
// ROUTE: (b) BUILD a polished stylised component in Remotion from scratch.
// Route (a) was evaluated first: the cleanest CC source is Servier Medical
// Art (smart.servier.com, CC BY) - a clean flat vector diagram of the
// whole female reproductive system. It is tidy but it is still a textbook
// diagram (flat fills, no depth, wrong look for a premium explainer), and
// it would need cropping + recolouring. No clean glossy 3D cross-section
// exists in CC sources besides Blaus (gritty). So the organ is BUILT:
// a Kurzgesagt / she.explained-style stylised uterus with proper radial
// gradients (soft 3D volume), a specular gloss on the dome, a soft drop
// shadow, tapered gradient tubes with a top highlight, gradient ovaries,
// and a layered cross-section (rose muscle wall, luminous pink lining,
// dark cavity with a warm inner glow). This is NOT flat SVG: every surface
// has a gradient, a highlight, or a shadow. Same props as RealUterus /
// LabelledUterus, so it is a drop-in replacement. Same label text,
// positions, and style as v3 (the labelling was good).
// Credit: none needed - the organ is original code-drawn artwork.
// No em dashes in ANY visible string.
import React from "react";
import {TOKENS} from "./components";
import {LeaderLabel} from "./diagrams-v2";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// ---------------------------------------------------------------- PolishedUterus
// A premium-explainer uterus: stylised but instantly recognisable, soft
// depth and shading, smooth clean form, gentle gradients, no gritty
// texture, no worm-like tubes, colours from the house palette sitting
// comfortably on the plum stage. `squeeze` narrows the muscle body
// (the tubes stay put, as in v2). `peel` detaches the lining band and
// sheds fragments downwards (S06), same mechanism as v2.
export const PolishedUterus: React.FC<{
	squeeze?: number; // 0..1 clench (width narrows)
	peel?: number; // 0..1 lining detaching
	showLabels?: boolean;
	cx?: number; // centre x of the organ on the frame
	cy?: number; // centre y of the organ on the frame
	scale?: number;
}> = ({squeeze = 0, peel = 0, showLabels = true, cx = 540, cy = 1050, scale = 1}) => {
	// Organ drawn in a 640x640 local box, centred at (cx, cy) - same
	// geometry as the v2 LabelledUterus, so label anchors and shot
	// scales carry over.
	const W = 640 * scale;
	const H = 640 * scale;
	const left = cx - W / 2;
	const top = cy - H / 2;
	const sx = 1 - 0.08 * squeeze;
	const sy = 1 + 0.04 * squeeze;
	// Squeeze deepens the wall colour and dims the gloss slightly.
	const bright = 1 - 0.06 * squeeze;
	const sat = 1 + 0.1 * squeeze;
	const bandOp = 0.95 * (1 - peel * 0.3);
	const fragOp = peel <= 0.02 ? 0 : Math.min(1, peel * 4) * (1 - clamp01((peel - 0.75) / 0.25));
	return (
		<div
			style={{
				position: "absolute",
				left,
				top,
				width: W,
				height: H,
				filter: `brightness(${bright}) saturate(${sat})`,
			}}
		>
			<svg width={W} height={H} viewBox="0 0 640 640">
				<defs>
					{/* Muscle wall: radial, light rose at the upper-left
					    highlight, deep rose at the edges - soft 3D volume. */}
					<radialGradient id="v4-wall" cx="42%" cy="28%" r="78%">
						<stop offset="0%" stopColor="#E86BA6" />
						<stop offset="35%" stopColor="#D05090" />
						<stop offset="68%" stopColor="#B03070" />
						<stop offset="100%" stopColor="#7A1F45" />
					</radialGradient>
					{/* Lining: soft luminous pink, light at the top. */}
					<linearGradient id="v4-lining" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#FCE7F1" />
						<stop offset="55%" stopColor="#F2B8D4" />
						<stop offset="100%" stopColor="#E87AA8" />
					</linearGradient>
					{/* Cavity: dark space with a warm centre, melting into
					    the plum stage at the edges. */}
					<radialGradient id="v4-cavity" cx="50%" cy="42%" r="68%">
						<stop offset="0%" stopColor="#4A1226" />
						<stop offset="70%" stopColor="#2A0A1A" />
						<stop offset="100%" stopColor="#1D0D17" />
					</radialGradient>
					{/* Tubes: light on top, deep below - roundness. */}
					<linearGradient id="v4-tube" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#D05090" />
						<stop offset="100%" stopColor="#8E2A4E" />
					</linearGradient>
					{/* Ovary: soft radial, light upper-left. */}
					<radialGradient id="v4-ovary" cx="40%" cy="32%" r="72%">
						<stop offset="0%" stopColor="#E86BA6" />
						<stop offset="60%" stopColor="#C94B6B" />
						<stop offset="100%" stopColor="#8E2A4E" />
					</radialGradient>
					{/* Cervix: rose fading to deep maroon. */}
					<linearGradient id="v4-cervix" x1="0" y1="0" x2="0" y2="1">
						<stop offset="0%" stopColor="#B03070" />
						<stop offset="100%" stopColor="#6E1428" />
					</linearGradient>
					<filter id="v4-blur6" x="-40%" y="-40%" width="180%" height="180%">
						<feGaussianBlur stdDeviation="6" />
					</filter>
					<filter id="v4-blur12" x="-40%" y="-40%" width="180%" height="180%">
						<feGaussianBlur stdDeviation="12" />
					</filter>
					<filter id="v4-blur18" x="-60%" y="-60%" width="220%" height="220%">
						<feGaussianBlur stdDeviation="18" />
					</filter>
				</defs>

				{/* soft drop shadow under the organ, lifting it off the stage */}
				<ellipse cx="320" cy="602" rx="205" ry="26" fill="#000000" opacity="0.45" filter="url(#v4-blur18)" />

				{/* fallopian tubes: smooth tapered curves sweeping out and
				    slightly up from the cornua, ending near the ovaries.
				    Starts tucked INSIDE the body edge so no gap opens when
				    the body narrows on a squeeze. */}
				<g stroke="url(#v4-tube)" strokeWidth={22} strokeLinecap="round" fill="none">
					<path d="M232,208 C188,196 146,198 116,222 C102,233 94,246 90,260" />
					<path d="M408,208 C452,196 494,198 524,222 C538,233 546,246 550,260" />
				</g>
				{/* top highlight on each tube: the gloss that makes it round */}
				<g stroke="#F2A0C4" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.55}>
					<path d="M228,200 C186,189 148,191 120,213" />
					<path d="M412,200 C454,189 492,191 520,213" />
				</g>
				{/* fimbriae: a few soft fronds fanning from each tube end */}
				<g stroke="#D05090" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.75}>
					<path d="M90,260 C82,268 76,278 74,288" />
					<path d="M90,260 C84,272 82,282 84,292" />
					<path d="M550,260 C558,268 564,278 566,288" />
					<path d="M550,260 C556,272 558,282 556,292" />
				</g>

				{/* ovaries: small almond ovals with a soft highlight */}
				<g>
					<ellipse cx="92" cy="296" rx="20" ry="30" fill="url(#v4-ovary)" transform="rotate(-14 92 296)" />
					<ellipse cx="86" cy="284" rx="6" ry="10" fill="#FFFFFF" opacity="0.28" transform="rotate(-14 86 284)" />
					<ellipse cx="548" cy="296" rx="20" ry="30" fill="url(#v4-ovary)" transform="rotate(14 548 296)" />
					<ellipse cx="554" cy="284" rx="6" ry="10" fill="#FFFFFF" opacity="0.28" transform="rotate(14 554 284)" />
				</g>

				{/* the muscle body: squeeze narrows it, height grows slightly */}
				<g transform={`translate(320 340) scale(${sx} ${sy}) translate(-320 -340)`}>
					{/* body: pear shape, radial gradient for soft volume */}
					<path
						d="M320,150 C225,150 190,205 196,295 C201,375 235,465 280,525 L360,525 C405,465 439,375 444,295 C450,205 415,150 320,150 Z"
						fill="url(#v4-wall)"
					/>
					{/* rim light: a soft bright edge along the upper-left dome */}
					<path
						d="M320,150 C262,150 218,178 202,238"
						fill="none"
						stroke="#FFFFFF"
						strokeWidth={5}
						strokeLinecap="round"
						opacity={0.32}
						filter="url(#v4-blur6)"
					/>
					{/* specular gloss on the dome */}
					<ellipse cx="282" cy="202" rx="88" ry="40" fill="#FFFFFF" opacity={0.16} filter="url(#v4-blur12)" transform="rotate(-18 282 202)" />
					{/* warm shade grounding the bottom of the body */}
					<ellipse cx="320" cy="482" rx="105" ry="38" fill="#6E1428" opacity={0.28} filter="url(#v4-blur12)" />

					{/* cavity: dark interior with a warm inner glow at the base */}
					<path
						d="M320,215 C250,215 225,275 230,340 C234,405 260,470 295,510 L345,510 C380,470 406,405 410,340 C415,275 390,215 320,215 Z"
						fill="url(#v4-cavity)"
					/>
					<ellipse cx="320" cy="472" rx="42" ry="16" fill="#E86BA6" opacity={0.14} filter="url(#v4-blur12)" />

					{/* lining: a luminous band hugging the inner wall, with a
					    soft glow behind it. Peels down as it sheds. */}
					<g opacity={bandOp} transform={`translate(0 ${peel * 55})`}>
						<path
							d="M320,240 C262,240 240,290 244,340 C247,395 268,455 298,490 L342,490 C372,455 393,395 396,340 C400,290 378,240 320,240 Z"
							fill="none"
							stroke="#F2B8D4"
							strokeWidth={62}
							opacity={0.3}
							filter="url(#v4-blur6)"
						/>
						<path
							d="M320,240 C262,240 240,290 244,340 C247,395 268,455 298,490 L342,490 C372,455 393,395 396,340 C400,290 378,240 320,240 Z"
							fill="none"
							stroke="url(#v4-lining)"
							strokeWidth={46}
						/>
						{/* soft inner edge: a few small bumps so the band
						    reads as a layer, not a solid oval. Kept small
						    and soft (the v2 "teeth" read as a mouth). */}
						<g fill="#F2B8D4" opacity={0.65}>
							{[
								[283, 300], [278, 350], [290, 400],
								[357, 300], [362, 350], [350, 400],
							].map(([x, y], i) => (
								<circle key={i} cx={x} cy={y} r={8} />
							))}
						</g>
					</g>

					{/* shed fragments drifting down out of the opening */}
					{[
						{x: 295, y0: 470, dy: 110, r: 14},
						{x: 330, y0: 490, dy: 150, r: 11},
						{x: 312, y0: 510, dy: 180, r: 9},
					].map((f, i) => (
						<ellipse
							key={i}
							cx={f.x}
							cy={f.y0 + peel * f.dy}
							rx={f.r}
							ry={f.r * 1.4}
							fill="#FCE7F1"
							stroke={TOKENS.gold}
							strokeWidth={3}
							opacity={fragOp}
						/>
					))}

					{/* cervix: the opening at the bottom, tapered channel */}
					<path d="M288,522 L352,522 L342,595 L298,595 Z" fill="url(#v4-cervix)" />
					{/* the canal: a subtle dark slit down the middle */}
					<line x1="320" y1="530" x2="320" y2="586" stroke="#4A0E20" strokeWidth={4} strokeLinecap="round" opacity={0.55} />
					{/* left-edge highlight on the cervix */}
					<line x1="293" y1="530" x2="300" y2="588" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.18} />
				</g>
			</svg>
			{/* labels, in frame coords via an overlay svg - same text,
			    positions, and style as v3 (the labelling was good). */}
			{showLabels ? (
				<svg
					width="1080"
					height="1920"
					viewBox="0 0 1080 1920"
					style={{position: "absolute", left: -left, top: -top, overflow: "visible"}}
				>
					<LeaderLabel x={cx - 150} y={cy - 170} tx={cx - 125 * scale} ty={cy - 25 * scale} text="MUSCLE WALL" sub="the uterus itself" side="left" size={30} />
					<LeaderLabel x={cx + 150} y={cy - 170} tx={cx + 75 * scale} ty={cy + 20 * scale} text="LINING" sub="the layer that sheds" side="right" size={30} />
					<LeaderLabel x={cx + 150} y={cy + 370} tx={cx} ty={cy + 240 * scale} text="OPENING" sub="where it leaves" side="right" size={30} />
				</svg>
			) : null}
		</div>
	);
};

// ---------------------------------------------------------------- SqueezeVisualV4
// S05: the squeeze as a MUSCLE CONTRACTING. The polished uterus, large,
// with a gold pressure ring that closes in as it squeezes and four arrows
// converging ON the uterus. The title keeps the fist analogy in words
// ("LIKE A FIST"); the visual shows the muscle itself.
export const SqueezeVisualV4: React.FC<{squeeze?: number}> = ({squeeze = 0}) => {
	// Ring closes in as the squeeze grows.
	const ringRx = 430 - 70 * squeeze;
	const ringRy = 300 - 50 * squeeze;
	const ringOp = 0.35 + 0.65 * squeeze;
	return (
		<div style={{position: "absolute", inset: 0}}>
			{/* pressure ring around the uterus */}
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				<ellipse
					cx="540"
					cy="1080"
					rx={ringRx}
					ry={ringRy}
					fill="none"
					stroke={TOKENS.gold}
					strokeWidth={6}
					opacity={ringOp}
					strokeDasharray="18 14"
				/>
				<ellipse
					cx="540"
					cy="1080"
					rx={ringRx + 34}
					ry={ringRy + 34}
					fill="none"
					stroke={TOKENS.gold}
					strokeWidth={3}
					opacity={ringOp * 0.45}
				/>
				{/* inward arrows, all four converge ON the uterus (a squeeze) */}
				<g opacity={0.3 + 0.7 * squeeze}>
					<path d="M178,1080 L110,1040 L110,1120 Z" fill={TOKENS.gold} />
					<path d="M902,1080 L970,1040 L970,1120 Z" fill={TOKENS.gold} />
					<path d="M540,708 L500,640 L580,640 Z" fill={TOKENS.gold} />
					<path d="M540,1452 L500,1520 L580,1520 Z" fill={TOKENS.gold} />
				</g>
			</svg>
			{/* the polished uterus, large, squeezing hard */}
			<PolishedUterus squeeze={squeeze} showLabels={false} cx={540} cy={1080} scale={0.95} />
		</div>
	);
};
