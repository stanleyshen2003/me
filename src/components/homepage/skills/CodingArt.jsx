import React from "react";

import "./coding.css";

const CodingArt = () => (
	<svg
		viewBox="0 0 120 88"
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
				<stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.34" />
				<stop offset="55%" stopColor="#5eead4" stopOpacity="0.14" />
				<stop offset="100%" stopColor="#ccfbf1" stopOpacity="0" />
			</linearGradient>
		</defs>

		{/* Ground shadow */}
		<ellipse cx="60" cy="80.5" rx="48" ry="3" fill="#e2e8f0" opacity="0.75" />

		{/* Soft teal glow cone from laptop screen */}
		<polygon
			className="coding-screen-glow"
			points="74.5,41 70.5,63.2 48,55 51,33"
			fill="url(#coding-screen-glow)"
		/>

		{/* Cozy chair backrest behind chibi */}
		<rect
			x="20.5"
			y="48.5"
			width="7.5"
			height="17.7"
			rx="3.75"
			fill="#cbd5e1"
			stroke="#18181b"
			strokeWidth="2.1"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>

		{/* Tidy desk */}
		<g className="coding-desk">
			<line
				x1="20"
				y1="72.2"
				x2="20"
				y2="79.5"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<line
				x1="100"
				y1="72.2"
				x2="100"
				y2="79.5"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<rect
				x="11"
				y="66.2"
				width="98"
				height="6"
				rx="3"
				fill="#f1f5f9"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			<line
				x1="14"
				y1="70.4"
				x2="106"
				y2="70.4"
				stroke="#cbd5e1"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
		</g>

		{/* Open teal-glowing laptop */}
		<g className="coding-laptop">
			{/* Keyboard base */}
			<rect
				x="54"
				y="63.2"
				width="32"
				height="3"
				rx="1.5"
				fill="#cbd5e1"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
			<line
				x1="57"
				y1="63.2"
				x2="68.5"
				y2="63.2"
				stroke="#64748b"
				strokeWidth="1.2"
				strokeDasharray="2 2"
				strokeLinecap="round"
			/>
			{/* Tilted dark glowing screen */}
			<path
				d="M76.7 40.5 L88.5 40.5 Q90.7 40.5 90.3 42.6 L86.4 61.3 Q86 63.2 84 63.2 L72.2 63.2 Q70.2 63.2 70.6 61.3 L74.5 42.6 Q74.9 40.5 76.7 40.5 Z"
				fill="#0f172a"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinejoin="round"
			/>
			{/* Glowing teal code lines on screen */}
			<line
				x1="76.8"
				y1="45.2"
				x2="84.8"
				y2="45.2"
				stroke="#5eead4"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="77.8"
				y1="49"
				x2="83.2"
				y2="49"
				stroke="#ccfbf1"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="75.4"
				y1="52.8"
				x2="84.4"
				y2="52.8"
				stroke="#14b8a6"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				x1="74.6"
				y1="56.6"
				x2="79.6"
				y2="56.6"
				stroke="#5eead4"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<line
				className="coding-cursor"
				x1="81.6"
				y1="56.6"
				x2="83"
				y2="56.6"
				stroke="#ccfbf1"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</g>

		{/* Far / left chibi arm & paw (behind torso, over keyboard) */}
		<g className="coding-hand-left">
			<path
				d="M47.5 52.5 L60.5 58 C62 58.7 62.2 61 60.5 61.8 L47 57.6 Z"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<ellipse
				cx="62.2"
				cy="60.6"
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
				d="M29.5 47.5 C26.5 49.5 26.8 54.5 31 55.5 L35 51 Z"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Main hoodie body */}
			<path
				d="M32 51 C32 47.5 36.2 46 41.2 46 C46.4 46 50.4 48.2 51 52.2 L52.2 66.2 L30.5 66.2 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			{/* Subtle teal shadow band */}
			<path
				d="M33.2 51.5 C33.5 49.2 35.5 48 37.8 47.6 L36.2 65 L31.7 65 Z"
				fill="#0f766e"
				opacity="0.4"
			/>
			{/* Mint hoodie collar & drawstrings */}
			<path
				d="M37.5 48.2 Q42 51 46.5 48.6"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="42.5"
				y1="50.2"
				x2="42.5"
				y2="55.2"
				stroke="#ccfbf1"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			<line
				x1="45.8"
				y1="50"
				x2="46.2"
				y2="54.2"
				stroke="#ccfbf1"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</g>

		{/* Near / right chibi arm & paw (in front of torso, over keyboard) */}
		<g className="coding-hand-right">
			<path
				d="M38.5 53.2 C43.5 53.5 50 57 55.2 59.6 C56.6 60.4 56.2 62.8 54.4 63.1 C48.8 62.9 42.5 60.4 37.8 58.4 C36.2 57.6 36.5 53.1 38.5 53.2 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<ellipse
				cx="56.8"
				cy="61.5"
				rx="3.4"
				ry="2.5"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.1"
			/>
		</g>

		{/* Chibi bean head */}
		<g className="coding-head">
			<circle
				cx="41.5"
				cy="36.5"
				r="12"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			{/* Soft rosy cheeks */}
			<ellipse
				cx="38.2"
				cy="40.6"
				rx="2.2"
				ry="1.25"
				fill="#fda4af"
				opacity="0.75"
			/>
			<ellipse
				cx="50"
				cy="40.6"
				rx="1.9"
				ry="1.15"
				fill="#fda4af"
				opacity="0.75"
			/>
			{/* Focused happy smile */}
			<path
				d="M43.2 41.1 Q45 42.9 46.8 41.1"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
			{/* Adorable dot eyes */}
			<circle cx="41.2" cy="36.6" r="1.35" fill="#18181b" />
			<circle cx="48.2" cy="36.6" r="1.35" fill="#18181b" />
			{/* Subtle cute glasses */}
			<circle
				cx="40.8"
				cy="36.5"
				r="3"
				fill="#ccfbf1"
				fillOpacity="0.3"
				stroke="#18181b"
				strokeWidth="1.15"
			/>
			<circle
				cx="47.8"
				cy="36.5"
				r="3"
				fill="#ccfbf1"
				fillOpacity="0.3"
				stroke="#18181b"
				strokeWidth="1.15"
			/>
			<path
				d="M43.8 36.4 Q44.3 35.9 44.8 36.4"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.15"
				strokeLinecap="round"
			/>
			<line
				x1="37.8"
				y1="36"
				x2="30.6"
				y2="34.8"
				stroke="#18181b"
				strokeWidth="1.15"
				strokeLinecap="round"
			/>
		</g>

		{/* Tiny steaming coffee mug */}
		<g className="coding-mug">
			<path
				d="M103.8 57.6 C107.6 57.6 107.6 63.2 103.5 63.2"
				fill="none"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<path
				d="M94.2 56.2 C94.2 55.4 94.8 54.8 95.6 54.8 L103.2 54.8 C104 54.8 104.6 55.4 104.6 56.2 L104.1 63.5 C103.9 65.1 102.7 66.2 101.1 66.2 L97.7 66.2 C96.1 66.2 94.9 65.1 94.7 63.5 Z"
				fill="#ffffff"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinejoin="round"
			/>
			<rect x="95.4" y="58.6" width="8" height="3.2" rx="1" fill="#ccfbf1" />
			<line
				x1="96.6"
				y1="60.2"
				x2="102.2"
				y2="60.2"
				stroke="#14b8a6"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
		</g>

		{/* Steam wisps curling above mug */}
		<path
			className="coding-steam coding-steam-1"
			d="M97.4 52 C96.1 50 98.7 48.2 97.4 46"
			fill="none"
			stroke="#94a3b8"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
		<path
			className="coding-steam coding-steam-2"
			d="M101.4 52.5 C100.2 50.5 102.6 48.9 101.4 47"
			fill="none"
			stroke="#94a3b8"
			strokeWidth="1.5"
			strokeLinecap="round"
		/>

		{/* Floating code symbols & sparks (pop up on hover/focus) */}
		<g className="coding-sym coding-sym-1">
			<path
				d="M71.8 23.2 L68.6 26 L71.8 28.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M76.2 23.2 L79.4 26 L76.2 28.8"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<g className="coding-sym coding-sym-2">
			<path
				d="M88.2 25.8 C86.7 25.8 86.7 27.9 85.4 28.8 C86.7 29.7 86.7 31.8 88.2 31.8"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M91.8 25.8 C93.3 25.8 93.3 27.9 94.6 28.8 C93.3 29.7 93.3 31.8 91.8 31.8"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</g>

		<path
			className="coding-spark coding-spark-1"
			d="M64 27.8 L64.85 30.15 L67.2 31 L64.85 31.85 L64 34.2 L63.15 31.85 L60.8 31 L63.15 30.15 Z"
			fill="#14b8a6"
		/>

		<path
			className="coding-spark coding-spark-2"
			d="M83 15.6 L83.65 17.35 L85.4 18 L83.65 18.65 L83 20.4 L82.35 18.65 L80.6 18 L82.35 17.35 Z"
			fill="#0f766e"
		/>
	</svg>
);

export default CodingArt;
