import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";

import "./badminton.css";

const BadmintonArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMid meet"
		className="skill-art-svg skill-anim-badminton"
		aria-hidden="true"
	>
		{/* Full-width pastel court floor & subtle teal/slate markings (x = -120..380) */}
		<g className="badminton-court">
			<rect x="-120" y="79" width="500" height="22" fill="#f0fdfa" />
			<line
				x1="-120"
				y1="79.2"
				x2="380"
				y2="79.2"
				stroke="#ccfbf1"
				strokeWidth="1.2"
			/>
			<line
				x1="-120"
				y1="84"
				x2="380"
				y2="84"
				stroke="#cbd5e1"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			<line
				x1="-120"
				y1="90.5"
				x2="380"
				y2="90.5"
				stroke="#99f6e4"
				strokeWidth="1.2"
				opacity="0.7"
			/>
			{/* Perspective service & back court markings */}
			<line
				x1="14"
				y1="79.2"
				x2="6"
				y2="90.5"
				stroke="#cbd5e1"
				strokeWidth="1.1"
				strokeLinecap="round"
				opacity="0.8"
			/>
			<line
				x1="92"
				y1="79.2"
				x2="88"
				y2="90.5"
				stroke="#99f6e4"
				strokeWidth="1.2"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<line
				x1="124"
				y1="81.8"
				x2="136"
				y2="86"
				stroke="#cbd5e1"
				strokeWidth="1.2"
				strokeLinecap="round"
				strokeDasharray="2.5 2.5"
			/>
			<line
				x1="168"
				y1="79.2"
				x2="172"
				y2="90.5"
				stroke="#99f6e4"
				strokeWidth="1.2"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<line
				x1="246"
				y1="79.2"
				x2="254"
				y2="90.5"
				stroke="#cbd5e1"
				strokeWidth="1.1"
				strokeLinecap="round"
				opacity="0.8"
			/>
		</g>

		{/* Ground shadows */}
		<ellipse
			className="badminton-shadow-stanley"
			cx="34"
			cy="84.2"
			rx="12.5"
			ry="2.6"
			fill="#e2e8f0"
		/>
		<ellipse
			cx="124"
			cy="82.4"
			rx="4.6"
			ry="1.5"
			fill="#cbd5e1"
			opacity="0.72"
		/>
		<ellipse
			cx="136"
			cy="86.2"
			rx="5"
			ry="1.6"
			fill="#cbd5e1"
			opacity="0.78"
		/>
		<ellipse
			className="badminton-shadow-dragon"
			cx="226"
			cy="84.2"
			rx="12"
			ry="2.6"
			fill="#e2e8f0"
		/>

		{/* Hover-only long parabolic flight arcs across the full court */}
		<path
			className="badminton-trail-right"
			d="M 64.5 27.6 Q 130 -7.5 195.5 29.3"
			fill="none"
			stroke="#5eead4"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeDasharray="4 4"
		/>
		<path
			className="badminton-trail-left"
			d="M 195.5 30.7 Q 130 0.2 64.5 29"
			fill="none"
			stroke="#fde047"
			strokeWidth="1.6"
			strokeLinecap="round"
			strokeDasharray="4 4"
		/>

		{/* Hover-only swing swooshes on both sides */}
		<g className="badminton-swoosh-left">
			<path
				d="M 44 24 Q 54.5 22 60 32.5"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.9"
				strokeLinecap="round"
			/>
			<path
				d="M 47 27.8 Q 54 26.8 57.2 33.6"
				fill="none"
				stroke="#5eead4"
				strokeWidth="1.35"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-swoosh-right">
			<path
				d="M 216 26 Q 205.5 24 200 34.5"
				fill="none"
				stroke="#f59e0b"
				strokeWidth="1.9"
				strokeLinecap="round"
			/>
			<path
				d="M 213 29.8 Q 206 28.8 202.8 35.6"
				fill="none"
				stroke="#fde047"
				strokeWidth="1.35"
				strokeLinecap="round"
			/>
		</g>

		{/* Proper 2-pole center badminton net (x = 124..136) */}
		<g className="badminton-net">
			{/* Back/left vertical pole with base plate & top cap */}
			<rect
				x="121.2"
				y="80.2"
				width="5.6"
				height="2.6"
				rx="1"
				fill="#64748b"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
			<line
				x1="124"
				y1="45"
				x2="124"
				y2="80.6"
				stroke="#18181b"
				strokeWidth="3"
				strokeLinecap="round"
			/>
			<line
				x1="124"
				y1="45.6"
				x2="124"
				y2="80"
				stroke="#94a3b8"
				strokeWidth="1.1"
				strokeLinecap="round"
			/>
			<circle
				cx="124"
				cy="44.2"
				r="1.9"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>

			{/* Taut mesh net stretched cleanly between the two poles */}
			<polygon
				points="124,46.2 136,49.4 136,65.8 124,62.6"
				fill="#f0fdfa"
				fillOpacity="0.86"
			/>
			<g stroke="#94a3b8" strokeWidth="0.9" strokeLinecap="round">
				<line x1="126.4" y1="46.84" x2="126.4" y2="63.24" />
				<line x1="128.8" y1="47.48" x2="128.8" y2="63.88" />
				<line x1="131.2" y1="48.12" x2="131.2" y2="64.52" />
				<line x1="133.6" y1="48.76" x2="133.6" y2="65.16" />
				<line x1="124" y1="50.3" x2="136" y2="53.5" />
				<line x1="124" y1="54.4" x2="136" y2="57.6" />
				<line x1="124" y1="58.5" x2="136" y2="61.7" />
			</g>
			<line
				x1="124"
				y1="62.6"
				x2="136"
				y2="65.8"
				stroke="#475569"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
			{/* Crisp white top net tape */}
			<line
				x1="124"
				y1="46.2"
				x2="136"
				y2="49.4"
				stroke="#18181b"
				strokeWidth="3.8"
				strokeLinecap="round"
			/>
			<line
				x1="124"
				y1="46.2"
				x2="136"
				y2="49.4"
				stroke="#ffffff"
				strokeWidth="2"
				strokeLinecap="round"
			/>

			{/* Front/right vertical pole with base plate & top cap */}
			<rect
				x="133"
				y="84"
				width="6"
				height="2.8"
				rx="1.1"
				fill="#475569"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
			<line
				x1="136"
				y1="48.2"
				x2="136"
				y2="84.4"
				stroke="#18181b"
				strokeWidth="3.2"
				strokeLinecap="round"
			/>
			<line
				x1="136"
				y1="48.8"
				x2="136"
				y2="83.8"
				stroke="#cbd5e1"
				strokeWidth="1.2"
				strokeLinecap="round"
			/>
			<circle
				cx="136"
				cy="47.4"
				r="2"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
		</g>

		{/* Chibi Stanley on the far left (x ≈ 34, strike point x ≈ 52) */}
		<g transform="translate(34, 83)">
			<g className="badminton-stanley">
				{/* Back balance arm */}
				<g transform="translate(-6.5, -24.5)">
					<g className="badminton-stanley-backarm">
						<path
							d="M 0 0 C -3 1, -5.5 2.6, -7 4.5 C -7.9 5.6, -6.5 7.5, -4.8 6.7 C -2.8 5.6, -0.8 4.3, 0.9 3.3 Z"
							fill="#ffedd5"
							stroke="#18181b"
							strokeWidth="1.9"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>
				</g>

				{/* Chibi legs with sporty sneaker accents */}
				<path
					d="M -5.8 -11.5 C -6.4 -7.8, -6.6 -3.8, -6 -1.6 C -5.4 -0.1, -2.1 0.1, -1.2 -1.5 C -0.6 -2.8, -1.2 -6.8, -1.6 -11.5 Z"
					fill="#ffedd5"
					stroke="#18181b"
					strokeWidth="1.9"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M -5.7 -2.7 Q -3.6 -1.9 -1.5 -2.7"
					fill="none"
					stroke="#0f766e"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>

				<path
					d="M 1.8 -11.5 C 2.2 -7.3, 2.9 -3.2, 3.8 -1.4 C 4.8 0, 7.9 -0.2, 8.6 -1.9 C 9 -3.6, 7.5 -7.4, 6.2 -11.5 Z"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="1.9"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M 3.6 -2.6 Q 5.9 -1.8 8.2 -2.8"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>

				{/* Signature teal sporty shirt torso */}
				<path
					d="M -7.1 -25.2 C -6.6 -28.2, -3.7 -28.8, 0 -28.8 C 3.7 -28.8, 6.6 -28.2, 7.1 -25.2 L 8 -14.8 C 8.2 -11.7, 5.3 -9.9, 0 -9.9 C -5.3 -9.9, -8.2 -11.7, -8 -14.8 Z"
					fill="#14b8a6"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M -3.4 -27.7 Q 0 -24.7 3.4 -27.7"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M -5.7 -20.1 Q 0 -18.7 5.7 -20.1"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.3"
					strokeLinecap="round"
					opacity="0.85"
				/>
				<path
					d="M -6.8 -15.4 Q 0 -13.7 6.8 -15.4"
					fill="none"
					stroke="#0f766e"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>

				{/* Cute Chibi Stanley head (fluffy black hair + rectangular glasses) */}
				<g transform="translate(0, -38.4) scale(0.9)">
					<ChibiStanleyHead facing="right" expression="happy" />
				</g>

				{/* Stanley's swinging front arm & teal-framed badminton racket */}
				<g transform="translate(6, -24.2)">
					<g className="badminton-stanley-arm">
						<path
							d="M -0.8 -1.4 C 2 -2.2, 4.8 -3.3, 6.5 -4.8 C 7.8 -5.7, 9 -4, 7.9 -2.4 C 6 -0.4, 2.7 1.2, -0.3 1.6 C -1.9 1.8, -2.2 -1.1, -0.8 -1.4 Z"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="1.9"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						{/* Grip, slim shaft & T-joint */}
						<line
							x1="4.8"
							y1="-1.6"
							x2="7.4"
							y2="-5.8"
							stroke="#18181b"
							strokeWidth="2.9"
							strokeLinecap="round"
						/>
						<line
							x1="5.2"
							y1="-2.3"
							x2="7"
							y2="-5.2"
							stroke="#0f766e"
							strokeWidth="1.3"
							strokeLinecap="round"
						/>
						<line
							x1="7.4"
							y1="-5.8"
							x2="9"
							y2="-11.8"
							stroke="#18181b"
							strokeWidth="1.8"
							strokeLinecap="round"
						/>
						<path
							d="M 8.5 -10.3 L 8.1 -13.6 M 8.5 -10.3 L 11.1 -12.6"
							fill="none"
							stroke="#0f766e"
							strokeWidth="1.5"
							strokeLinecap="round"
						/>
						{/* Oval teal-framed racket head with crisp strings */}
						<g transform="translate(10.5, -19.2) rotate(17)">
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="#ffffff"
								fillOpacity="0.9"
							/>
							<g
								stroke="#14b8a6"
								strokeOpacity="0.6"
								strokeWidth="0.75"
								strokeLinecap="round"
							>
								<line x1="-3" y1="-6.6" x2="-3" y2="6.6" />
								<line x1="0" y1="-7.5" x2="0" y2="7.5" />
								<line x1="3" y1="-6.6" x2="3" y2="6.6" />
								<line x1="-4.6" y1="-4" x2="4.6" y2="-4" />
								<line x1="-5.5" y1="0" x2="5.5" y2="0" />
								<line x1="-4.6" y1="4" x2="4.6" y2="4" />
							</g>
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="none"
								stroke="#18181b"
								strokeWidth="2.9"
							/>
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="none"
								stroke="#14b8a6"
								strokeWidth="1.4"
							/>
						</g>
						{/* Cute gripping hand */}
						<circle
							cx="6"
							cy="-3.6"
							r="2.3"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
					</g>
				</g>
			</g>
		</g>

		{/* Cute Mini Nailong (奶龍) opponent on the far right (x ≈ 226, strike point x ≈ 208) */}
		<g transform="translate(226, 83.5)">
			<g className="badminton-dragon">
				<g transform="translate(0, -23) scale(1.1)">
					<MiniDragonBuddy />
				</g>

				{/* Mini Nailong's left arm/paw holding a matching badminton racket */}
				<g transform="translate(-6, -19)">
					<g className="badminton-dragon-arm">
						<path
							d="M 1.3 -0.6 C -1.5 -1.3, -4.2 -2.7, -6 -4.5 C -7.3 -5.5, -8.6 -3.9, -7.4 -2.2 C -5.5 -0.1, -2.4 1.5, 0.8 2.1 C 2.4 2.3, 2.7 -0.3, 1.3 -0.6 Z"
							fill="#fde047"
							stroke="#18181b"
							strokeWidth="1.9"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
						{/* Matching grip, slim shaft & T-joint */}
						<line
							x1="-4.5"
							y1="-2.3"
							x2="-6.9"
							y2="-6.7"
							stroke="#18181b"
							strokeWidth="2.9"
							strokeLinecap="round"
						/>
						<line
							x1="-4.9"
							y1="-3"
							x2="-6.5"
							y2="-6"
							stroke="#0f766e"
							strokeWidth="1.3"
							strokeLinecap="round"
						/>
						<line
							x1="-6.9"
							y1="-6.7"
							x2="-8.5"
							y2="-13.6"
							stroke="#18181b"
							strokeWidth="1.8"
							strokeLinecap="round"
						/>
						<path
							d="M -8.1 -12.1 L -10.5 -14.3 M -8.1 -12.1 L -7.5 -15.4"
							fill="none"
							stroke="#0f766e"
							strokeWidth="1.5"
							strokeLinecap="round"
						/>
						{/* Matching oval teal-framed racket head */}
						<g transform="translate(-10, -21.8) rotate(-17)">
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="#ffffff"
								fillOpacity="0.9"
							/>
							<g
								stroke="#14b8a6"
								strokeOpacity="0.6"
								strokeWidth="0.75"
								strokeLinecap="round"
							>
								<line x1="-3" y1="-6.6" x2="-3" y2="6.6" />
								<line x1="0" y1="-7.5" x2="0" y2="7.5" />
								<line x1="3" y1="-6.6" x2="3" y2="6.6" />
								<line x1="-4.6" y1="-4" x2="4.6" y2="-4" />
								<line x1="-5.5" y1="0" x2="5.5" y2="0" />
								<line x1="-4.6" y1="4" x2="4.6" y2="4" />
							</g>
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="none"
								stroke="#18181b"
								strokeWidth="2.9"
							/>
							<ellipse
								cx="0"
								cy="0"
								rx="5.7"
								ry="7.8"
								fill="none"
								stroke="#14b8a6"
								strokeWidth="1.4"
							/>
						</g>
						{/* Cute yellow dino paw gripping the handle */}
						<circle
							cx="-5.6"
							cy="-4.3"
							r="2.4"
							fill="#fde047"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
					</g>
				</g>
			</g>
		</g>

		{/* Hover-only impact sparkles at Stanley's strike point (x = 52) & Nailong's strike point (x = 208) */}
		<g className="badminton-sparkle-left">
			<path
				d="M 52 30.8 L 53.1 33.9 L 56.2 35 L 53.1 36.1 L 52 39.2 L 50.9 36.1 L 47.8 35 L 50.9 33.9 Z"
				fill="#fde68a"
				stroke="#f59e0b"
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			<path
				d="M 57 30 L 59.5 28 M 58.6 35.1 L 61.5 35.2 M 56.8 40 L 59 42"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.55"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-sparkle-right">
			<path
				d="M 208 32.8 L 209.1 35.9 L 212.2 37 L 209.1 38.1 L 208 41.2 L 206.9 38.1 L 203.8 37 L 206.9 35.9 Z"
				fill="#fde68a"
				stroke="#f59e0b"
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			<path
				d="M 203 32 L 200.5 30 M 201.4 37.1 L 198.5 37.2 M 203.2 42 L 201 44"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.55"
				strokeLinecap="round"
			/>
		</g>

		{/* Crisp white/teal feathered shuttlecock poised gracefully above the center 2-pole net at rest (x = 130, y = 18) */}
		<g transform="translate(130, 18)">
			<g className="badminton-shuttle">
				<path
					d="M 1.9 -2.4 L -6.3 -5.5 C -7.2 -4.2, -7.5 -2.8, -7 -1.7 C -7.6 -0.8, -7.6 0.8, -7 1.7 C -7.5 2.8, -7.2 4.2, -6.3 5.5 L 1.9 2.4 Z"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.65"
					strokeLinejoin="round"
				/>
				<line
					x1="1.1"
					y1="-0.95"
					x2="-6.1"
					y2="-2.3"
					stroke="#94a3b8"
					strokeWidth="0.95"
					strokeLinecap="round"
				/>
				<line
					x1="1.1"
					y1="0.95"
					x2="-6.1"
					y2="2.3"
					stroke="#94a3b8"
					strokeWidth="0.95"
					strokeLinecap="round"
				/>
				<line
					x1="1.2"
					y1="-2.5"
					x2="1.2"
					y2="2.5"
					stroke="#14b8a6"
					strokeWidth="2.1"
					strokeLinecap="round"
				/>
				<path
					d="M 2.1 -2.7 C 5.6 -2.7, 6.7 -1.4, 6.7 0 C 6.7 1.4, 5.6 2.7, 2.1 2.7 Z"
					fill="#ccfbf1"
					stroke="#18181b"
					strokeWidth="1.65"
					strokeLinejoin="round"
				/>
				<circle cx="4.5" cy="-0.95" r="0.7" fill="#ffffff" />
			</g>
		</g>
	</svg>
);

export default BadmintonArt;
