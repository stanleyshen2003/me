import React from "react";

import "./tableTennis.css";

const TableTennisArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-table-tennis"
		aria-hidden="true"
	>
		<defs>
			<linearGradient id="tt-table-top" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" stopColor="#14b8a6" />
				<stop offset="100%" stopColor="#0f766e" />
			</linearGradient>
			<radialGradient id="tt-ball-grad" cx="35%" cy="30%" r="70%">
				<stop offset="0%" stopColor="#fde047" />
				<stop offset="55%" stopColor="#fb923c" />
				<stop offset="100%" stopColor="#ea580c" />
			</radialGradient>
			<clipPath id="tt-head-clip">
				<circle cx="26" cy="36" r="11" />
			</clipPath>
		</defs>

		{/* Soft ground shadows */}
		<ellipse cx="25.5" cy="79.5" rx="13.5" ry="3" fill="#e2e8f0" />
		<ellipse cx="80" cy="80" rx="30" ry="3.4" fill="#e2e8f0" />

		{/* Mini Ping-Pong Table */}
		<g className="tt-table">
			{/* Back table legs */}
			<line
				x1="60.5"
				y1="68.5"
				x2="58.5"
				y2="76.5"
				stroke="#0f766e"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<line
				x1="101.5"
				y1="68.5"
				x2="103.5"
				y2="76.5"
				stroke="#0f766e"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			{/* Front table legs */}
			<line
				x1="54.5"
				y1="68.5"
				x2="51.5"
				y2="79"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<line
				x1="104.5"
				y1="68.5"
				x2="107.5"
				y2="79"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			{/* Subtle leg support bar */}
			<line
				x1="53.2"
				y1="74.5"
				x2="105.8"
				y2="74.5"
				stroke="#94a3b8"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>

			{/* Table front apron & side depth */}
			<polygon
				points="109,65 111,55 111,58.5 109,69"
				fill="#0c5953"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinejoin="round"
			/>
			<rect
				x="48"
				y="65"
				width="61"
				height="4"
				rx="1"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinejoin="round"
			/>

			{/* Table top surface */}
			<polygon
				points="55,55 111,55 109,65 48,65"
				fill="url(#tt-table-top)"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinejoin="round"
			/>

			{/* Crisp white court trim & center line */}
			<line
				x1="51.5"
				y1="60"
				x2="110"
				y2="60"
				stroke="#ffffff"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
			<line
				x1="55.5"
				y1="56.5"
				x2="109.5"
				y2="56.5"
				stroke="#ccfbf1"
				strokeWidth="0.9"
				strokeLinecap="round"
				opacity="0.7"
			/>

			{/* Dynamic ball shadow on table */}
			<ellipse
				className="tt-ball-shadow"
				cx="65"
				cy="60"
				rx="3.4"
				ry="1.15"
				fill="#0c5953"
				opacity="0.28"
			/>

			{/* Crisp bounce rings on the table surface */}
			<g className="tt-bounce-left">
				<ellipse
					cx="64"
					cy="60"
					rx="6.8"
					ry="2.2"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.5"
				/>
				<ellipse
					cx="64"
					cy="60"
					rx="3.6"
					ry="1.15"
					fill="none"
					stroke="#fde047"
					strokeWidth="1.2"
				/>
			</g>
			<g className="tt-bounce-right">
				<ellipse
					cx="96"
					cy="60"
					rx="6.8"
					ry="2.2"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.5"
				/>
				<ellipse
					cx="96"
					cy="60"
					rx="3.6"
					ry="1.15"
					fill="none"
					stroke="#fde047"
					strokeWidth="1.2"
				/>
			</g>

			{/* Sleek Mesh Net */}
			<g className="tt-net">
				<line
					x1="83.5"
					y1="47.5"
					x2="83.5"
					y2="55"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<polygon
					points="83.5,47.5 78.5,56.5 78.5,65 83.5,55"
					fill="#ffffff"
					fillOpacity="0.78"
					stroke="#18181b"
					strokeWidth="1.6"
					strokeLinejoin="round"
				/>
				{/* Mesh grid lines */}
				<line
					x1="81"
					y1="52"
					x2="81"
					y2="60"
					stroke="#64748b"
					strokeWidth="0.85"
					opacity="0.7"
				/>
				<line
					x1="83.2"
					y1="51.2"
					x2="78.8"
					y2="60.4"
					stroke="#64748b"
					strokeWidth="0.85"
					opacity="0.7"
				/>
				{/* Crisp white top net tape */}
				<line
					x1="83.5"
					y1="47.5"
					x2="78.5"
					y2="56.5"
					stroke="#ffffff"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<line
					x1="83.5"
					y1="47.5"
					x2="78.5"
					y2="56.5"
					stroke="#18181b"
					strokeWidth="0.9"
					strokeLinecap="round"
				/>
				{/* Front net post clamp */}
				<line
					x1="78.5"
					y1="56.5"
					x2="78.5"
					y2="66.5"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Chibi Bean Player */}
		<g className="tt-player">
			{/* Planted legs & sporty sneakers */}
			<g className="tt-legs">
				<path
					d="M21 67 L19.5 75.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
				<path
					d="M30 67 L31.5 75.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
				<ellipse
					cx="19"
					cy="77"
					rx="4.2"
					ry="2.3"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="2"
				/>
				<ellipse
					cx="32.5"
					cy="77"
					rx="4.4"
					ry="2.3"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="2"
				/>
				<path
					d="M17.2 76.6 Q19.2 75.5 21.4 76.6"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.2"
					strokeLinecap="round"
				/>
				<path
					d="M30.5 76.6 Q32.7 75.5 34.8 76.6"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.2"
					strokeLinecap="round"
				/>
			</g>

			{/* Leaning upper body */}
			<g className="tt-player-body">
				{/* Back balance arm */}
				<path
					d="M19.5 52.8 Q14.2 54.8 12.8 58.8"
					fill="none"
					stroke="#18181b"
					strokeWidth="6.4"
					strokeLinecap="round"
				/>
				<path
					d="M19.5 52.8 Q14.2 54.8 12.8 58.8"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="2.6"
					strokeLinecap="round"
				/>
				<circle
					cx="12.5"
					cy="59.4"
					r="2.6"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="2.1"
				/>

				{/* Signature teal sporty shirt & shorts */}
				<path
					d="M18.5 52 C17.2 59.5 17.8 66.2 21 67.5 L30.5 67.5 C33.5 66.2 34 59.5 32.8 52 C31.6 48.2 19.6 48.2 18.5 52 Z"
					fill="#14b8a6"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				{/* Sporty shirt hem & collar detail */}
				<path
					d="M18.6 63.2 L32.6 63.2 L30.5 67.5 L21 67.5 Z"
					fill="#0f766e"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinejoin="round"
				/>
				<path
					d="M22.2 49.4 Q26 53 29.8 49.4"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				<line
					x1="20.4"
					y1="57.5"
					x2="31.2"
					y2="57.5"
					stroke="#ccfbf1"
					strokeWidth="1.5"
					strokeLinecap="round"
					opacity="0.85"
				/>

				{/* Soft round chibi head */}
				<g className="tt-head">
					{/* Tiny headband ribbon tails behind head */}
					<path
						d="M15.4 30.8 L11.2 28.8 M15 32.2 L11.4 33.4"
						fill="none"
						stroke="#18181b"
						strokeWidth="3.6"
						strokeLinecap="round"
					/>
					<path
						d="M15.4 30.8 L11.2 28.8 M15 32.2 L11.4 33.4"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="1.6"
						strokeLinecap="round"
					/>
					<circle
						cx="26"
						cy="36"
						r="12"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="2.2"
					/>
					{/* Cute sporty headband clipped cleanly inside head */}
					<g clipPath="url(#tt-head-clip)">
						<path
							d="M14 31.2 Q26 27.4 38 31.2"
							fill="none"
							stroke="#18181b"
							strokeWidth="5.4"
							strokeLinecap="round"
						/>
						<path
							d="M14 31.2 Q26 27.4 38 31.2"
							fill="none"
							stroke="#0f766e"
							strokeWidth="3.2"
							strokeLinecap="round"
						/>
						<path
							d="M14 30.9 Q26 27.1 38 30.9"
							fill="none"
							stroke="#ccfbf1"
							strokeWidth="0.95"
							strokeLinecap="round"
							opacity="0.9"
						/>
					</g>
					{/* Crisp head outline re-stroked cleanly */}
					<circle
						cx="26"
						cy="36"
						r="12"
						fill="none"
						stroke="#18181b"
						strokeWidth="2.2"
					/>
					{/* Adorable dot eyes */}
					<circle cx="24.2" cy="36.8" r="1.55" fill="#18181b" />
					<circle cx="31.2" cy="36.8" r="1.55" fill="#18181b" />
					{/* Soft rosy pink cheeks */}
					<ellipse
						cx="21.2"
						cy="39.5"
						rx="2.3"
						ry="1.35"
						fill="#fda4af"
						opacity="0.75"
					/>
					<ellipse
						cx="33.8"
						cy="39.5"
						rx="2.3"
						ry="1.35"
						fill="#fda4af"
						opacity="0.75"
					/>
					{/* Cute happy smile */}
					<path
						d="M25.8 39.8 Q27.8 42.1 29.9 39.8"
						fill="none"
						stroke="#18181b"
						strokeWidth="1.9"
						strokeLinecap="round"
					/>
				</g>

				{/* Paddle Arm & Coral-Red Ping-Pong Paddle */}
				<g className="tt-paddle-arm">
					{/* Forearm */}
					<path
						d="M31.5 53.2 Q36.2 55.2 40.4 51.4"
						fill="none"
						stroke="#18181b"
						strokeWidth="6.4"
						strokeLinecap="round"
					/>
					<path
						d="M31.5 53.2 Q36.2 55.2 40.4 51.4"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="2.6"
						strokeLinecap="round"
					/>

					{/* Classic coral-red paddle with warm wood handle */}
					<g transform="translate(45.5, 43) rotate(28)">
						<rect
							x="-1.9"
							y="5.2"
							width="3.8"
							height="7.4"
							rx="1.5"
							fill="#f59e0b"
							stroke="#18181b"
							strokeWidth="2"
						/>
						<ellipse
							cx="0"
							cy="0"
							rx="5.4"
							ry="6.5"
							fill="#ef4444"
							stroke="#18181b"
							strokeWidth="2.2"
						/>
						{/* Glossy coral rubber highlight */}
						<path
							d="M-2.2 -3.6 Q0.4 -4.7 2.4 -2"
							fill="none"
							stroke="#f87171"
							strokeWidth="1.8"
							strokeLinecap="round"
						/>
					</g>

					{/* Cute gripping hand */}
					<circle
						cx="40.8"
						cy="51.2"
						r="2.8"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="2.1"
					/>
				</g>
			</g>
		</g>

		{/* Crisp paddle-hit spark lines */}
		<g className="tt-hit-spark">
			<line
				x1="54.5"
				y1="38.5"
				x2="57.5"
				y2="36.2"
				stroke="#fb923c"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
			<line
				x1="56.5"
				y1="43"
				x2="60"
				y2="42.5"
				stroke="#fde047"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
			<line
				x1="54.5"
				y1="47.2"
				x2="57.5"
				y2="49"
				stroke="#fb923c"
				strokeWidth="1.7"
				strokeLinecap="round"
			/>
		</g>

		{/* Warm-Orange Ping-Pong Ball (perched mid-rally at rest) */}
		<g className="tt-ball-x">
			<g className="tt-ball-y">
				<g className="tt-ball-shape">
					<circle
						cx="65"
						cy="32"
						r="3.8"
						fill="url(#tt-ball-grad)"
						stroke="#18181b"
						strokeWidth="1.9"
					/>
					<circle
						cx="63.7"
						cy="30.6"
						r="1.05"
						fill="#fffbeb"
						opacity="0.95"
					/>
				</g>
			</g>
		</g>
	</svg>
);

export default TableTennisArt;

