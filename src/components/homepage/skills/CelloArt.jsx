import React from "react";

import "./cello.css";

const CelloArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-cello"
		aria-hidden="true"
	>
		<defs>
			<linearGradient
				id="cello-body-grad"
				x1="0%"
				y1="0%"
				x2="100%"
				y2="100%"
			>
				<stop offset="0%" stopColor="#fbbf24" />
				<stop offset="48%" stopColor="#f59e0b" />
				<stop offset="100%" stopColor="#d97706" />
			</linearGradient>
		</defs>

		{/* Soft floor shadow */}
		<ellipse cx="52" cy="80.5" rx="34" ry="3.8" fill="#ccfbf1" opacity="0.75" />

		{/* Musician stool */}
		<g
			className="cello-stool"
			stroke="#18181b"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<line x1="27.5" y1="67" x2="25.5" y2="79.5" strokeWidth="2.1" />
			<line x1="43.5" y1="67" x2="45.5" y2="79.5" strokeWidth="2.1" />
			<line x1="26.5" y1="74.2" x2="44.5" y2="74.2" strokeWidth="1.8" />
			<rect
				x="23"
				y="62.6"
				width="25"
				height="4.6"
				rx="2.3"
				fill="#ccfbf1"
				strokeWidth="2"
			/>
		</g>

		{/* Back & front seated legs (firmly planted on floor) */}
		<g strokeLinecap="round" strokeLinejoin="round">
			{/* Back leg & shoe */}
			<path
				d="M42 63 L48 64.5 L49.5 76"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M42 63 L48 64.5 L49.5 76"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
			<ellipse cx="51" cy="77.6" rx="4" ry="2.3" fill="#18181b" />

			{/* Front leg & shoe */}
			<path
				d="M35.5 63.2 L40.5 65.4 L41 76.2"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M35.5 63.2 L40.5 65.4 L41 76.2"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
			<ellipse cx="43" cy="77.8" rx="4.2" ry="2.3" fill="#18181b" />
		</g>

		{/* Far arm reaching behind cello neck */}
		<g strokeLinecap="round" strokeLinejoin="round">
			<path
				d="M43 46 Q49.5 41 56 32.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M43 46 Q49.5 41 56 32.4"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
		</g>

		{/* Seated chibi torso */}
		<g className="cello-torso" strokeLinecap="round" strokeLinejoin="round">
			{/* Signature teal sweater */}
			<path
				d="M31 43 C27 48 26.2 57 29 62.5 C31 64.5 43 64.5 45.5 62 C48 57 47 48 43 43 C40.5 41.2 33.5 41.2 31 43 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			{/* Darker teal hem accent */}
			<path
				d="M29.4 59.8 Q37.2 62.2 45 59.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.4"
			/>
			{/* Mint collar */}
			<path
				d="M32 43.4 Q37.2 47.4 42.4 43.4"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="2.8"
			/>
		</g>

		{/* Chibi bean head */}
		<g className="cello-head" strokeLinecap="round" strokeLinejoin="round">
			<circle
				cx="37"
				cy="30"
				r="12"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			{/* Soft highlight */}
			<path
				d="M29.2 24.4 A9 9 0 0 1 35 21"
				fill="none"
				stroke="#ffffff"
				strokeWidth="1.8"
				opacity="0.85"
			/>
			{/* Rosy pink cheeks */}
			<ellipse cx="33" cy="33" rx="2.6" ry="1.6" fill="#fda4af" opacity="0.75" />
			<ellipse
				cx="45"
				cy="33"
				rx="2.6"
				ry="1.6"
				fill="#fda4af"
				opacity="0.75"
			/>
			{/* Serene happy closed eyes */}
			<path
				d="M33.2 29.6 Q35.2 27.3 37.2 29.6"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			<path
				d="M41.2 29.6 Q43.2 27.3 45.2 29.6"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			{/* Serene smile */}
			<path
				d="M37.4 33.4 Q39.4 35.4 41.4 33.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.8"
			/>
		</g>

		{/* Warm honey-amber wooden cello */}
		<g
			className="cello-instrument"
			transform="rotate(-13 62 53)"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{/* Endpin resting on floor */}
			<line
				x1="62"
				y1="68.5"
				x2="62"
				y2="79.8"
				stroke="#52525b"
				strokeWidth="1.9"
			/>
			<circle cx="62" cy="79.8" r="1.4" fill="#18181b" />
			<rect x="60.3" y="67.8" width="3.4" height="2" rx="0.8" fill="#18181b" />

			{/* Tuning pegs */}
			<line
				x1="57.6"
				y1="19.6"
				x2="66.4"
				y2="19.6"
				stroke="#18181b"
				strokeWidth="1.5"
			/>
			<line
				x1="57.8"
				y1="22.4"
				x2="66.2"
				y2="22.4"
				stroke="#18181b"
				strokeWidth="1.5"
			/>

			{/* Neck & scroll */}
			<rect
				x="60.1"
				y="18.2"
				width="3.8"
				height="19"
				rx="1.2"
				fill="#92400e"
				stroke="#18181b"
				strokeWidth="1.8"
			/>
			<circle
				cx="62"
				cy="16"
				r="2.7"
				fill="#b45309"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			<circle cx="62" cy="16" r="0.8" fill="#18181b" />

			{/* Cello wooden body */}
			<path
				d="M62 36 C54.5 36 51.8 40.5 52.5 45.2 C53 48 55.6 48.6 55.6 50.8 C55.6 53 51 54 49.8 58.8 C48.6 64.2 53.5 68.5 62 68.5 C70.5 68.5 75.4 64.2 74.2 58.8 C73 54 68.4 53 68.4 50.8 C68.4 48.6 71 48 71.5 45.2 C72.2 40.5 69.5 36 62 36 Z"
				fill="url(#cello-body-grad)"
				stroke="#18181b"
				strokeWidth="2.2"
			/>

			{/* Glossy wood sheen */}
			<path
				d="M55.4 39.6 C53.8 41.2 53.7 43.4 54.4 45.2"
				fill="none"
				stroke="#fef3c7"
				strokeWidth="1.5"
				opacity="0.7"
			/>
			<path
				d="M53 58 C52.2 61.2 53.6 64.2 56.6 65.6"
				fill="none"
				stroke="#fef3c7"
				strokeWidth="1.5"
				opacity="0.6"
			/>

			{/* Classic f-holes */}
			<path
				d="M56.8 49.8 C55.5 51.4 57.6 54.4 56 56.8"
				fill="none"
				stroke="#78350f"
				strokeWidth="1.4"
			/>
			<path
				d="M67.2 49.8 C68.5 51.4 66.4 54.4 68 56.8"
				fill="none"
				stroke="#78350f"
				strokeWidth="1.4"
			/>

			{/* Ebony fingerboard */}
			<polygon
				points="60.8,23 63.2,23 63.8,49.5 60.2,49.5"
				fill="#27272a"
				stroke="#18181b"
				strokeWidth="1.1"
			/>

			{/* Tailpiece */}
			<polygon points="60.2,58.5 63.8,58.5 63,67 61,67" fill="#18181b" />

			{/* Maple bridge */}
			<rect
				x="58.8"
				y="53.6"
				width="6.4"
				height="2"
				rx="0.8"
				fill="#fef3c7"
				stroke="#78350f"
				strokeWidth="1"
			/>

			{/* Fine strings */}
			<line
				x1="61.1"
				y1="23.5"
				x2="60.8"
				y2="58.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
			<line
				x1="62"
				y1="23.5"
				x2="62"
				y2="58.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
			<line
				x1="62.9"
				y1="23.5"
				x2="63.2"
				y2="58.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
		</g>

		{/* Left fretting paw wrapping gently over cello neck */}
		<circle
			cx="56.8"
			cy="32"
			r="3.1"
			fill="#fff7ed"
			stroke="#18181b"
			strokeWidth="1.9"
		/>

		{/* Bowing arm & sleek wooden bow */}
		<g className="cello-bow-arm" strokeLinecap="round" strokeLinejoin="round">
			{/* Bow hair */}
			<line
				x1="47.2"
				y1="54.7"
				x2="88.2"
				y2="45.2"
				stroke="#52525b"
				strokeWidth="1.15"
			/>
			<line
				x1="47.2"
				y1="54.7"
				x2="88.2"
				y2="45.2"
				stroke="#fffbeb"
				strokeWidth="0.55"
			/>
			{/* Sleek wooden bow stick */}
			<path
				d="M45.5 53.3 Q67 49.5 88.5 43.8 L88.2 45.2"
				fill="none"
				stroke="#92400e"
				strokeWidth="1.9"
			/>
			{/* Ebony bow frog */}
			<polygon points="45.6,53.3 49,52.5 49.4,54.6 46,55.4" fill="#18181b" />

			{/* Right teal sleeve smoothly anchored inside sweater */}
			<path
				d="M36.5 48.2 Q41.8 50.2 47.2 51.6 L46.2 55.4 Q40.8 54.1 35.8 52.3 Z"
				fill="#14b8a6"
			/>
			<path
				d="M36.5 48.2 Q41.8 50.2 47.2 51.6"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
			<path
				d="M35.8 52.3 Q40.8 54.1 46.2 55.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
			/>

			{/* Cute bowing hand holding frog */}
			<circle
				cx="48"
				cy="53.6"
				r="3.2"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
		</g>

		{/* Floating musical notes (hover/focus) */}
		<g className="cello-note cello-note-1" aria-hidden="true">
			<ellipse
				cx="78"
				cy="36"
				rx="2.6"
				ry="1.9"
				transform="rotate(-20 78 36)"
				fill="#0f766e"
			/>
			<path
				d="M80.1 35.4 L80.1 26.2 Q84.2 27.2 83.2 30.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="cello-note cello-note-2" aria-hidden="true">
			<ellipse
				cx="88"
				cy="31.5"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 88 31.5)"
				fill="#d97706"
			/>
			<ellipse
				cx="95.4"
				cy="29.6"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 95.4 29.6)"
				fill="#d97706"
			/>
			<path
				d="M90 31 L90 22.6 L97.4 20.8 L97.4 29.1"
				fill="none"
				stroke="#d97706"
				strokeWidth="1.65"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<line
				x1="90"
				y1="23.3"
				x2="97.4"
				y2="21.5"
				stroke="#f59e0b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
		</g>

		<g className="cello-note cello-note-3" aria-hidden="true">
			<ellipse
				cx="101.2"
				cy="37.8"
				rx="2.3"
				ry="1.7"
				transform="rotate(-20 101.2 37.8)"
				fill="#14b8a6"
			/>
			<path
				d="M103 37.2 L103 29.4 Q106.4 30.2 105.6 33.4"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>
	</svg>
);

export default CelloArt;
