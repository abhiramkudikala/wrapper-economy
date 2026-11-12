// Sakhi Day 1 VISUALS v2 - labelled-diagram rebuild (clarity-first).
// Abhiram rejected the v1 rebuild stills: he could not understand what the
// images were showing. The fix is CLARITY, not polish.
// Grammar: explainer-video (diagram-first, ELI5, 5-year-old test) applied
// to the womens-health-explainer plum stage.
// Rules for every diagram here:
// - One idea per shot. One diagram, one title, one plain-word meaning.
// - Every part is labelled with a gold label + leader line. If a label is
//   needed to understand the image, the image is not clear enough, so
//   label everything.
// - Flat fills only. No gloss, no marbling, no ghosted double shapes.
// - Numbers are heroes: huge, with a plain-word line saying what the
//   number means.
// - No em dashes in ANY visible string (hyphens/commas only).
// - Static solid plum stage only. No ambient particles (gold dots appear
//   ONLY as labelled messengers, never as decoration).
import React from "react";
import {interpolate, spring, useCurrentFrame} from "remotion";
import {TOKENS} from "./components";

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// ---------------------------------------------------------------- helpers
// Gold small-caps label with a thin leader line to a target point.
// `side` decides which way the text runs from its anchor.
export const LeaderLabel: React.FC<{
	x: number; // label anchor x (frame coords)
	y: number; // label anchor y
	tx: number; // target point x
	ty: number; // target point y
	text: string;
	sub?: string; // plain-word second line, white
	side?: "left" | "right";
	size?: number;
}> = ({x, y, tx, ty, text, sub, side = "left", size = 34}) => {
	const anchor = side === "left" ? "end" : "start";
	return (
		<g>
			<line x1={x} y1={y} x2={tx} y2={ty} stroke={TOKENS.gold} strokeWidth={3} opacity={0.85} />
			<circle cx={tx} cy={ty} r={8} fill={TOKENS.gold} />
			<text
				x={x}
				y={y - 8}
				textAnchor={anchor}
				fill={TOKENS.gold}
				fontFamily="Inter, sans-serif"
				fontWeight={800}
				fontSize={size}
				letterSpacing={3}
			>
				{text}
			</text>
			{sub ? (
				<text
					x={x}
					y={y + 34}
					textAnchor={anchor}
					fill="#FFFFFF"
					fontFamily="Inter, sans-serif"
					fontWeight={600}
					fontSize={size - 6}
					letterSpacing={1}
				>
					{sub}
				</text>
			) : null}
		</g>
	);
};

// Big centred diagram title (HTML, below the caption band).
export const DiagramTitle: React.FC<{
	text: string;
	highlight?: string; // word rendered in pink
	top?: number;
	size?: number;
}> = ({text, highlight, top = 430, size = 66}) => {
	if (!highlight) {
		return (
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top,
					textAlign: "center",
					color: "#FFFFFF",
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: size,
					letterSpacing: 1,
					lineHeight: 1.15,
					padding: "0 60px",
				}}
			>
				{text}
			</div>
		);
	}
	const parts = text.split(highlight);
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				textAlign: "center",
				color: "#FFFFFF",
				fontFamily: "Inter, sans-serif",
				fontWeight: 800,
				fontSize: size,
				letterSpacing: 1,
				lineHeight: 1.15,
				padding: "0 60px",
			}}
		>
			{parts[0]}
			<span style={{color: TOKENS.pink}}>{highlight}</span>
			{parts[1]}
		</div>
	);
};

// Plain-word line under a title or number (HTML, centred).
export const PlainLine: React.FC<{text: string; top: number; size?: number}> = ({
	text,
	top,
	size = 42,
}) => (
	<div
		style={{
			position: "absolute",
			left: 0,
			right: 0,
			top,
			textAlign: "center",
			color: "#D8D8E0",
			fontFamily: "Inter, sans-serif",
			fontWeight: 600,
			fontSize: size,
			letterSpacing: 0.5,
			lineHeight: 1.3,
			padding: "0 80px",
		}}
	>
		{text}
	</div>
);

