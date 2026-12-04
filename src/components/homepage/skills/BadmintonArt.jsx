import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";

import "./badminton.css";

const BadmintonArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-badminton"
		aria-hidden="true"
	>
		{/* Soft pastel court floor & baseline */}
		<ellipse cx="60" cy="78.2" rx="52" ry="4.6" fill="#f0fdfa" />
		<line
			x1="7"
			y1="78.5"
			x2="113"
			y2="78.5"
			stroke="#cbd5e1"
			strokeWidth="1.5"
			strokeLinecap="round"
		/>
		<line
			x1="54.5"
			y1="75.8"
			x2="65.5"
			y2="80"
			stroke="#cbd5e1"
			strokeWidth="1.1"
			strokeLinecap="round"
			strokeDasharray="2 2"
		/>

		{/* Ground shadows */}
		<ellipse
			className="badminton-shadow-stanley"
			cx="21"
			cy="78.5"
			rx="11.5"
			ry="2.5"
			fill="#e2e8f0"
		/>
		<ellipse cx="54.5" cy="76.2" rx="4.2" ry="1.4" fill="#cbd5e1" opacity="0.7" />
		<ellipse cx="65.5" cy="80.2" rx="4.6" ry="1.5" fill="#cbd5e1" opacity="0.75" />
		<ellipse
			className="badminton-shadow-dragon"
			cx="96.5"
			cy="78.5"
			rx="11"
			ry="2.5"
			fill="#e2e8f0"
		/>

		{/* Hover-only rally flight arcs over the net */}
		<path
			className="badminton-trail-right"
			d="M 41 27 Q 59.5 7.5 78 28"
			fill="none"
			stroke="#5eead4"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeDasharray="3.5 3.5"
		/>
		<path
			className="badminton-trail-left"
			d="M 78 30 Q 59.5 10.5 41 29"
			fill="none"
			stroke="#fde047"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeDasharray="3.5 3.5"
		/>

		{/* Hover-only swing swooshes & impact sparkles on both sides */}
		<g className="badminton-swoosh-left">
			<path
				d="M 29 22 Q 39 20 44 30"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<path
				d="M 32 25.5 Q 38.5 24.5 41.5 31"
				fill="none"
				stroke="#5eead4"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-swoosh-right">
			<path
				d="M 90 24 Q 80 22 75 32"
				fill="none"
				stroke="#f59e0b"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<path
				d="M 87 27.5 Q 80.5 26.5 77.5 33"
				fill="none"
				stroke="#fde047"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
		</g>

		{/* Two-pole center badminton net in 3/4 perspective (x = 54.5..65.5) */}
		<g className="badminton-net">
			{/* Back/left vertical pole with base & top cap */}
			<rect
				x="52"
				y="74.4"
				width="5"
				height="2.4"
				rx="1"
				fill="#64748b"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
			<line
				x1="54.5"
				y1="43"
				x2="54.5"
				y2="74.8"
				stroke="#18181b"
				strokeWidth="2.8"
				strokeLinecap="round"
			/>
			<line
				x1="54.5"
				y1="43.5"
				x2="54.5"
				y2="74.2"
				stroke="#94a3b8"
				strokeWidth="1"
				strokeLinecap="round"
			/>
			<circle
				cx="54.5"
				cy="42.4"
				r="1.7"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>

			{/* Taut mesh net stretched cleanly between the two poles */}
			<polygon
				points="54.5,44.2 65.5,47.8 65.5,62.4 54.5,58.8"
				fill="#f0fdfa"
				fillOpacity="0.82"
			/>
			<g stroke="#94a3b8" strokeWidth="0.9" strokeLinecap="round">
				<line x1="57.25" y1="45.1" x2="57.25" y2="59.7" />
				<line x1="60" y1="46" x2="60" y2="60.6" />
				<line x1="62.75" y1="46.9" x2="62.75" y2="61.5" />
				<line x1="54.5" y1="47.8" x2="65.5" y2="51.4" />
				<line x1="54.5" y1="51.5" x2="65.5" y2="55.1" />
				<line x1="54.5" y1="55.2" x2="65.5" y2="58.8" />
			</g>
			<line
				x1="54.5"
				y1="58.8"
				x2="65.5"
				y2="62.4"
				stroke="#475569"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
			{/* Crisp white top net tape */}
			<line
				x1="54.5"
				y1="44.2"
				x2="65.5"
				y2="47.8"
				stroke="#18181b"
				strokeWidth="3.6"
				strokeLinecap="round"
			/>
			<line
				x1="54.5"
				y1="44.2"
				x2="65.5"
				y2="47.8"
				stroke="#ffffff"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>

			{/* Front/right vertical pole with base & top cap */}
			<rect
				x="62.8"
				y="78.4"
				width="5.4"
				height="2.6"
				rx="1.1"
				fill="#475569"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
			<line
				x1="65.5"
				y1="46.4"
				x2="65.5"
				y2="78.8"
				stroke="#18181b"
				strokeWidth="3"
				strokeLinecap="round"
			/>
			<line
				x1="65.5"
				y1="47"
				x2="65.5"
				y2="78.2"
				stroke="#cbd5e1"
				strokeWidth="1.1"
				strokeLinecap="round"
			/>
			<circle
				cx="65.5"
				cy="45.8"
				r="1.8"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
		</g>

		{/* Chibi Stanley on the left (x ≈ 21) */}
		<g className="badminton-stanley">
			{/* Back balance arm */}
			<g transform="translate(15, 53.5)">
				<g className="badminton-stanley-backarm">
					<path
						d="M 0 0 C -2.8 0.9, -5.2 2.4, -6.6 4.2 C -7.5 5.2, -6.1 7.1, -4.5 6.3 C -2.7 5.3, -0.8 4.1, 0.8 3.1 Z"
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
				d="M 15.6 65.5 C 15 69, 14.8 72.8, 15.4 74.8 C 16 76.2, 19.1 76.4, 20 74.9 C 20.5 73.7, 20 70, 19.6 65.5 Z"
				fill="#ffedd5"
				stroke="#18181b"
				strokeWidth="1.9"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 15.7 73.7 Q 17.7 74.4 19.7 73.7"
				fill="none"
				stroke="#0f766e"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>

			<path
				d="M 22.8 65.5 C 23.2 69.5, 23.8 73.4, 24.7 75 C 25.6 76.3, 28.6 76.1, 29.2 74.5 C 29.6 72.9, 28.2 69.4, 27 65.5 Z"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="1.9"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 24.5 73.8 Q 26.7 74.5 28.8 73.6"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>

			{/* Signature teal sporty shirt torso */}
			<path
				d="M 14.3 52.8 C 14.8 50, 17.5 49.4, 21 49.4 C 24.5 49.4, 27.2 50, 27.7 52.8 L 28.5 62.6 C 28.7 65.5, 26 67.2, 21 67.2 C 16 67.2, 13.3 65.5, 13.5 62.6 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 17.8 50.4 Q 21 53.2 24.2 50.4"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<path
				d="M 15.6 57.6 Q 21 58.9 26.4 57.6"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.3"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<path
				d="M 14.6 62 Q 21 63.6 27.4 62"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>

			{/* Cute Chibi Stanley head (fluffy black hair + rectangular glasses) */}
			<g transform="translate(21, 40.5) scale(0.84)">
				<ChibiStanleyHead facing="right" expression="happy" />
			</g>

			{/* Stanley's swinging front arm & teal-framed badminton racket */}
			<g transform="translate(26.5, 54)">
				<g className="badminton-stanley-arm">
					<path
						d="M -0.8 -1.4 C 1.8 -2.1, 4.4 -3.1, 6 -4.5 C 7.2 -5.3, 8.3 -3.7, 7.3 -2.2 C 5.5 -0.4, 2.5 1.1, -0.3 1.5 C -1.8 1.7, -2.1 -1.1, -0.8 -1.4 Z"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="1.9"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					{/* Grip, slim shaft & T-joint */}
					<line
						x1="4.4"
						y1="-1.5"
						x2="6.8"
						y2="-5.4"
						stroke="#18181b"
						strokeWidth="2.8"
						strokeLinecap="round"
					/>
					<line
						x1="4.8"
						y1="-2.2"
						x2="6.4"
						y2="-4.8"
						stroke="#0f766e"
						strokeWidth="1.3"
						strokeLinecap="round"
					/>
					<line
						x1="6.8"
						y1="-5.4"
						x2="8.2"
						y2="-10.6"
						stroke="#18181b"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
					<path
						d="M 7.8 -9.2 L 7.4 -12.3 M 7.8 -9.2 L 10.2 -11.3"
						fill="none"
						stroke="#0f766e"
						strokeWidth="1.5"
						strokeLinecap="round"
					/>
					{/* Oval teal-framed racket head with crisp strings */}
					<g transform="translate(9.4, -17.4) rotate(18)">
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="#ffffff"
							fillOpacity="0.9"
						/>
						<g
							stroke="#14b8a6"
							strokeOpacity="0.6"
							strokeWidth="0.75"
							strokeLinecap="round"
						>
							<line x1="-2.8" y1="-6.2" x2="-2.8" y2="6.2" />
							<line x1="0" y1="-7.1" x2="0" y2="7.1" />
							<line x1="2.8" y1="-6.2" x2="2.8" y2="6.2" />
							<line x1="-4.4" y1="-3.8" x2="4.4" y2="-3.8" />
							<line x1="-5.2" y1="0" x2="5.2" y2="0" />
							<line x1="-4.4" y1="3.8" x2="4.4" y2="3.8" />
						</g>
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="none"
							stroke="#18181b"
							strokeWidth="2.8"
						/>
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="none"
							stroke="#14b8a6"
							strokeWidth="1.4"
						/>
					</g>
					{/* Cute gripping hand */}
					<circle
						cx="5.6"
						cy="-3.4"
						r="2.2"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
				</g>
			</g>
		</g>

		{/* Cute Mini Nailong (奶龍) opponent on the right (x ≈ 96) */}
		<g className="badminton-dragon">
			<g transform="translate(96, 56) scale(1.04)">
				<MiniDragonBuddy />
			</g>

			{/* Mini Nailong's left arm/paw holding a matching badminton racket */}
			<g transform="translate(90.5, 61.5)">
				<g className="badminton-dragon-arm">
					<path
						d="M 1.2 -0.6 C -1.4 -1.2, -3.9 -2.5, -5.6 -4.2 C -6.8 -5.1, -8 -3.6, -6.9 -2.1 C -5.1 -0.1, -2.2 1.4, 0.7 2 C 2.2 2.2, 2.5 -0.3, 1.2 -0.6 Z"
						fill="#fde047"
						stroke="#18181b"
						strokeWidth="1.9"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					{/* Matching grip, slim shaft & T-joint */}
					<line
						x1="-4.2"
						y1="-2.2"
						x2="-6.4"
						y2="-6.3"
						stroke="#18181b"
						strokeWidth="2.8"
						strokeLinecap="round"
					/>
					<line
						x1="-4.6"
						y1="-2.9"
						x2="-6"
						y2="-5.6"
						stroke="#0f766e"
						strokeWidth="1.3"
						strokeLinecap="round"
					/>
					<line
						x1="-6.4"
						y1="-6.3"
						x2="-7.8"
						y2="-12.5"
						stroke="#18181b"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
					<path
						d="M -7.4 -11.1 L -9.6 -13.1 M -7.4 -11.1 L -6.8 -14.2"
						fill="none"
						stroke="#0f766e"
						strokeWidth="1.5"
						strokeLinecap="round"
					/>
					{/* Matching oval teal-framed racket head */}
					<g transform="translate(-8.6, -19.6) rotate(-18)">
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="#ffffff"
							fillOpacity="0.9"
						/>
						<g
							stroke="#14b8a6"
							strokeOpacity="0.6"
							strokeWidth="0.75"
							strokeLinecap="round"
						>
							<line x1="-2.8" y1="-6.2" x2="-2.8" y2="6.2" />
							<line x1="0" y1="-7.1" x2="0" y2="7.1" />
							<line x1="2.8" y1="-6.2" x2="2.8" y2="6.2" />
							<line x1="-4.4" y1="-3.8" x2="4.4" y2="-3.8" />
							<line x1="-5.2" y1="0" x2="5.2" y2="0" />
							<line x1="-4.4" y1="3.8" x2="4.4" y2="3.8" />
						</g>
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="none"
							stroke="#18181b"
							strokeWidth="2.8"
						/>
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="7.4"
							fill="none"
							stroke="#14b8a6"
							strokeWidth="1.4"
						/>
					</g>
					{/* Cute yellow dino paw gripping the handle */}
					<circle
						cx="-5.2"
						cy="-4"
						r="2.3"
						fill="#fde047"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
				</g>
			</g>
		</g>

		{/* Hover-only impact sparkles at Stanley's strings (x ≈ 36) & Nailong's strings (x ≈ 82) */}
		<g className="badminton-sparkle-left">
			<path
				d="M 36.5 29.4 L 37.5 32.3 L 40.4 33.3 L 37.5 34.3 L 36.5 37.2 L 35.5 34.3 L 32.6 33.3 L 35.5 32.3 Z"
				fill="#fde68a"
				stroke="#f59e0b"
				strokeWidth="0.85"
				strokeLinejoin="round"
			/>
			<path
				d="M 41.2 28.6 L 43.4 26.8 M 42.6 33.5 L 45.2 33.6 M 40.8 38 L 42.8 39.8"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-sparkle-right">
			<path
				d="M 81.8 30.8 L 82.8 33.7 L 85.7 34.7 L 82.8 35.7 L 81.8 38.6 L 80.8 35.7 L 77.9 34.7 L 80.8 33.7 Z"
				fill="#fde68a"
				stroke="#f59e0b"
				strokeWidth="0.85"
				strokeLinejoin="round"
			/>
			<path
				d="M 77.1 30 L 74.9 28.2 M 75.7 34.9 L 73.1 35 M 77.5 39.4 L 75.5 41.2"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</g>

		{/* Crisp white/teal feathered shuttlecock poised gracefully above the net at rest */}
		<g transform="translate(60, 20)">
			<g className="badminton-shuttle">
				<path
					d="M 1.8 -2.3 L -6 -5.2 C -6.8 -4, -7.1 -2.7, -6.6 -1.6 C -7.2 -0.8, -7.2 0.8, -6.6 1.6 C -7.1 2.7, -6.8 4, -6 5.2 L 1.8 2.3 Z"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
				<line
					x1="1"
					y1="-0.9"
					x2="-5.8"
					y2="-2.2"
					stroke="#94a3b8"
					strokeWidth="0.9"
					strokeLinecap="round"
				/>
				<line
					x1="1"
					y1="0.9"
					x2="-5.8"
					y2="2.2"
					stroke="#94a3b8"
					strokeWidth="0.9"
					strokeLinecap="round"
				/>
				<line
					x1="1.1"
					y1="-2.4"
					x2="1.1"
					y2="2.4"
					stroke="#14b8a6"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<path
					d="M 2 -2.6 C 5.3 -2.6, 6.4 -1.3, 6.4 0 C 6.4 1.3, 5.3 2.6, 2 2.6 Z"
					fill="#ccfbf1"
					stroke="#18181b"
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
				<circle cx="4.3" cy="-0.9" r="0.65" fill="#ffffff" />
			</g>
		</g>
	</svg>
);

export default BadmintonArt;
