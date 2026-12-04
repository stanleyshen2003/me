import React from "react";

import "./badminton.css";

const BadmintonArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-badminton"
		aria-hidden="true"
	>
		{/* Subtle court baseline & soft pastel ground shadows */}
		<line
			x1="10"
			y1="78.5"
			x2="112"
			y2="78.5"
			stroke="#e2e8f0"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
		<ellipse
			className="badminton-shadow"
			cx="34"
			cy="78.5"
			rx="13.5"
			ry="3.1"
			fill="#e2e8f0"
		/>
		<ellipse cx="101" cy="78.5" rx="7.5" ry="2.2" fill="#e2e8f0" />

		{/* Subtle elevated badminton net on the right */}
		<g className="badminton-net">
			<rect
				x="89.5"
				y="48.5"
				width="15"
				height="14.5"
				rx="1"
				fill="#f0fdfa"
				opacity="0.7"
			/>
			<g stroke="#cbd5e1" strokeWidth="1" strokeLinecap="round">
				<line x1="92.5" y1="48.5" x2="92.5" y2="63" />
				<line x1="96" y1="48.5" x2="96" y2="63" />
				<line x1="99.5" y1="48.5" x2="99.5" y2="63" />
				<line x1="102.5" y1="48.5" x2="102.5" y2="63" />
				<line x1="89.5" y1="52.5" x2="104.5" y2="52.5" />
				<line x1="89.5" y1="56.5" x2="104.5" y2="56.5" />
				<line x1="89.5" y1="60.5" x2="104.5" y2="60.5" />
			</g>
			<path
				d="M 89.5 48.5 V 63 H 104.5"
				fill="none"
				stroke="#94a3b8"
				strokeWidth="1.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<rect
				x="88.5"
				y="45.8"
				width="17"
				height="3.2"
				rx="1.4"
				fill="#ffffff"
				stroke="#64748b"
				strokeWidth="1.4"
			/>
			<line
				x1="105"
				y1="45"
				x2="105"
				y2="77.5"
				stroke="#64748b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<circle
				cx="105"
				cy="44.5"
				r="2"
				fill="#14b8a6"
				stroke="#0f766e"
				strokeWidth="1.2"
			/>
		</g>

		{/* Hover-only flight trail, swing swoosh & impact sparkles */}
		<path
			className="badminton-trail"
			d="M 76 17 Q 90 9 102 18"
			fill="none"
			stroke="#99f6e4"
			strokeWidth="1.7"
			strokeLinecap="round"
			strokeDasharray="4 4"
		/>

		<g className="badminton-swoosh">
			<path
				d="M 46 14 Q 60 9 70 19"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<path
				d="M 50 18 Q 59 15 65 21"
				fill="none"
				stroke="#5eead4"
				strokeWidth="1.5"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-sparkle">
			<path
				d="M 68 20.4 L 69.2 23.8 L 72.6 25 L 69.2 26.2 L 68 29.6 L 66.8 26.2 L 63.4 25 L 66.8 23.8 Z"
				fill="#fde68a"
				stroke="#f59e0b"
				strokeWidth="0.9"
				strokeLinejoin="round"
			/>
			<path
				d="M 73.5 19.5 L 76.2 17.4 M 75.2 25.4 L 78.2 25.6 M 72.6 30.8 L 75 32.8"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
		</g>

		<g className="badminton-bounce-pop">
			<path
				d="M 111 21.5 L 113.8 19.5 M 112.4 26.5 L 115.2 26.5 M 111.2 31.2 L 113.8 33"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
		</g>

		{/* Canonical Chibi Bean Badminton Player */}
		<g className="badminton-player">
			{/* Back balance arm */}
			<g className="badminton-arm-back">
				<path
					d="M 25.6 52.2 C 22.4 53.2, 19.6 55, 17.8 57 C 16.6 58.2, 18.2 60.4, 20 59.6 C 22.2 58.4, 24.4 57, 26.4 55.8 Z"
					fill="#ffedd5"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</g>

			{/* Chibi legs with subtle sporty sneaker tips */}
			<path
				d="M 26.8 66.5 C 26 70, 25.8 73.6, 26.5 75.5 C 27.2 77, 30.6 77.2, 31.6 75.6 C 32.2 74.4, 31.6 70.5, 31.2 66.5 Z"
				fill="#ffedd5"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 26.8 74.4 Q 29 75.2 31.2 74.4"
				fill="none"
				stroke="#0f766e"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>

			<path
				d="M 35.8 66.5 C 36.2 70.5, 36.8 74.2, 37.8 75.8 C 38.8 77.2, 42.2 77, 42.8 75.3 C 43.3 73.6, 41.6 70, 40.4 66.5 Z"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 37.6 74.5 Q 40 75.2 42.4 74.2"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>

			{/* Signature teal sporty shirt bean torso */}
			<path
				d="M 25.2 52.2 C 25.8 49, 29.2 48.2, 34 48.2 C 38.8 48.2, 42.2 49, 42.8 52.2 L 43.8 63.5 C 44 66.8, 40.6 68.8, 34 68.8 C 27.4 68.8, 24 66.8, 24.2 63.5 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 30 49.4 Q 34 52.6 38 49.4"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.9"
				strokeLinecap="round"
			/>
			<path
				d="M 26.8 57.5 Q 34 59 41.2 57.5"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.5"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<path
				d="M 25.6 62.6 Q 34 64.4 42.4 62.6"
				fill="none"
				stroke="#0f766e"
				strokeWidth="2.5"
				strokeLinecap="round"
			/>

			{/* Soft round chibi head with sporty teal headband */}
			<g className="badminton-head">
				<circle
					cx="34"
					cy="38.5"
					r="12"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.2"
				/>

				{/* Sporty teal headband hugging the head arc */}
				<path
					d="M 25.7 29.8 Q 34 27.6 42.3 29.8 A 12 12 0 0 1 44.4 32.5 Q 34 30.2 23.6 32.5 A 12 12 0 0 1 25.7 29.8 Z"
					fill="#0f766e"
					stroke="#18181b"
					strokeWidth="1.8"
					strokeLinejoin="round"
				/>
				<path
					d="M 28.4 30.4 Q 34 29 39.6 30.4"
					fill="none"
					stroke="#5eead4"
					strokeWidth="1.2"
					strokeLinecap="round"
					opacity="0.8"
				/>

				{/* Adorable dot eyes */}
				<circle cx="32.4" cy="38.8" r="1.5" fill="#18181b" />
				<circle cx="40.2" cy="38.3" r="1.5" fill="#18181b" />

				{/* Soft rosy pink cheeks */}
				<ellipse
					cx="29.6"
					cy="42.2"
					rx="2.3"
					ry="1.35"
					fill="#fda4af"
					opacity="0.75"
				/>
				<ellipse
					cx="42.3"
					cy="41.7"
					rx="2"
					ry="1.25"
					fill="#fda4af"
					opacity="0.75"
				/>

				{/* Cute happy smile */}
				<path
					d="M 34.7 42.1 Q 36.8 44.2 38.8 41.9"
					fill="none"
					stroke="#18181b"
					strokeWidth="1.75"
					strokeLinecap="round"
				/>
			</g>

			{/* Swinging front arm & teal-framed badminton racket */}
			<g className="badminton-racket-arm">
				<path
					d="M 40 51.4 C 43 50.6, 46.5 49.4, 48.6 47.6 C 50.2 46.6, 51.6 48.5, 50.4 50.3 C 48.2 52.6, 44.2 54.4, 40.6 55 C 38.8 55.2, 38.4 51.8, 40 51.4 Z"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>

				{/* Racket grip, shaft & T-joint */}
				<line
					x1="46.8"
					y1="51.2"
					x2="51.2"
					y2="46"
					stroke="#18181b"
					strokeWidth="3.2"
					strokeLinecap="round"
				/>
				<line
					x1="47.4"
					y1="50.5"
					x2="50.6"
					y2="46.7"
					stroke="#0f766e"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
				<line
					x1="51.2"
					y1="46"
					x2="58.2"
					y2="37.4"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<path
					d="M 56.8 39.1 L 58.6 34.8 M 56.8 39.1 L 60.6 37.3"
					fill="none"
					stroke="#0f766e"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>

				{/* Oval teal-framed racket head with criss-cross strings */}
				<g transform="translate(63.6, 30) rotate(38)">
					<ellipse
						cx="0"
						cy="0"
						rx="7.1"
						ry="9.6"
						fill="#ffffff"
						fillOpacity="0.9"
					/>
					<g
						stroke="#14b8a6"
						strokeOpacity="0.6"
						strokeWidth="0.9"
						strokeLinecap="round"
					>
						<line x1="-4.2" y1="-7.6" x2="-4.2" y2="7.6" />
						<line x1="-1.4" y1="-9.2" x2="-1.4" y2="9.2" />
						<line x1="1.4" y1="-9.2" x2="1.4" y2="9.2" />
						<line x1="4.2" y1="-7.6" x2="4.2" y2="7.6" />
						<line x1="-5.6" y1="-5.4" x2="5.6" y2="-5.4" />
						<line x1="-6.8" y1="-1.8" x2="6.8" y2="-1.8" />
						<line x1="-6.8" y1="1.8" x2="6.8" y2="1.8" />
						<line x1="-5.6" y1="5.4" x2="5.6" y2="5.4" />
					</g>
					<ellipse
						cx="0"
						cy="0"
						rx="7.1"
						ry="9.6"
						fill="none"
						stroke="#18181b"
						strokeWidth="3.2"
					/>
					<ellipse
						cx="0"
						cy="0"
						rx="7.1"
						ry="9.6"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="1.7"
					/>
				</g>

				{/* Cute chibi hand gripping the handle */}
				<circle
					cx="48.8"
					cy="48.6"
					r="2.5"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2"
				/>
			</g>
		</g>

		{/* Crisp white/teal feathered shuttlecock poised in the air */}
		<g transform="translate(77, 29)">
			<g className="badminton-shuttle">
				<path
					d="M -2.2 -2.7 L 6.8 -6 C 7.7 -4.6, 8.1 -3.1, 7.6 -1.9 C 8.3 -0.9, 8.3 0.9, 7.6 1.9 C 8.1 3.1, 7.7 4.6, 6.8 6 L -2.2 2.7 Z"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.8"
					strokeLinejoin="round"
				/>
				<line
					x1="-1.2"
					y1="-1.1"
					x2="6.7"
					y2="-2.6"
					stroke="#94a3b8"
					strokeWidth="1"
					strokeLinecap="round"
				/>
				<line
					x1="-1.2"
					y1="1.1"
					x2="6.7"
					y2="2.6"
					stroke="#94a3b8"
					strokeWidth="1"
					strokeLinecap="round"
				/>
				<line
					x1="-1.3"
					y1="-2.9"
					x2="-1.3"
					y2="2.9"
					stroke="#14b8a6"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<path
					d="M -2.4 -3 C -6.2 -3, -7.4 -1.5, -7.4 0 C -7.4 1.5, -6.2 3, -2.4 3 Z"
					fill="#ccfbf1"
					stroke="#18181b"
					strokeWidth="1.8"
					strokeLinejoin="round"
				/>
				<circle cx="-5.2" cy="-1.1" r="0.7" fill="#ffffff" />
			</g>
		</g>
	</svg>
);

export default BadmintonArt;