// ---------------------------------------------------------------- LabelledUterus
// ONE flat cross-section diagram. The muscle wall is a thick ring, the
// cavity is dark, the lining is a clearly different colour band hugging the
// inner wall. Every part is labelled. No gloss, no marbling, no ghosting.
// `peel` detaches the lining band and sheds fragments downwards.
export const LabelledUterus: React.FC<{
	squeeze?: number; // 0..1 clench (width narrows)
	peel?: number; // 0..1 lining detaching
	showLabels?: boolean;
	cx?: number; // centre x of the organ on the frame
	cy?: number; // centre y of the organ on the frame
	scale?: number;
}> = ({squeeze = 0, peel = 0, showLabels = true, cx = 540, cy = 1050, scale = 1}) => {
	// Organ drawn in a 640x640 local box, centred at (cx, cy).
	const W = 640 * scale;
	const H = 640 * scale;
	const left = cx - W / 2;
	const top = cy - H / 2;
	const sx = 1 - 0.08 * squeeze;
	const sy = 1 + 0.04 * squeeze;
	const bandOp = 0.95 * (1 - peel * 0.3);
	const fragOp = peel <= 0.02 ? 0 : Math.min(1, peel * 4) * (1 - clamp01((peel - 0.75) / 0.25));
	return (
		<div style={{position: "absolute", left, top, width: W, height: H}}>
			<svg width={W} height={H} viewBox="0 0 640 640">
				{/* fallopian tubes + ovaries */}
				<g stroke="#A83A5E" strokeWidth={20} strokeLinecap="round" fill="none">
					<path d="M214,205 C168,200 128,210 98,232" />
					<path d="M426,205 C472,200 512,210 542,232" />
				</g>
				<ellipse cx="94" cy="266" rx="19" ry="27" fill="#A83A5E" />
				<ellipse cx="546" cy="266" rx="19" ry="27" fill="#A83A5E" />
				{/* body: ONE flat fill, dark outline. Squeeze narrows it. */}
				<g transform={`translate(320 340) scale(${sx} ${sy}) translate(-320 -340)`}>
					<path
						d="M320,150 C225,150 190,205 196,295 C201,375 235,465 280,525 L360,525 C405,465 439,375 444,295 C450,205 415,150 320,150 Z"
						fill="#C94B6B"
						stroke="#9E2F52"
						strokeWidth={6}
					/>
					{/* cavity: dark interior */}
					<path
						d="M320,215 C250,215 225,275 230,340 C234,405 260,470 295,510 L345,510 C380,470 406,405 410,340 C415,275 390,215 320,215 Z"
						fill="#2A0A1A"
					/>
					{/* lining: a band hugging the inner wall, clearly a
					    different colour from the wall. Peels down as it sheds. */}
					<g opacity={bandOp} transform={`translate(0 ${peel * 55})`}>
						<path
							d="M320,240 C262,240 240,290 244,340 C247,395 268,455 298,490 L342,490 C372,455 393,395 396,340 C400,290 378,240 320,240 Z"
							fill="none"
							stroke="#F2B8D4"
							strokeWidth={46}
						/>
						{/* torn inner edge: small bumps along the inner edge so
						    the band reads as a layer, not a solid oval */}
						<g fill="#F2B8D4" opacity={0.9}>
							{[
								[283, 300], [278, 350], [290, 400], [310, 445],
								[357, 300], [362, 350], [350, 400], [330, 445],
							].map(([x, y], i) => (
								<circle key={i} cx={x} cy={y} r={10} />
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
					{/* cervix: the opening at the bottom */}
					<path d="M288,522 L352,522 L342,595 L298,595 Z" fill="#9E2F52" />
				</g>
			</svg>
			{/* labels, in frame coords via an overlay svg */}
			{showLabels ? (
				<svg
					width="1080"
					height="1920"
					viewBox="0 0 1080 1920"
					style={{position: "absolute", left: -left, top: -top, overflow: "visible"}}
				>
					{/* anchors sit in the free zones left/right of the organ so
					    the text never clips off the frame edge */}
					<LeaderLabel x={cx - 150} y={cy - 170} tx={cx - 125 * scale} ty={cy - 25 * scale} text="MUSCLE WALL" sub="the uterus itself" side="left" size={30} />
					<LeaderLabel x={cx + 150} y={cy - 170} tx={cx + 75 * scale} ty={cy + 20 * scale} text="LINING" sub="the layer that sheds" side="right" size={30} />
					<LeaderLabel x={cx + 150} y={cy + 370} tx={cx} ty={cy + 240 * scale} text="OPENING" sub="where it leaves" side="right" size={30} />
				</svg>
			) : null}
		</div>
	);
};

// ---------------------------------------------------------------- FistDiagram
// The analogy as one literal object: a flat fist that closes and opens on
// the squeeze cycle. Title + plain-word subtitle do the teaching.
export const FistDiagram: React.FC<{squeeze?: number}> = ({squeeze = 0}) => {
	// Short knuckle bumps on a compact palm: a CLOSED fist, not an open
	// hand (long fingers read as an open palm). As it squeezes, the
	// knuckles sink into the palm and the palm compresses.
	const close = squeeze * 26;
	const palmSx = 1 + 0.04 * squeeze;
	const palmSy = 1 - 0.07 * squeeze;
	return (
		<div style={{position: "absolute", inset: 0}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{/* inward arrows, appear as the fist closes */}
				<g opacity={0.25 + 0.75 * squeeze}>
					<path d="M330,1000 L392,968 L392,1032 Z" fill={TOKENS.gold} />
					<path d="M750,1000 L688,968 L688,1032 Z" fill={TOKENS.gold} />
				</g>
				<g transform={`translate(540 1010) scale(${palmSx} ${palmSy}) translate(-540 -1010)`}>
					{/* palm: the closed fist mass */}
					<rect x={392} y={860} width={296} height={300} rx={80} fill="#C94B6B" stroke="#9E2F52" strokeWidth={6} />
					{/* thumb wrapped diagonally across the front */}
					<rect x={398} y={1005} width={272} height={64} rx={32} fill="#D05090" stroke="#9E2F52" strokeWidth={5} transform="rotate(-20 534 1037)" />
				</g>
				{/* knuckles: four short curled-finger bumps on top of the palm.
				    They sink down into the palm as the fist closes. */}
				{[408, 478, 548, 618].map((x, i) => (
					<rect key={i} x={x} y={800 + close} width={62} height={76} rx={30} fill="#D05090" stroke="#9E2F52" strokeWidth={5} />
				))}
				{[439, 509, 579, 649].map((x, i) => (
					<circle key={i} cx={x} cy={816 + close} r={10} fill="#F2A0C4" opacity={0.9} />
				))}
				{/* wrist */}
				<rect x={440} y={1160} width={200} height={120} rx={30} fill="#C94B6B" stroke="#9E2F52" strokeWidth={6} />
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- MessengerDots
// The messengers as THREE big labelled gold dots with arrows pointing at
// the uterus. They travel down toward it. No ambient particles.
export const MessengerDots: React.FC<{progress?: number}> = ({progress = 0}) => {
	// Dots start high and travel down toward the uterus top (y ~ 1180).
	const y = 700 + progress * 380;
	const dots = [
		{x: 420, r: 46},
		{x: 540, r: 56},
		{x: 660, r: 46},
	];
	return (
		<div style={{position: "absolute", inset: 0}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{/* arrows from the dots down to the uterus; the chevron sits
				    below the dots so it is never hidden behind them */}
				<g stroke={TOKENS.gold} strokeWidth={5} fill="none" opacity={0.9}>
					<path d="M540,820 L540,1150" strokeDasharray="14 12" />
					<path d="M540,1168 L515,1138 M540,1168 L565,1138" strokeWidth={6} />
				</g>
				{dots.map((d, i) => (
					<g key={i}>
						<circle cx={d.x} cy={y} r={d.r} fill={TOKENS.gold} opacity={0.95} />
						<circle cx={d.x} cy={y} r={d.r + 14} fill="none" stroke={TOKENS.gold} strokeWidth={3} opacity={0.5} />
					</g>
				))}
				{/* labels */}
				<text x={540} y={600} textAnchor="middle" fill={TOKENS.gold} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={44} letterSpacing={4}>
					PROSTAGLANDINS
				</text>
				<text x={540} y={655} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={36}>
					the messengers that tell it to squeeze
				</text>
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- FlowTube
// ONE horizontal blood vessel, left to right. Red cells flow through it.
// `pinch` 0..1 narrows the middle to a point; cells dam above it and the
// far side empties. Labels say exactly what is happening.
export const FlowTube: React.FC<{
	pinch?: number; // 0 open .. 1 pinched shut
	flowT?: number; // global seconds, drives cell flow
	top?: number; // tube centre y
}> = ({pinch = 0, flowT = 0, top = 1000}) => {
	const H = 110; // tube height when open
	const half = H / 2;
	const yTop = top - half;
	const yBot = top + half;
	// Top edge dips down and bottom edge rises up at x=540 as pinch grows.
	// Power curve so the narrowing reads clearly even mid-shot.
	const dip = Math.pow(pinch, 1.15) * (half - 3);
	const tubePath = `M120,${yTop} L960,${yTop} L960,${yBot} L120,${yBot} Z`;
	// Draw the pinched tube as one path with curved edges meeting at centre.
	// A quadratic control point only moves the curve HALF its offset at the
	// midpoint, so the control dip is doubled to get the real waist.
	const pinchedPath = `M120,${yTop} Q540,${yTop + dip * 2} 960,${yTop} L960,${yBot} Q540,${yBot - dip * 2} 120,${yBot} Z`;
	// Red cells flowing left to right.
	const cells = Array.from({length: 12}, (_, i) => {
		const speed = 130 + (i % 4) * 30;
		const phase = (i * 67) % 840;
		const rawX = 140 + ((flowT * speed + phase) % 820);
		// Dam: cells cannot pass x=540 once pinched past half.
		let x = rawX;
		let op = 0.95;
		if (pinch > 0.4 && rawX > 520) {
			// pile up just left of the pinch
			x = 500 - ((i * 37) % 4) * 34;
			op = 0.95;
		}
		if (pinch > 0.4 && rawX > 560 && i % 3 === 0) {
			// a few stragglers already past, fading out
			op = 0.25;
		}
		const lane = ((i * 29) % 50) - 25;
		return {x, y: top + lane * 0.7, r: 17 + (i % 3) * 3, op};
	});
	return (
		<div style={{position: "absolute", inset: 0}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				{/* the vessel */}
				<path d={pinch > 0.02 ? pinchedPath : tubePath} fill="#8E1F3C" stroke="#C94B6B" strokeWidth={5} />
				<path d={pinch > 0.02 ? pinchedPath : tubePath} fill="none" stroke="#F28BB8" strokeWidth={3} opacity={0.4} />
				{/* cells */}
				{cells.map((c, i) => (
					<g key={i} opacity={c.op}>
						<ellipse cx={c.x} cy={c.y} rx={c.r} ry={c.r * 0.7} fill="#E23A4E" stroke="#8E1F3C" strokeWidth={3} />
						<ellipse cx={c.x} cy={c.y} rx={c.r * 0.42} ry={c.r * 0.28} fill="#B01E32" opacity={0.8} />
					</g>
				))}
				{/* pinch marker: only once it is actually shut (pinch > 0.85),
				    so the mid-narrowing shot never claims "shut" early */}
				{pinch > 0.85 ? (
					<g>
						<circle cx={540} cy={top} r={12} fill={TOKENS.gold} />
						<text x={540} y={yTop - 100} textAnchor="middle" fill={TOKENS.gold} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={40} letterSpacing={3}>
							PINCHED SHUT
						</text>
					</g>
				) : null}
				{/* flow label */}
				<text x={140} y={yTop - 30} fill={TOKENS.gold} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={36} letterSpacing={3}>
					BLOOD FLOW
				</text>
				{pinch > 0.85 ? (
					<>
						<text x={300} y={yBot + 90} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={34}>
							blood piles up
						</text>
						<text x={820} y={yBot + 90} textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontWeight={600} fontSize={34}>
							nothing gets through
						</text>
					</>
				) : null}
			</svg>
		</div>
	);
};

// ---------------------------------------------------------------- NumberHero
// The number IS the visual: enormous, with a plain-word line saying what
// it means. Pops with a spring on `popFrame` (global frame).
export const NumberHero: React.FC<{
	number: string;
	unit?: string;
	meaning: string;
	popFrame: number;
	top?: number;
	colour?: string;
}> = ({number, unit, meaning, popFrame, top = 620, colour = "#FFFFFF"}) => {
	const frame = useCurrentFrame();
	const local = frame - popFrame;
	if (local < 0) return null;
	const scale = spring({frame: local, fps: 30, config: {damping: 15, stiffness: 300}});
	const opacity = interpolate(local, [0, 4], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
	return (
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				opacity,
				scale: String(scale),
			}}
		>
			<div
				style={{
					color: colour,
					fontFamily: "Inter, sans-serif",
					fontWeight: 800,
					fontSize: 300,
					lineHeight: 1,
					letterSpacing: -4,
					textShadow: "0 0 60px rgba(233,185,73,0.35)",
				}}
			>
				{number}
				{unit ? (
					<span style={{fontSize: 110, letterSpacing: 0, color: TOKENS.gold}}> {unit}</span>
				) : null}
			</div>
			<div
				style={{
					marginTop: 30,
					color: "#FFFFFF",
					fontFamily: "Inter, sans-serif",
					fontWeight: 700,
					fontSize: 46,
					lineHeight: 1.3,
					textAlign: "center",
					padding: "0 70px",
				}}
			>
				{meaning}
			</div>
		</div>
	);
};

// ---------------------------------------------------------------- HandPress
// One simple flat hand pressing on the belly: palm + four fingers together
// + thumb. An icon, not a render. Placed over the silhouette belly.
export const HandPress: React.FC<{press?: number}> = ({press = 0}) => {
	const sink = press * 14;
	return (
		<div style={{position: "absolute", inset: 0}}>
			<svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: "absolute", inset: 0}}>
				<g transform={`translate(0 ${sink})`}>
					{/* four fingers together */}
					{[470, 520, 570, 620].map((x, i) => (
						<rect key={i} x={x} y={930} width={44} height={150} rx={22} fill="#E9B949" stroke="#B98A1F" strokeWidth={4} />
					))}
					{/* palm */}
					<rect x={458} y={1060} width={220} height={190} rx={55} fill="#E9B949" stroke="#B98A1F" strokeWidth={4} />
					{/* thumb */}
					<rect x={430} y={1100} width={90} height={150} rx={45} fill="#E9B949" stroke="#B98A1F" strokeWidth={4} transform="rotate(-28 475 1175)" />
					{/* wrist */}
					<rect x={490} y={1240} width={150} height={120} rx={30} fill="#E9B949" stroke="#B98A1F" strokeWidth={4} />
				</g>
			</svg>
		</div>
	);
};
