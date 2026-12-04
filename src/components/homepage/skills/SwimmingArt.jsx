import React from "react";

import "./swimming.css";

const SwimmingArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-swimming"
		aria-hidden="true"
	>
		<defs>
			<clipPath id="swim-stage-clip">
				<rect x="2" y="2" width="116" height="84" rx="10" />
			</clipPath>

			<linearGradient id="swim-wave-back-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#99f6e4" stopOpacity="0.82" />
				<stop offset="100%" stopColor="#ccfbf1" stopOpacity="0.55" />
			</linearGradient>

			<linearGradient id="swim-wave-front-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#5eead4" stopOpacity="0.88" />
				<stop offset="100%" stopColor="#14b8a6" stopOpacity="0.84" />
			</linearGradient>

			<linearGradient id="swim-goggle-grad" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0%" stopColor="#e0f2fe" />
				<stop offset="65%" stopColor="#bae6fd" />
				<stop offset="100%" stopColor="#38bdf8" />
			</linearGradient>
		</defs>

		<g clipPath="url(#swim-stage-clip)">
			{/* Soft pastel pool tint & cheerful sunshine accent */}
			<rect
				x="0"
				y="46"
				width="120"
				height="42"
				fill="#e0f2fe"
				opacity="0.55"
			/>

			<g className="swim-sun-glow">
				<circle cx="17" cy="17" r="10.5" fill="#fef3c7" opacity="0.9" />
				<circle cx="17" cy="17" r="5.5" fill="#fde68a" opacity="0.72" />
			</g>

			<path
				className="swim-sparkle"
				d="M 32 14 L 33 11.4 L 34 14 L 36.6 15 L 34 16 L 33 18.6 L 32 16 L 29.4 15 Z"
				fill="#fde68a"
			/>

			{/* Back water wave (opposite-phase undulation on hover) */}
			<g className="swim-wave-back">
				<path
					d="M -24 51 Q -12 46, 0 51 T 24 51 T 48 51 T 72 51 T 96 51 T 120 51 T 144 51 L 144 92 L -24 92 Z"
					fill="url(#swim-wave-back-grad)"
				/>
				<path
					d="M -24 51 Q -12 46, 0 51 T 24 51 T 48 51 T 72 51 T 96 51 T 120 51 T 144 51"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.6"
					strokeLinecap="round"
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

				{/* Soft round chibi head with teal swim cap & cyan goggles */}
				<g className="swim-head">
					<circle
						cx="77"
						cy="39.5"
						r="12.5"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="2.2"
					/>

					{/* Teal swim cap */}
					<path
						d="M 65.1 43.4 A 12.5 12.5 0 0 1 88.6 34.8 Q 76.5 34.2 65.1 43.4 Z"
						fill="#0f766e"
						stroke="#18181b"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<path
						d="M 70.8 31.8 Q 76.5 29.4 82.2 31.2"
						fill="none"
						stroke="#5eead4"
						strokeWidth="1.6"
						strokeLinecap="round"
						opacity="0.75"
					/>

					{/* Goggle strap */}
					<path
						d="M 65.3 41.3 Q 68.8 40.9 72 40.5"
						fill="none"
						stroke="#18181b"
						strokeWidth="2"
						strokeLinecap="round"
					/>

					{/* Cyan-tinted swimming goggles */}
					<path
						d="M 79.4 40.3 Q 80.5 39.4 81.4 40.3"
						fill="none"
						stroke="#18181b"
						strokeWidth="1.6"
						strokeLinecap="round"
					/>
					<ellipse
						cx="75.8"
						cy="40.6"
						rx="4"
						ry="3.4"
						fill="url(#swim-goggle-grad)"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
					<ellipse
						cx="84.4"
						cy="40.5"
						rx="3.5"
						ry="3.3"
						fill="url(#swim-goggle-grad)"
						stroke="#18181b"
						strokeWidth="1.8"
					/>

					{/* Lens specular glints */}
					<path
						d="M 73.6 39 L 74.9 38.2"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.2"
						strokeLinecap="round"
						opacity="0.95"
					/>
					<path
						d="M 82.6 38.9 L 83.7 38.2"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.2"
						strokeLinecap="round"
						opacity="0.95"
					/>

					{/* Adorable dot eyes */}
					<circle cx="76.3" cy="40.9" r="1.45" fill="#18181b" />
					<circle cx="84.7" cy="40.8" r="1.45" fill="#18181b" />

					{/* Soft rosy pink cheeks */}
					<ellipse
						cx="73.1"
						cy="45.8"
						rx="2.4"
						ry="1.4"
						fill="#fda4af"
						opacity="0.75"
					/>
					<ellipse
						cx="85.2"
						cy="45.6"
						rx="1.9"
						ry="1.3"
						fill="#fda4af"
						opacity="0.75"
					/>

					{/* Cute tiny smile */}
					<path
						d="M 78.2 46.2 Q 80.4 48.2 82.6 46"
						fill="none"
						stroke="#18181b"
						strokeWidth="1.75"
						strokeLinecap="round"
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

			{/* Front translucent water wave */}
			<g className="swim-wave-front">
				<path
					d="M -32 58 Q -24 62.5, -16 58 T 0 58 T 16 58 T 32 58 T 48 58 T 64 58 T 80 58 T 96 58 T 112 58 T 128 58 T 144 58 L 144 92 L -32 92 Z"
					fill="url(#swim-wave-front-grad)"
				/>
				<path
					d="M -32 58 Q -24 62.5, -16 58 T 0 58 T 16 58 T 32 58 T 48 58 T 64 58 T 80 58 T 96 58 T 112 58 T 128 58 T 144 58"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
				<path
					d="M 14 69 H 26 M 52 73 H 67 M 89 68 H 102 M 34 78 H 43 M 76 79 H 85"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.7"
					strokeLinecap="round"
					opacity="0.58"
				/>
			</g>

			{/* Playful bubbles near the swimmer's mouth */}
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
			</g>
		</g>
	</svg>
);

export default SwimmingArt;

