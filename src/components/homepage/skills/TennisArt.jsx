import React from "react";

import "./tennis.css";

const TennisArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-tennis"
		aria-hidden="true"
	>
		{/* Soft tennis court ground */}
		<g className="tennis-court">
			<ellipse cx="60" cy="76" rx="48" ry="6" fill="#ccfbf1" opacity="0.65" />
			<line
				x1="12"
				y1="75"
				x2="108"
				y2="75"
				stroke="#cbd5e1"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<line
				x1="28"
				y1="79.5"
				x2="92"
				y2="79.5"
				stroke="#ccfbf1"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</g>

		{/* Ground shadows */}
		<ellipse
			className="tennis-player-shadow"
			cx="40"
			cy="75.5"
			rx="13.5"
			ry="2.8"
			fill="#cbd5e1"
			opacity="0.7"
		/>
		<g transform="translate(92, 75.5)">
			<ellipse
				className="tennis-ball-shadow"
				cx="0"
				cy="0"
				rx="5.4"
				ry="1.7"
				fill="#cbd5e1"
				opacity="0.65"
			/>
		</g>

		{/* Court bounce puff at (86, 75) */}
		<g className="tennis-bounce-puff">
			<path
				d="M 80 73.5 Q 78 71.5 76.5 72.5"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<path
				d="M 92 73.5 Q 94 71.5 95.5 72.5"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
			<ellipse
				cx="86"
				cy="75"
				rx="7"
				ry="2"
				fill="none"
				stroke="#94a3b8"
				strokeWidth="1.4"
				opacity="0.8"
			/>
		</g>

		{/* Forehand swing arc swoosh */}
		<g className="tennis-swing-arc">
			<path
				d="M 81 55 Q 84 37 63 22"
				fill="none"
				stroke="#14b8a6"
				strokeWidth="2.4"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<path
				d="M 76 57 Q 78 42 62 29"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</g>

		{/* Racket-ball impact sparkle */}
		<g className="tennis-impact-burst">
			<line
				x1="79"
				y1="33.5"
				x2="79"
				y2="30"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="84.5"
				y1="36.5"
				x2="87.5"
				y2="34.5"
				stroke="#a3e635"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="85"
				y1="43"
				x2="88.5"
				y2="44.2"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
			/>
		</g>

		{/* Cute zip motion lines behind tennis ball */}
		<g className="tennis-speed-lines">
			<line
				x1="85"
				y1="36"
				x2="96"
				y2="29"
				stroke="#14b8a6"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="90"
				y1="40"
				x2="102"
				y2="32.5"
				stroke="#a3e635"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="86"
				y1="29.5"
				x2="93.5"
				y2="25"
				stroke="#cbd5e1"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>
		</g>

		{/* Chibi bean tennis player */}
		<g className="tennis-player">
			{/* Cute sneakers */}
			<ellipse
				cx="34"
				cy="71.8"
				rx="4.4"
				ry="2.6"
				fill="#ffffff"
				stroke="#18181b"
				strokeWidth="2.2"
			/>
			<ellipse
				cx="46"
				cy="71.8"
				rx="4.4"
				ry="2.6"
				fill="#ffffff"
				stroke="#18181b"
				strokeWidth="2.2"
			/>

			{/* Left balancing arm */}
			<g className="tennis-left-arm">
				<path
					d="M 31.5 53.5 Q 25 55.2 23.6 59 C 23 60.8 25.2 62.2 27.4 61.3 L 31.5 59"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M 27.8 56.6 L 29 59"
					stroke="#ccfbf1"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
			</g>

			{/* Signature teal shirt & sporty shorts */}
			<path
				d="M 30.5 68 C 29.5 58 32 49.5 40 49.5 C 48 49.5 50.5 58 49.5 68 C 49.2 70.3 46.5 71.2 40 71.2 C 33.5 71.2 30.8 70.3 30.5 68 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 30.6 64.5 Q 40 66.2 49.4 64.5 L 49.5 68 C 49.2 70.3 46.5 71.2 40 71.2 C 33.5 71.2 30.8 70.3 30.5 68 Z"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 36.2 50.6 L 40 54.6 L 43.8 50.6"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>

			{/* Fluttering headband tails behind head */}
			<g className="tennis-headband-tails">
				<path
					d="M 28.8 31.2 Q 23.5 29.5 21 32.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="4.2"
					strokeLinecap="round"
				/>
				<path
					d="M 28.8 31.2 Q 23.5 29.5 21 32.5"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
				<path
					d="M 28.5 32.8 Q 24 33.8 22.5 36.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="3.8"
					strokeLinecap="round"
				/>
				<path
					d="M 28.5 32.8 Q 24 33.8 22.5 36.5"
					fill="none"
					stroke="#0f766e"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</g>

			{/* Soft round chibi head */}
			<circle
				cx="40"
				cy="36"
				r="12.5"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.2"
			/>

			{/* Cute teal sweatband */}
			<path
				d="M 29.2 29.6 Q 40 27 50.8 29.6 L 52.1 33.1 Q 40 30.6 27.9 33.1 Z"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<path
				d="M 31.2 30.8 Q 40 29 48.8 30.8"
				fill="none"
				stroke="#ccfbf1"
				strokeWidth="1.2"
				strokeLinecap="round"
			/>

			{/* Determined cute face: eyebrows, dot eyes, rosy cheeks, smile */}
			<path
				d="M 35.4 34.7 L 38.4 35.5"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
			<path
				d="M 46.8 34.7 L 43.8 35.5"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
			<circle cx="37.2" cy="37.8" r="1.55" fill="#18181b" />
			<circle cx="45" cy="37.8" r="1.55" fill="#18181b" />
			<ellipse
				cx="33.8"
				cy="40.6"
				rx="2.5"
				ry="1.5"
				fill="#fda4af"
				opacity="0.75"
			/>
			<ellipse
				cx="47.6"
				cy="40.6"
				rx="2.5"
				ry="1.5"
				fill="#fda4af"
				opacity="0.75"
			/>
			<path
				d="M 39.2 41.2 Q 41.4 43.4 43.8 40.9"
				fill="none"
				stroke="#18181b"
				strokeWidth="1.8"
				strokeLinecap="round"
			/>

			{/* Enthusiastic beginner sweat drop near headband */}
			<g className="tennis-sweat">
				<path
					d="M 24.5 18.8 C 24.5 18.8 27.1 22.3 27.1 23.8 A 2.6 2.6 0 1 1 21.9 23.8 C 21.9 22.3 24.5 18.8 24.5 18.8 Z"
					fill="#ccfbf1"
					stroke="#0f766e"
					strokeWidth="1.6"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</g>

			{/* Right arm + oval tennis racket with crisp strings */}
			<g className="tennis-racket-arm">
				{/* Forearm */}
				<path
					d="M 47.2 53.2 L 56.4 51.6 C 58.6 51.4 59.3 54.8 57.1 55.6 L 47.6 57.2 Z"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M 52.8 53.1 L 53.3 55.2"
					stroke="#ccfbf1"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>

				{/* Tennis racket held in hand */}
				<g transform="translate(57.5, 53) rotate(36)">
					{/* Grip handle */}
					<rect
						x="-1.7"
						y="-4.5"
						width="3.4"
						height="10"
						rx="1.4"
						fill="#0f766e"
						stroke="#18181b"
						strokeWidth="1.9"
					/>
					<line
						x1="-1.2"
						y1="-1.5"
						x2="1.2"
						y2="-0.2"
						stroke="#ccfbf1"
						strokeWidth="0.9"
						strokeLinecap="round"
					/>
					<line
						x1="-1.2"
						y1="1.6"
						x2="1.2"
						y2="2.9"
						stroke="#ccfbf1"
						strokeWidth="0.9"
						strokeLinecap="round"
					/>

					{/* Open V-throat */}
					<path
						d="M -1.4 -4.5 L -4.8 -11.5 M 1.4 -4.5 L 4.8 -11.5"
						fill="none"
						stroke="#18181b"
						strokeWidth="3.6"
						strokeLinecap="round"
					/>
					<path
						d="M -1.4 -4.5 L -4.8 -11.5 M 1.4 -4.5 L 4.8 -11.5"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="1.5"
						strokeLinecap="round"
					/>
					<line
						x1="-3.7"
						y1="-10.2"
						x2="3.7"
						y2="-10.2"
						stroke="#18181b"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>

					{/* Oval head string bed */}
					<ellipse
						cx="0"
						cy="-21"
						rx="8.8"
						ry="11.5"
						fill="#ffffff"
						fillOpacity="0.72"
					/>

					{/* Crisp strings */}
					<g
						stroke="#94a3b8"
						strokeWidth="0.95"
						strokeLinecap="round"
					>
						<line x1="-4.4" y1="-30.9" x2="-4.4" y2="-11.1" />
						<line x1="0" y1="-32.2" x2="0" y2="-9.8" />
						<line x1="4.4" y1="-30.9" x2="4.4" y2="-11.1" />
						<line x1="-7.4" y1="-27.2" x2="7.4" y2="-27.2" />
						<line x1="-8.6" y1="-23.1" x2="8.6" y2="-23.1" />
						<line x1="-8.6" y1="-18.9" x2="8.6" y2="-18.9" />
						<line x1="-7.4" y1="-14.8" x2="7.4" y2="-14.8" />
					</g>

					{/* Oval frame */}
					<ellipse
						cx="0"
						cy="-21"
						rx="8.8"
						ry="11.5"
						fill="none"
						stroke="#18181b"
						strokeWidth="4.2"
					/>
					<ellipse
						cx="0"
						cy="-21"
						rx="8.8"
						ry="11.5"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="1.8"
					/>
				</g>

				{/* Cute hand gripping racket */}
				<circle
					cx="57.5"
					cy="53"
					r="3.1"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.1"
				/>
			</g>
		</g>

		{/* Bright chartreuse/lime tennis ball with white curved seam */}
		<g transform="translate(92, 54)">
			<g className="tennis-ball-wrap">
				<g className="tennis-ball-spin">
					<circle cx="0" cy="0" r="5.6" fill="#bef264" />
					<path
						d="M 3.9 -4.0 A 5.6 5.6 0 0 1 -4.0 3.9 A 6.4 6.4 0 0 0 3.9 -4.0 Z"
						fill="#a3e635"
					/>
					<path
						d="M -3.5 -4.3 Q -0.6 0 -3.5 4.3"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.4"
						strokeLinecap="round"
					/>
					<path
						d="M 3.5 -4.3 Q 0.6 0 3.5 4.3"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.4"
						strokeLinecap="round"
					/>
					<circle
						cx="0"
						cy="0"
						r="5.6"
						fill="none"
						stroke="#18181b"
						strokeWidth="2.1"
					/>
				</g>
			</g>
		</g>
	</svg>
);

export default TennisArt;
