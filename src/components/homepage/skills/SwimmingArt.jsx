import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";

import "./swimming.css";

const buildWavePath = (startX, endX, baseY, halfLen, amp) => {
	const firstCtrlX = startX + halfLen / 2;
	const firstEndX = startX + halfLen;
	let d = `M ${startX} ${baseY} Q ${firstCtrlX} ${baseY + amp}, ${firstEndX} ${baseY}`;

	for (let x = firstEndX + halfLen; x <= endX; x += halfLen) {
		d += ` T ${x} ${baseY}`;
	}

	return d;
};

const BACK_WAVE_LINE = buildWavePath(-192, 576, 56, 24, -4.5);
const BACK_WAVE_FILL = `${BACK_WAVE_LINE} L 576 116 L -192 116 Z`;

const FRONT_WAVE_LINE = buildWavePath(-192, 576, 64, 16, 4.4);
const FRONT_WAVE_FILL = `${FRONT_WAVE_LINE} L 576 116 L -192 116 Z`;

const LANE_BUOYS = Array.from({ length: 32 }, (_, i) => ({
	x: -192 + i * 24,
	teal: i % 2 === 0,
}));

const SHIMMER_TILES = Array.from({ length: 12 }, (_, i) => -192 + i * 64);

const SwimmingArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMax meet"
		className="skill-art-svg skill-anim-swimming"
		aria-hidden="true"
	>
		<defs>
			<linearGradient id="swim-sky-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.18" />
				<stop offset="48%" stopColor="#e0f2fe" stopOpacity="0.45" />
				<stop offset="66%" stopColor="#ccfbf1" stopOpacity="0.72" />
				<stop offset="100%" stopColor="#99f6e4" stopOpacity="0.88" />
			</linearGradient>

			<radialGradient id="swim-sun-halo-grad" cx="50%" cy="50%" r="50%">
				<stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
				<stop offset="48%" stopColor="#fef3c7" stopOpacity="0.48" />
				<stop offset="100%" stopColor="#fef3c7" stopOpacity="0" />
			</radialGradient>

			<linearGradient id="swim-wave-back-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#99f6e4" stopOpacity="0.86" />
				<stop offset="55%" stopColor="#5eead4" stopOpacity="0.78" />
				<stop offset="100%" stopColor="#2dd4bf" stopOpacity="0.8" />
			</linearGradient>

			<linearGradient id="swim-wave-front-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#5eead4" stopOpacity="0.88" />
				<stop offset="48%" stopColor="#2dd4bf" stopOpacity="0.9" />
				<stop offset="100%" stopColor="#0f766e" stopOpacity="0.92" />
			</linearGradient>
		</defs>

		{/* Full-bleed soft sky & pool backdrop (extends edge-to-edge across all viewports) */}
		<rect
			x="-160"
			y="-40"
			width="580"
			height="156"
			fill="url(#swim-sky-grad)"
		/>

		{/* Cheerful sunshine halo & gentle sparkles */}
		<g className="swim-sun-glow">
			<circle cx="34" cy="21" r="24" fill="url(#swim-sun-halo-grad)" />
			<circle cx="34" cy="21" r="10.2" fill="#fef3c7" opacity="0.92" />
			<circle cx="34" cy="21" r="5.6" fill="#fde68a" opacity="0.82" />
		</g>

		<g
			className="swim-sun-rays"
			stroke="#fde68a"
			strokeWidth="1.5"
			strokeLinecap="round"
		>
			<line x1="34" y1="5.5" x2="34" y2="8.4" />
			<line x1="34" y1="33.6" x2="34" y2="36.5" />
			<line x1="18.5" y1="21" x2="21.4" y2="21" />
			<line x1="46.6" y1="21" x2="49.5" y2="21" />
			<line x1="23" y1="10" x2="25.1" y2="12.1" />
			<line x1="42.9" y1="29.9" x2="45" y2="32" />
			<line x1="45" y1="10" x2="42.9" y2="12.1" />
			<line x1="25.1" y1="29.9" x2="23" y2="32" />
		</g>

		<path
			className="swim-sparkle swim-sparkle-1"
			d="M 60 14.5 L 61 11.8 L 62 14.5 L 64.7 15.5 L 62 16.5 L 61 19.2 L 60 16.5 L 57.3 15.5 Z"
			fill="#fde68a"
		/>
		<path
			className="swim-sparkle swim-sparkle-2"
			d="M 224 19.5 L 225.1 16.4 L 226.2 19.5 L 229.3 20.6 L 226.2 21.7 L 225.1 24.8 L 224 21.7 L 220.9 20.6 Z"
			fill="#5eead4"
		/>
		<path
			className="swim-sparkle swim-sparkle-3"
			d="M 190 12.2 L 190.7 10.2 L 191.4 12.2 L 193.4 12.9 L 191.4 13.6 L 190.7 15.6 L 190 13.6 L 188 12.9 Z"
			fill="#fde68a"
		/>

		{/* Subtle pool lane rope & floating buoys across the wide pool */}
		<g className="swim-buoys-bob">
			<g className="swim-buoys-track">
				<line
					x1="-192"
					y1="49.5"
					x2="576"
					y2="49.5"
					stroke="#99f6e4"
					strokeWidth="1.4"
					opacity="0.85"
				/>
				{LANE_BUOYS.map(({ x, teal }) => (
					<g key={x}>
						<rect
							x={x - (teal ? 4.8 : 4.2)}
							y={teal ? 47.2 : 47.5}
							width={teal ? 9.6 : 8.4}
							height={teal ? 4.6 : 4}
							rx={teal ? 2.3 : 2}
							fill={teal ? "#5eead4" : "#ffffff"}
							stroke={teal ? "#0f766e" : "#0d9488"}
							strokeWidth="0.95"
							opacity={teal ? 0.72 : 0.78}
						/>
						<line
							x1={x - 2.2}
							y1="48.5"
							x2={x + 1.6}
							y2="48.5"
							stroke="#ffffff"
							strokeWidth="0.9"
							strokeLinecap="round"
							opacity={teal ? 0.65 : 0.4}
						/>
					</g>
				))}
			</g>
		</g>

		{/* Back water wave (endless parallax scrolling on hover/focus) */}
		<g className="swim-wave-back-bob">
			<g className="swim-wave-back">
				<path d={BACK_WAVE_FILL} fill="url(#swim-wave-back-grad)" />
				<path
					d={BACK_WAVE_LINE}
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Chibi Stanley & kick splashes (centered around x ≈ 130 at rest) */}
		<g transform="translate(72, 6)">
			<g className="swim-swimmer-glide">
				{/* Trailing water wake ripples behind kicking feet */}
				<g
					className="swim-wake"
					fill="none"
					strokeLinecap="round"
				>
					<path
						d="M 16 53.5 Q 8 51.5 1 53.5"
						stroke="#e0f2fe"
						strokeWidth="1.7"
					/>
					<path
						d="M 11 57.5 Q 2 55.8 -6 57.8"
						stroke="#ccfbf1"
						strokeWidth="1.5"
					/>
				</g>

				{/* Kick splash droplets & arcs near the feet */}
				<g className="swim-splashes">
					<g className="swim-splash-arc">
						<path
							d="M 20 45 L 15.5 40.5 M 25.5 42.5 L 23.5 37"
							fill="none"
							stroke="#38bdf8"
							strokeWidth="1.7"
							strokeLinecap="round"
						/>
					</g>
					<path
						className="swim-splash-drop swim-splash-1"
						d="M 20.5 39.5 C 18.4 37.6, 17 39.8, 18.6 41.8 C 19.8 43.2, 22.2 41, 20.5 39.5 Z"
						fill="#e0f2fe"
						stroke="#38bdf8"
						strokeWidth="1.2"
						strokeLinejoin="round"
					/>
					<circle
						className="swim-splash-drop swim-splash-2"
						cx="14.5"
						cy="47"
						r="2.1"
						fill="#38bdf8"
					/>
					<circle
						className="swim-splash-drop swim-splash-3"
						cx="27.5"
						cy="37"
						r="1.9"
						fill="#ffffff"
						stroke="#14b8a6"
						strokeWidth="1.1"
					/>
					<circle
						className="swim-splash-drop swim-splash-4"
						cx="8.5"
						cy="44"
						r="1.5"
						fill="#e0f2fe"
						stroke="#38bdf8"
						strokeWidth="1"
					/>
				</g>

				{/* Canonical Chibi Bean Swimmer */}
				<g className="swim-swimmer">
					{/* Back arm (180° opposite phase windmill stroke) */}
					<g className="swim-arm-back">
						<path
							d="M 60 44.2 C 65.5 42.8, 72.5 43, 76.8 44.8 C 78.6 45.6, 78.4 48.2, 76.4 48.8 C 71.8 49.8, 65.2 49.4, 60 48.4 C 58.4 48, 58.4 44.6, 60 44.2 Z"
							fill="#ffedd5"
							stroke="#18181b"
							strokeWidth="2.1"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>

					{/* Flutter-kicking chibi legs */}
					<g className="swim-leg-back">
						<path
							d="M 44 50.4 C 39 50.8, 33 51.8, 28.5 53 C 26.8 53.5, 27 56.4, 29 56.6 C 33.8 57, 39.5 56, 44.5 54.8 Z"
							fill="#ffedd5"
							stroke="#18181b"
							strokeWidth="2.1"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>

					<g className="swim-leg-front">
						<path
							d="M 45 48.2 C 39.8 48.2, 33.5 48.5, 28.2 49.4 C 26.3 49.8, 26.5 52.8, 28.6 53 C 34 53.5, 39.8 53, 45.2 52.2 Z"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="2.1"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>

					{/* Teal swimsuit bean torso */}
					<g className="swim-torso">
						<path
							d="M 43 47.5 C 47 43.2, 59 42.5, 66.5 46.2 C 69.5 47.7, 69.2 54.8, 65 56.2 C 58 58.4, 46.5 57.5, 42.8 54 C 41 52.2, 41 49.2, 43 47.5 Z"
							fill="#14b8a6"
							stroke="#18181b"
							strokeWidth="2.2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						<path
							d="M 47.5 46.8 Q 55.2 44.8 62.2 46.6"
							fill="none"
							stroke="#ccfbf1"
							strokeWidth="1.6"
							strokeLinecap="round"
						/>
						<path
							d="M 45.5 51.8 Q 54.5 50.6 64 51.6"
							fill="none"
							stroke="#0f766e"
							strokeWidth="2.2"
							strokeLinecap="round"
						/>
					</g>

					{/* Cute chibi Stanley head with teal swim cap, peeking black bangs & goggles */}
					<g transform="translate(77.5, 39.5) scale(1.04)">
						<ChibiStanleyHead
							swimCap
							facing="right"
							className="swim-head"
						/>
					</g>

					{/* Front arm (freestyle windmill stroke) */}
					<g className="swim-arm-front">
						<path
							d="M 58 47.6 C 63.5 46.2, 70.5 46.4, 75.2 48.2 C 77.2 49, 77 51.8, 74.8 52.4 C 70 53.5, 63.2 53, 58 51.8 C 56.2 51.4, 56.2 48, 58 47.6 Z"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="2.1"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>
				</g>
			</g>
		</g>

		{/* Front translucent water wave (faster endless parallax scroll across full width) */}
		<g className="swim-wave-front-bob">
			<g className="swim-wave-front">
				<path d={FRONT_WAVE_FILL} fill="url(#swim-wave-front-grad)" />
				<path
					d={FRONT_WAVE_LINE}
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.9"
					strokeLinecap="round"
				/>
				<g
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.7"
					strokeLinecap="round"
					opacity="0.54"
				>
					{SHIMMER_TILES.map((x0) => (
						<path
							key={x0}
							d={`M ${x0 + 8} 74 H ${x0 + 22} M ${x0 + 38} 79 H ${x0 + 54} M ${x0 + 20} 85 H ${x0 + 32} M ${x0 + 48} 91 H ${x0 + 60}`}
						/>
					))}
				</g>
			</g>
		</g>

		{/* Playful bubbles rising near Stanley's mouth (in front of water wave) */}
		<g transform="translate(72, 6)">
			<g className="swim-bubbles-glide">
				<g className="swim-bubbles">
					<g className="swim-bubble swim-bubble-1">
						<circle
							cx="94.5"
							cy="48.5"
							r="2.6"
							fill="#e0f2fe"
							stroke="#14b8a6"
							strokeWidth="1.25"
						/>
						<circle cx="93.7" cy="47.7" r="0.65" fill="#ffffff" />
					</g>

					<g className="swim-bubble swim-bubble-2">
						<circle
							cx="101.5"
							cy="38.5"
							r="3.2"
							fill="#e0f2fe"
							stroke="#14b8a6"
							strokeWidth="1.25"
						/>
						<circle cx="100.5" cy="37.4" r="0.8" fill="#ffffff" />
					</g>

					<g className="swim-bubble swim-bubble-3">
						<circle
							cx="96.5"
							cy="28"
							r="1.9"
							fill="#ffffff"
							stroke="#38bdf8"
							strokeWidth="1.15"
						/>
					</g>

					<g className="swim-bubble swim-bubble-4">
						<circle
							cx="107.5"
							cy="49.5"
							r="2.1"
							fill="#e0f2fe"
							stroke="#38bdf8"
							strokeWidth="1.15"
						/>
					</g>

					<g className="swim-bubble swim-bubble-5">
						<circle
							cx="113"
							cy="39.5"
							r="1.6"
							fill="#ffffff"
							stroke="#14b8a6"
							strokeWidth="1.05"
						/>
					</g>
				</g>
			</g>
		</g>
	</svg>
);

export default SwimmingArt;

