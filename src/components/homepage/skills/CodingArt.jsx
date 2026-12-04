import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import "./coding.css";

const CodingArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMid meet"
		className="skill-art-svg skill-anim-coding"
		aria-hidden="true"
	>
		<defs>
			<linearGradient
				id="coding-screen-glow"
				x1="100%"
				y1="50%"
				x2="0%"
				y2="50%"
			>
				<stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.36" />
				<stop offset="55%" stopColor="#5eead4" stopOpacity="0.15" />
				<stop offset="100%" stopColor="#ccfbf1" stopOpacity="0" />
			</linearGradient>
			<linearGradient
				id="coding-desk-apron"
				x1="0%"
				y1="0%"
				x2="0%"
				y2="100%"
			>
				<stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.82" />
				<stop offset="100%" stopColor="#f1f5f9" stopOpacity="0.55" />
			</linearGradient>
		</defs>

		{/* Soft ambient studio glow behind the workstation */}
		<ellipse
			cx="144"
			cy="56"
			rx="66"
			ry="28"
			fill="#f0fdfa"
			opacity="0.7"
		/>

		{/* Soft teal glow cone from laptop screen */}
		<polygon
			className="coding-screen-glow"
			points="160.2,46.2 155.2,68.8 119,59.5 123,35.5"
			fill="url(#coding-screen-glow)"
		/>

		{/* Cozy chair backrest behind chibi */}
		<g className="coding-chair">
			<rect
				x="90"
				y="54.2"
				width="7.8"
				height="17.8"
				rx="3.9"
				fill="#cbd5e1"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<line
				x1="92.8"
				y1="57.2"
				x2="92.8"
				y2="69"
				stroke="#e2e8f0"
				strokeWidth="1.2"
				strokeLinecap="round"
			/>
		</g>

		{/* Full-width edge-to-edge cozy developer desk */}
		<g className="coding-desk">
			{/* Under-desk apron extending edge-to-edge */}
			<rect
				x="-120"
				y="79"
				width="500"
				height="27"
				fill="url(#coding-desk-apron)"
			/>
			<rect
				x="-120"
				y="79"
				width="500"
				height="3.2"
				fill="#cbd5e1"
				opacity="0.65"
			/>
			{/* Subtle workstation side frame legs & center drawer detail */}
			<line
				x1="16"
				y1="79"
				x2="16"
				y2="106"
				stroke="#cbd5e1"
				strokeWidth="2.2"
			/>
			<line
				x1="244"
				y1="79"
				x2="244"
				y2="106"
				stroke="#cbd5e1"
				strokeWidth="2.2"
			/>
			<line
				x1="116"
				y1="88"
				x2="144"
				y2="88"
				stroke="#94a3b8"
				strokeWidth="2"
				strokeLinecap="round"
				opacity="0.65"
			/>
			{/* Edge-to-edge desk tabletop */}
			<rect
				x="-120"
				y="72"
				width="500"
				height="7"
				fill="#f1f5f9"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			<line
				x1="-120"
				y1="76.8"
				x2="380"
				y2="76.8"
				stroke="#cbd5e1"
				strokeWidth="1.3"
			/>
		</g>

		{/* Tiny potted desk plant balancing the left side of the desk */}
		<g className="coding-plant">
			<g className="coding-plant-leaves">
				{/* Back-left leaf */}
				<path
					d="M50.2 57.5 C45.2 54.8 41.2 49.4 42.6 44.6 C46.8 45.2 50.6 50 51.6 56.8 Z"
					fill="#0f766e"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				{/* Back-right leaf */}
				<path
					d="M53.8 57.5 C58.6 54.8 62.6 50.2 61.2 45.8 C57 46.2 53.6 50.4 52.4 56.8 Z"
					fill="#10b981"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				{/* Center upright leaf */}
				<path
					d="M52 57.6 C48.4 52.8 48.6 45.2 52 40.8 C55.4 45.2 55.6 52.8 52 57.6 Z"
					fill="#14b8a6"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<line
					x1="52"
					y1="54.2"
					x2="52"
					y2="45.6"
					stroke="#ccfbf1"
					strokeWidth="1.1"
					strokeLinecap="round"
				/>
				{/* Small front sprout leaf */}
				<path
					d="M50.8 57.6 C47.6 56.2 45.4 53.4 45.8 50.4 C48.6 50.8 50.8 53.4 51.4 57.4 Z"
					fill="#5eead4"
					stroke="#18181b"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</g>
			{/* Terracotta pot */}
			<ellipse cx="52" cy="57.4" rx="6.2" ry="1.6" fill="#78350f" />
			<path
				d="M45.2 59.6 L58.8 59.6 L57.2 70.2 C57 71.3 56.1 72 55 72 L49 72 C47.9 72 47 71.3 46.8 70.2 Z"
				fill="#fdba74"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinejoin="round"
			/>
			<rect
				x="43.8"
				y="56.6"
				width="16.4"
				height="3.5"
				rx="1.6"
				fill="#fb923c"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
			<line
				x1="47.8"
				y1="62.4"
				x2="48.6"
				y2="68.8"
				stroke="#ffedd5"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
		</g>

		{/* Open teal-glowing laptop */}
		<g className="coding-laptop">
			{/* Keyboard base */}
			<rect
				x="134"
				y="68.8"
				width="36"
				height="3.2"
				rx="1.6"
				fill="#cbd5e1"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
			<line
				x1="138"
				y1="68.8"
				x2="152"
				y2="68.8"
				stroke="#64748b"
				strokeWidth="1.2"
				strokeDasharray="2 2"
				strokeLinecap="round"
			/>
			{/* Tilted dark glowing screen */}
			<path
				d="M161.4 45.2 L175.6 45.2 Q178 45.2 177.5 47.5 L173.3 66.8 Q172.9 68.8 170.7 68.8 L156.5 68.8 Q154.3 68.8 154.8 66.8 L159 47.5 Q159.5 45.2 161.4 45.2 Z"
				fill="#0f172a"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinejoin="round"
			/>
			{/* Glowing teal code lines on screen */}
			<line
				x1="161.5"
				y1="50"
				x2="171.4"
				y2="50"
				stroke="#5eead4"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="162.4"
				y1="54"
				x2="169.4"
				y2="54"
				stroke="#ccfbf1"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="160"
				y1="58"
				x2="170.4"
				y2="58"
				stroke="#14b8a6"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="159.2"
				y1="62"
				x2="165.4"
				y2="62"
				stroke="#5eead4"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				className="coding-cursor"
				x1="167.4"
				y1="62"
				x2="169"
				y2="62"
				stroke="#ccfbf1"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</g>

		{/* Far / left chibi arm & paw (behind torso, over keyboard) */}
		<g className="coding-hand-left">
			<path
				d="M119.5 58 L139.2 63.6 C140.8 64.3 141 66.6 139.2 67.4 L119 63.2 Z"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<ellipse
				cx="141.4"
				cy="66.2"
				rx="3.3"
				ry="2.4"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
		</g>

		{/* Signature teal hoodie torso */}
		<g className="coding-body">
			{/* Hood fold behind neck */}
			<path
				d="M99 53.3 C96 55.3 96.3 60.3 100.5 61.3 L104.5 56.8 Z"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Main hoodie body */}
			<path
				d="M101.5 56.8 C101.5 53.3 105.7 51.8 110.7 51.8 C115.9 51.8 120 54 120.8 58 L122 72 L100 72 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Subtle teal shadow band */}
			<path
				d="M102.7 57.3 C103 55 105 53.8 107.3 53.4 L105.7 70.8 L101.2 70.8 Z"
				fill="#0f766e"
				opacity="0.4"
			/>
			{/* Mint hoodie collar & drawstrings */}
			<path
				d="M107 54 Q111.5 56.8 116 54.4"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="112"
				y1="56"
				x2="112"
				y2="61"
				stroke="#ccfbf1"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			<line
				x1="115.3"
				y1="55.8"
				x2="115.7"
				y2="60"
				stroke="#ccfbf1"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</g>

		{/* Near / right chibi arm & paw (in front of torso, over keyboard) */}
		<g className="coding-hand-right">
			<path
				d="M110.5 59 C116.5 59.3 125 62.6 133.2 65.4 C134.7 66.1 134.3 68.5 132.5 68.8 C126 68.6 117 66.2 109.8 64.2 C108.2 63.4 108.5 58.9 110.5 59 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<ellipse
				cx="135.8"
				cy="67"
				rx="3.4"
				ry="2.5"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
		</g>

		{/* Chibi Stanley head */}
		<g transform="translate(111, 42.2)">
			<ChibiStanleyHead
				className="coding-head"
				expression="focused"
				glasses={true}
				facing="right"
			/>
		</g>

		{/* Steaming coffee mug */}
		<g className="coding-mug">
			<path
				d="M201 63.4 C205 63.4 205 69 200.7 69"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<path
				d="M190.8 62 C190.8 61.2 191.4 60.6 192.2 60.6 L200.2 60.6 C201 60.6 201.6 61.2 201.6 62 L201.1 69.3 C200.9 70.9 199.7 72 198.1 72 L194.3 72 C192.7 72 191.5 70.9 191.3 69.3 Z"
				fill="#ffffff"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinejoin="round"
			/>
			<rect
				x="192"
				y="64.4"
				width="8.4"
				height="3.2"
				rx="1"
				fill="#ccfbf1"
			/>
			<line
				x1="193.3"
				y1="66"
				x2="199.1"
				y2="66"
				stroke="#14b8a6"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
		</g>

		{/* Steam wisps curling above mug */}
		<path
			className="coding-steam coding-steam-1"
			d="M194.2 57.8 C192.8 55.6 195.6 53.6 194.2 51.2"
			fill="none"
			stroke="#94a3b8"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
		<path
			className="coding-steam coding-steam-2"
			d="M198.4 58.3 C197.1 56.2 199.7 54.4 198.4 52.2"
			fill="none"
			stroke="#94a3b8"
			strokeWidth="1.5"
			strokeLinecap="round"
		/>

		{/* Floating < >, { }, // code symbols & sparks across the wide workspace */}
		<g className="coding-sym coding-sym-1">
			<path
				d="M73.2 21.2 L69.6 24.4 L73.2 27.6"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M78.4 21.2 L82 24.4 L78.4 27.6"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="coding-sym coding-sym-2">
			<path
				d="M161.4 19.6 C159.7 19.6 159.7 22 158.2 23 C159.7 24 159.7 26.4 161.4 26.4"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M165.6 19.6 C167.3 19.6 167.3 22 168.8 23 C167.3 24 167.3 26.4 165.6 26.4"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="coding-sym coding-sym-3">
			<line
				x1="215.2"
				y1="29.2"
				x2="218.2"
				y2="21.6"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<line
				x1="219.6"
				y1="29.2"
				x2="222.6"
				y2="21.6"
				stroke="#14b8a6"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
		</g>

		<path
			className="coding-spark coding-spark-1"
			d="M139 22.8 L139.85 25.15 L142.2 26 L139.85 26.85 L139 29.2 L138.15 26.85 L135.8 26 L138.15 25.15 Z"
			fill="#14b8a6"
		/>

		<path
			className="coding-spark coding-spark-2"
			d="M34 26.6 L34.7 28.5 L36.6 29.2 L34.7 29.9 L34 31.8 L33.3 29.9 L31.4 29.2 L33.3 28.5 Z"
			fill="#14b8a6"
		/>

		<path
			className="coding-spark coding-spark-3"
			d="M188 17.6 L188.65 19.35 L190.4 20 L188.65 20.65 L188 22.4 L187.35 20.65 L185.6 20 L187.35 19.35 Z"
			fill="#0f766e"
		/>
	</svg>
);

export default CodingArt;
