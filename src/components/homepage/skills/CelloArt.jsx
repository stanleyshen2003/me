import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";

import "./cello.css";

const CelloArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMid meet"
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
			<linearGradient
				id="cello-floor-grad"
				x1="0%"
				y1="0%"
				x2="0%"
				y2="100%"
			>
				<stop offset="0%" stopColor="#fef3c7" stopOpacity="0.42" />
				<stop offset="100%" stopColor="#fde68a" stopOpacity="0.1" />
			</linearGradient>
		</defs>

		{/* Subtle full-width wooden recital stage floor */}
		<g className="cello-stage-floor">
			<rect
				x="-120"
				y="84"
				width="500"
				height="24"
				fill="url(#cello-floor-grad)"
			/>
			<line
				x1="-120"
				y1="84"
				x2="380"
				y2="84"
				stroke="#d6d3d1"
				strokeWidth="1.4"
			/>
			<line
				x1="-120"
				y1="89.5"
				x2="380"
				y2="89.5"
				stroke="#e7e5e4"
				strokeWidth="0.9"
				opacity="0.7"
			/>
			<g
				stroke="#e7d7c1"
				strokeWidth="1"
				strokeLinecap="round"
				opacity="0.55"
			>
				<line x1="-88" y1="86.8" x2="-46" y2="86.8" />
				<line x1="-14" y1="86.8" x2="22" y2="86.8" />
				<line x1="56" y1="86.8" x2="82" y2="86.8" />
				<line x1="212" y1="86.8" x2="248" y2="86.8" />
				<line x1="286" y1="86.8" x2="334" y2="86.8" />
				<line x1="-54" y1="92.4" x2="-10" y2="92.4" />
				<line x1="34" y1="92.4" x2="72" y2="92.4" />
				<line x1="158" y1="92.4" x2="202" y2="92.4" />
				<line x1="242" y1="92.4" x2="288" y2="92.4" />
			</g>
		</g>

		{/* Soft floor shadows */}
		<ellipse cx="121" cy="84.5" rx="35" ry="3.6" fill="#ccfbf1" opacity="0.72" />
		<ellipse cx="184" cy="84.5" rx="13.5" ry="2.4" fill="#ccfbf1" opacity="0.65" />

		{/* Minimalist concert music stand to the right (x ≈ 184) */}
		<g
			className="cello-music-stand"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{/* Tripod legs */}
			<line
				x1="184"
				y1="75.5"
				x2="184"
				y2="83.4"
				stroke="#52525b"
				strokeWidth="1.7"
			/>
			<line
				x1="184"
				y1="75.5"
				x2="174.5"
				y2="83.8"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			<line
				x1="184"
				y1="75.5"
				x2="193.5"
				y2="83.8"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			<rect
				x="182.2"
				y="73.8"
				width="3.6"
				height="2.4"
				rx="1"
				fill="#3f3f46"
				stroke="#18181b"
				strokeWidth="1.1"
			/>

			{/* Telescoping stand pole */}
			<line
				x1="184"
				y1="61.5"
				x2="184"
				y2="74.2"
				stroke="#18181b"
				strokeWidth="2.3"
			/>
			<rect
				x="182.2"
				y="60"
				width="3.6"
				height="2.2"
				rx="0.9"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.1"
			/>
			<line
				x1="184"
				y1="51.5"
				x2="184"
				y2="60.4"
				stroke="#18181b"
				strokeWidth="1.8"
			/>

			{/* Angled desk & open sheet music */}
			<g transform="rotate(-9 184 46)">
				<rect
					x="171.5"
					y="36.5"
					width="25"
					height="16.2"
					rx="1.8"
					fill="#27272a"
					stroke="#18181b"
					strokeWidth="1.8"
				/>
				<rect
					x="173.4"
					y="34.2"
					width="10.4"
					height="17"
					rx="1"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.35"
				/>
				<rect
					x="183.8"
					y="34.2"
					width="10.4"
					height="17"
					rx="1"
					fill="#fffbeb"
					stroke="#18181b"
					strokeWidth="1.35"
				/>
				{/* Crisp mini staff lines */}
				<g stroke="#cbd5e1" strokeWidth="0.8">
					<line x1="175.4" y1="37.6" x2="181.8" y2="37.6" />
					<line x1="175.4" y1="40.6" x2="181.8" y2="40.6" />
					<line x1="175.4" y1="43.6" x2="181.8" y2="43.6" />
					<line x1="175.4" y1="46.6" x2="181.8" y2="46.6" />
					<line x1="185.8" y1="37.6" x2="192.2" y2="37.6" />
					<line x1="185.8" y1="40.6" x2="192.2" y2="40.6" />
					<line x1="185.8" y1="43.6" x2="192.2" y2="43.6" />
					<line x1="185.8" y1="46.6" x2="192.2" y2="46.6" />
				</g>
				{/* Tiny musical note dots on score */}
				<circle cx="177.2" cy="40.4" r="0.95" fill="#0f766e" />
				<circle cx="180.2" cy="43.4" r="0.95" fill="#d97706" />
				<circle cx="187.8" cy="37.6" r="0.95" fill="#0f766e" />
				<circle cx="190.4" cy="43.6" r="0.95" fill="#14b8a6" />
				{/* Bottom desk lip */}
				<line
					x1="170.2"
					y1="52.6"
					x2="197.8"
					y2="52.6"
					stroke="#18181b"
					strokeWidth="2.4"
				/>
			</g>
		</g>

		{/* Musician stool */}
		<g
			className="cello-stool"
			stroke="#18181b"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<line x1="96.5" y1="71" x2="94.5" y2="83.5" strokeWidth="2.1" />
			<line x1="112.5" y1="71" x2="114.5" y2="83.5" strokeWidth="2.1" />
			<line x1="95.5" y1="78.2" x2="113.5" y2="78.2" strokeWidth="1.8" />
			<rect
				x="92"
				y="66.6"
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
				d="M111 67 L117 68.5 L118.5 80"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M111 67 L117 68.5 L118.5 80"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
			<ellipse cx="120" cy="81.6" rx="4" ry="2.3" fill="#18181b" />

			{/* Front leg & shoe */}
			<path
				d="M104.5 67.2 L109.5 69.4 L110 80.2"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M104.5 67.2 L109.5 69.4 L110 80.2"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
			<ellipse cx="112" cy="81.8" rx="4.2" ry="2.3" fill="#18181b" />
		</g>

		{/* Far arm reaching behind cello neck */}
		<g strokeLinecap="round" strokeLinejoin="round">
			<path
				d="M112 50 Q118.5 45 125 36.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="6.2"
			/>
			<path
				d="M112 50 Q118.5 45 125 36.4"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
			/>
		</g>

		{/* Seated chibi torso */}
		<g className="cello-torso" strokeLinecap="round" strokeLinejoin="round">
			{/* Signature teal sweater */}
			<path
				d="M100 47 C96 52 95.2 61 98 66.5 C100 68.5 112 68.5 114.5 66 C117 61 116 52 112 47 C109.5 45.2 102.5 45.2 100 47 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			{/* Darker teal hem accent */}
			<path
				d="M98.4 63.8 Q106.2 66.2 114 63.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.4"
			/>
			{/* Mint collar */}
			<path
				d="M101 47.4 Q106.2 51.4 111.4 47.4"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="2.8"
			/>
		</g>

		{/* Chibi Stanley head */}
		<g transform="translate(105.5 34.4) scale(0.96)">
			<ChibiStanleyHead
				expression="serene"
				glasses={true}
				facing="front"
				className="cello-head"
			/>
		</g>

		{/* Warm honey-amber wooden cello */}
		<g
			className="cello-instrument"
			transform="rotate(-13 131 57)"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			{/* Endpin resting on stage floor */}
			<line
				x1="131"
				y1="72.5"
				x2="131"
				y2="84.7"
				stroke="#52525b"
				strokeWidth="1.9"
			/>
			<circle cx="131" cy="84.7" r="1.4" fill="#18181b" />
			<rect x="129.3" y="71.8" width="3.4" height="2" rx="0.8" fill="#18181b" />

			{/* Tuning pegs */}
			<line
				x1="126.6"
				y1="23.6"
				x2="135.4"
				y2="23.6"
				stroke="#18181b"
				strokeWidth="1.5"
			/>
			<line
				x1="126.8"
				y1="26.4"
				x2="135.2"
				y2="26.4"
				stroke="#18181b"
				strokeWidth="1.5"
			/>

			{/* Neck & scroll */}
			<rect
				x="129.1"
				y="22.2"
				width="3.8"
				height="19"
				rx="1.2"
				fill="#92400e"
				stroke="#18181b"
				strokeWidth="1.8"
			/>
			<circle
				cx="131"
				cy="20"
				r="2.7"
				fill="#b45309"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
			<circle cx="131" cy="20" r="0.8" fill="#18181b" />

			{/* Cello wooden body */}
			<path
				d="M131 40 C123.5 40 120.8 44.5 121.5 49.2 C122 52 124.6 52.6 124.6 54.8 C124.6 57 120 58 118.8 62.8 C117.6 68.2 122.5 72.5 131 72.5 C139.5 72.5 144.4 68.2 143.2 62.8 C142 58 137.4 57 137.4 54.8 C137.4 52.6 140 52 140.5 49.2 C141.2 44.5 138.5 40 131 40 Z"
				fill="url(#cello-body-grad)"
				stroke="#18181b"
				strokeWidth="2.2"
			/>

			{/* Glossy wood sheen */}
			<path
				d="M124.4 43.6 C122.8 45.2 122.7 47.4 123.4 49.2"
				fill="none"
				stroke="#fef3c7"
				strokeWidth="1.5"
				opacity="0.7"
			/>
			<path
				d="M122 62 C121.2 65.2 122.6 68.2 125.6 69.6"
				fill="none"
				stroke="#fef3c7"
				strokeWidth="1.5"
				opacity="0.6"
			/>

			{/* Classic f-holes */}
			<path
				d="M125.8 53.8 C124.5 55.4 126.6 58.4 125 60.8"
				fill="none"
				stroke="#78350f"
				strokeWidth="1.4"
			/>
			<path
				d="M136.2 53.8 C137.5 55.4 135.4 58.4 137 60.8"
				fill="none"
				stroke="#78350f"
				strokeWidth="1.4"
			/>

			{/* Ebony fingerboard */}
			<polygon
				points="129.8,27 132.2,27 132.8,53.5 129.2,53.5"
				fill="#27272a"
				stroke="#18181b"
				strokeWidth="1.1"
			/>

			{/* Tailpiece */}
			<polygon points="129.2,62.5 132.8,62.5 132,71 130,71" fill="#18181b" />

			{/* Maple bridge */}
			<rect
				x="127.8"
				y="57.6"
				width="6.4"
				height="2"
				rx="0.8"
				fill="#fef3c7"
				stroke="#78350f"
				strokeWidth="1"
			/>

			{/* Fine strings */}
			<line
				x1="130.1"
				y1="27.5"
				x2="129.8"
				y2="62.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
			<line
				x1="131"
				y1="27.5"
				x2="131"
				y2="62.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
			<line
				x1="131.9"
				y1="27.5"
				x2="132.2"
				y2="62.5"
				stroke="#fef3c7"
				strokeWidth="0.65"
				opacity="0.9"
			/>
		</g>

		{/* Left fretting paw wrapping gently over cello neck */}
		<circle
			cx="125.8"
			cy="36"
			r="3.1"
			fill="#fff7ed"
			stroke="#18181b"
			strokeWidth="1.9"
		/>

		{/* Bowing arm & sleek wooden bow */}
		<g className="cello-bow-arm" strokeLinecap="round" strokeLinejoin="round">
			{/* Bow hair */}
			<line
				x1="116.2"
				y1="58.7"
				x2="157.2"
				y2="49.2"
				stroke="#52525b"
				strokeWidth="1.15"
			/>
			<line
				x1="116.2"
				y1="58.7"
				x2="157.2"
				y2="49.2"
				stroke="#fffbeb"
				strokeWidth="0.55"
			/>
			{/* Sleek wooden bow stick */}
			<path
				d="M114.5 57.3 Q136 53.5 157.5 47.8 L157.2 49.2"
				fill="none"
				stroke="#92400e"
				strokeWidth="1.9"
			/>
			{/* Ebony bow frog */}
			<polygon points="114.6,57.3 118,56.5 118.4,58.6 115,59.4" fill="#18181b" />

			{/* Right teal sleeve smoothly anchored inside sweater */}
			<path
				d="M105.5 52.2 Q110.8 54.2 116.2 55.6 L115.2 59.4 Q109.8 58.1 104.8 56.3 Z"
				fill="#14b8a6"
			/>
			<path
				d="M105.5 52.2 Q110.8 54.2 116.2 55.6"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
			<path
				d="M104.8 56.3 Q109.8 58.1 115.2 59.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
			/>

			{/* Cute bowing hand holding frog */}
			<circle
				cx="117"
				cy="57.6"
				r="3.2"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="1.9"
			/>
		</g>

		{/* Left-stage drifting musical notes (hover/focus) */}
		<g className="cello-note cello-note-left-1" aria-hidden="true">
			<ellipse
				cx="74"
				cy="42"
				rx="2.6"
				ry="1.9"
				transform="rotate(-20 74 42)"
				fill="#0f766e"
			/>
			<path
				d="M76.1 41.4 L76.1 32.2 Q80.2 33.2 79.2 36.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="cello-note cello-note-left-2" aria-hidden="true">
			<ellipse
				cx="44"
				cy="52"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 44 52)"
				fill="#d97706"
			/>
			<ellipse
				cx="51.4"
				cy="50.1"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 51.4 50.1)"
				fill="#d97706"
			/>
			<path
				d="M46 51.5 L46 43.1 L53.4 41.3 L53.4 49.6"
				fill="none"
				stroke="#d97706"
				strokeWidth="1.65"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<line
				x1="46"
				y1="43.8"
				x2="53.4"
				y2="42"
				stroke="#f59e0b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
		</g>

		<g className="cello-note cello-note-left-3" aria-hidden="true">
			<ellipse
				cx="23"
				cy="39"
				rx="2.3"
				ry="1.7"
				transform="rotate(-20 23 39)"
				fill="#14b8a6"
			/>
			<path
				d="M24.8 38.4 L24.8 30.6 Q28.2 31.4 27.4 34.6"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.6"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		{/* Right-stage drifting musical notes (hover/focus) */}
		<g className="cello-note cello-note-right-1" aria-hidden="true">
			<ellipse
				cx="152"
				cy="36"
				rx="2.6"
				ry="1.9"
				transform="rotate(-20 152 36)"
				fill="#0f766e"
			/>
			<path
				d="M154.1 35.4 L154.1 26.2 Q158.2 27.2 157.2 30.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="1.7"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="cello-note cello-note-right-2" aria-hidden="true">
			<ellipse
				cx="206"
				cy="44"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 206 44)"
				fill="#d97706"
			/>
			<ellipse
				cx="213.4"
				cy="42.1"
				rx="2.4"
				ry="1.8"
				transform="rotate(-18 213.4 42.1)"
				fill="#d97706"
			/>
			<path
				d="M208 43.5 L208 35.1 L215.4 33.3 L215.4 41.6"
				fill="none"
				stroke="#d97706"
				strokeWidth="1.65"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<line
				x1="208"
				y1="35.8"
				x2="215.4"
				y2="34"
				stroke="#f59e0b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
		</g>

		<g className="cello-note cello-note-right-3" aria-hidden="true">
			<ellipse
				cx="233"
				cy="52"
				rx="2.3"
				ry="1.7"
				transform="rotate(-20 233 52)"
				fill="#14b8a6"
			/>
			<path
				d="M234.8 51.4 L234.8 43.6 Q238.2 44.4 237.4 47.6"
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
