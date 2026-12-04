import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";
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
		</defs>

		{/* Soft ground shadows */}
		<ellipse cx="18" cy="79.5" rx="11.5" ry="2.6" fill="#e2e8f0" />
		<ellipse cx="60" cy="80" rx="25" ry="3" fill="#e2e8f0" />
		<ellipse cx="100.5" cy="79.5" rx="11" ry="2.6" fill="#e2e8f0" />

		{/* Sleek Mini Ping-Pong Table (centered at x = 36..84) */}
		<g className="tt-table">
			{/* Back table legs */}
			<line
				x1="43"
				y1="69.5"
				x2="41.5"
				y2="76.5"
				stroke="#0f766e"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="77"
				y1="69.5"
				x2="78.5"
				y2="76.5"
				stroke="#0f766e"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			{/* Front table legs */}
			<line
				x1="40"
				y1="69.5"
				x2="38"
				y2="79"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<line
				x1="80"
				y1="69.5"
				x2="82"
				y2="79"
				stroke="#18181b"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			{/* Leg support crossbar */}
			<line
				x1="39.2"
				y1="75"
				x2="80.8"
				y2="75"
				stroke="#94a3b8"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>

			{/* Table front apron */}
			<rect
				x="36"
				y="66"
				width="48"
				height="3.6"
				rx="1"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinejoin="round"
			/>

			{/* Table top surface */}
			<polygon
				points="39,58 81,58 84,66 36,66"
				fill="url(#tt-table-top)"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinejoin="round"
			/>

			{/* Crisp white court center line & back trim */}
			<line
				x1="37.6"
				y1="62"
				x2="82.4"
				y2="62"
				stroke="#ffffff"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>
			<line
				x1="39.8"
				y1="59.3"
				x2="80.2"
				y2="59.3"
				stroke="#ccfbf1"
				strokeWidth="0.85"
				strokeLinecap="round"
				opacity="0.75"
			/>

			{/* Dynamic ball shadow tracking across table surface */}
			<ellipse
				className="tt-ball-shadow"
				cx="60"
				cy="62"
				rx="3.1"
				ry="1.05"
				fill="#0c5953"
				opacity="0.22"
			/>

			{/* Crisp bounce rings on Stanley's half (left) and Nailong's half (right) */}
			<g className="tt-bounce-left">
				<ellipse
					cx="47"
					cy="62"
					rx="6.2"
					ry="2"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.4"
				/>
				<ellipse
					cx="47"
					cy="62"
					rx="3.3"
					ry="1.05"
					fill="none"
					stroke="#fde047"
					strokeWidth="1.15"
				/>
			</g>
			<g className="tt-bounce-right">
				<ellipse
					cx="73"
					cy="62"
					rx="6.2"
					ry="2"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.4"
				/>
				<ellipse
					cx="73"
					cy="62"
					rx="3.3"
					ry="1.05"
					fill="none"
					stroke="#fde047"
					strokeWidth="1.15"
				/>
			</g>

			{/* Sleek White Center Net */}
			<g className="tt-net">
				{/* Back net post */}
				<line
					x1="62"
					y1="50.5"
					x2="62"
					y2="58"
					stroke="#18181b"
					strokeWidth="1.9"
					strokeLinecap="round"
				/>
				{/* White mesh panel */}
				<polygon
					points="62,50.5 58,58.5 58,66 62,58"
					fill="#ffffff"
					fillOpacity="0.85"
					stroke="#18181b"
					strokeWidth="1.5"
					strokeLinejoin="round"
				/>
				{/* Mesh grid lines */}
				<line
					x1="60"
					y1="54.5"
					x2="60"
					y2="62"
					stroke="#64748b"
					strokeWidth="0.8"
					opacity="0.7"
				/>
				<line
					x1="61.8"
					y1="54.2"
					x2="58.2"
					y2="62.2"
					stroke="#64748b"
					strokeWidth="0.8"
					opacity="0.7"
				/>
				{/* Crisp white top net tape */}
				<line
					x1="62"
					y1="50.5"
					x2="58"
					y2="58.5"
					stroke="#ffffff"
					strokeWidth="2.1"
					strokeLinecap="round"
				/>
				<line
					x1="62"
					y1="50.5"
					x2="58"
					y2="58.5"
					stroke="#18181b"
					strokeWidth="0.85"
					strokeLinecap="round"
				/>
				{/* Front net post clamp */}
				<line
					x1="58"
					y1="58.5"
					x2="58"
					y2="67.5"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Left Player: Chibi Stanley */}
		<g className="tt-stanley">
			{/* Planted legs & sporty sneakers */}
			<g className="tt-stanley-legs">
				<path
					d="M 14.5 68 L 13.5 76"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<path
					d="M 21.5 68 L 22.5 76"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<ellipse
					cx="13.2"
					cy="77.4"
					rx="3.8"
					ry="2.1"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.9"
				/>
				<ellipse
					cx="23.2"
					cy="77.4"
					rx="4"
					ry="2.1"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.9"
				/>
				<path
					d="M 11.6 77 Q 13.3 76 15.2 77"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.1"
					strokeLinecap="round"
				/>
				<path
					d="M 21.5 77 Q 23.3 76 25.2 77"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.1"
					strokeLinecap="round"
				/>
			</g>

			{/* Leaning upper body */}
			<g className="tt-stanley-body">
				{/* Back balance arm */}
				<path
					d="M 13.2 55.2 Q 8.8 57 7.6 60.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="5.8"
					strokeLinecap="round"
				/>
				<path
					d="M 13.2 55.2 Q 8.8 57 7.6 60.5"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="2.3"
					strokeLinecap="round"
				/>
				<circle
					cx="7.4"
					cy="61"
					r="2.2"
					fill="#fff7ed"
					stroke="#18181b"
					strokeWidth="1.9"
				/>

				{/* Signature teal sporty shirt & shorts */}
				<path
					d="M 12.2 54.4 C 11.2 60.8 11.8 66.8 14.4 68 L 22 68 C 24.4 66.8 25 60.8 24 54.4 C 23 51.2 13.2 51.2 12.2 54.4 Z"
					fill="#14b8a6"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M 12.3 64.2 L 23.9 64.2 L 22 68 L 14.4 68 Z"
					fill="#0f766e"
					stroke="#18181b"
					strokeWidth="1.9"
					strokeLinejoin="round"
				/>
				<path
					d="M 15.2 52.4 Q 18.1 55.2 21 52.4"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
				<line
					x1="13.8"
					y1="59.2"
					x2="22.4"
					y2="59.2"
					stroke="#ccfbf1"
					strokeWidth="1.35"
					strokeLinecap="round"
					opacity="0.85"
				/>

				{/* Chibi Stanley Head (fluffy black hair + rectangular glasses) */}
				<g transform="translate(18, 42.5) scale(0.84)">
					<g className="tt-stanley-head">
						<ChibiStanleyHead facing="right" expression="happy" />
					</g>
				</g>

				{/* Stanley's Paddle Arm & Coral-Red Ping-Pong Paddle */}
				<g className="tt-stanley-arm">
					<path
						d="M 23 55.2 Q 26.8 57.2 30.6 55.5"
						fill="none"
						stroke="#18181b"
						strokeWidth="5.8"
						strokeLinecap="round"
					/>
					<path
						d="M 23 55.2 Q 26.8 57.2 30.6 55.5"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="2.3"
						strokeLinecap="round"
					/>

					{/* Classic coral-red paddle with warm wood handle */}
					<g transform="translate(34.5, 47.5) rotate(26)">
						<rect
							x="-1.6"
							y="4.4"
							width="3.2"
							height="6.4"
							rx="1.3"
							fill="#f59e0b"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
						<ellipse
							cx="0"
							cy="0"
							rx="4.6"
							ry="5.6"
							fill="#ef4444"
							stroke="#18181b"
							strokeWidth="2"
						/>
						<path
							d="M -1.8 -3 Q 0.3 -4 2 -1.7"
							fill="none"
							stroke="#f87171"
							strokeWidth="1.5"
							strokeLinecap="round"
						/>
					</g>

					{/* Gripping hand */}
					<circle
						cx="30.6"
						cy="55.5"
						r="2.4"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="1.9"
					/>
				</g>
			</g>
		</g>

		{/* Right Player: Cute Yellow Mini Nailong */}
		<g className="tt-dragon">
			<g className="tt-dragon-body">
				<g transform="translate(100, 57.5) scale(1.05)">
					<MiniDragonBuddy />
				</g>

				{/* Nailong's Paddle Arm & Coral/Teal Ping-Pong Paddle */}
				<g className="tt-dragon-arm">
					{/* Chubby yellow forearm */}
					<path
						d="M 93.8 62.2 Q 91 61 88.8 57.2"
						fill="none"
						stroke="#18181b"
						strokeWidth="6"
						strokeLinecap="round"
					/>
					<path
						d="M 93.8 62.2 Q 91 61 88.8 57.2"
						fill="none"
						stroke="#fde047"
						strokeWidth="2.8"
						strokeLinecap="round"
					/>

					{/* Coral/teal ping-pong paddle */}
					<g transform="translate(85, 49.5) rotate(-26)">
						<rect
							x="-1.6"
							y="4.4"
							width="3.2"
							height="6.4"
							rx="1.3"
							fill="#14b8a6"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
						<ellipse
							cx="0"
							cy="0"
							rx="4.6"
							ry="5.6"
							fill="#ef4444"
							stroke="#18181b"
							strokeWidth="2"
						/>
						<path
							d="M 1.8 -3 Q -0.3 -4 -2 -1.7"
							fill="none"
							stroke="#fca5a5"
							strokeWidth="1.5"
							strokeLinecap="round"
						/>
					</g>

					{/* Cute gripping yellow paw */}
					<circle
						cx="88.8"
						cy="57.2"
						r="2.4"
						fill="#fde047"
						stroke="#18181b"
						strokeWidth="1.9"
					/>
				</g>
			</g>
		</g>

		{/* Stanley paddle-hit spark lines */}
		<g className="tt-hit-spark-left">
			<line
				x1="40.5"
				y1="44"
				x2="43.2"
				y2="41.8"
				stroke="#fb923c"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="42"
				y1="47.8"
				x2="45.2"
				y2="47.2"
				stroke="#fde047"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="40.5"
				y1="51.4"
				x2="43.2"
				y2="53"
				stroke="#fb923c"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
		</g>

		{/* Nailong paddle-hit spark lines */}
		<g className="tt-hit-spark-right">
			<line
				x1="79.5"
				y1="45"
				x2="76.8"
				y2="42.8"
				stroke="#fb923c"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="78"
				y1="48.8"
				x2="74.8"
				y2="48.2"
				stroke="#fde047"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
			<line
				x1="79.5"
				y1="52.4"
				x2="76.8"
				y2="54"
				stroke="#fb923c"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>
		</g>

		{/* Warm-Orange Ping-Pong Ball (poised above the center net at rest) */}
		<g className="tt-ball-x">
			<g className="tt-ball-y">
				<g className="tt-ball-shape">
					<circle
						cx="60"
						cy="34"
						r="3.4"
						fill="url(#tt-ball-grad)"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
					<circle
						cx="58.8"
						cy="32.7"
						r="0.95"
						fill="#fffbeb"
						opacity="0.95"
					/>
				</g>
			</g>
		</g>
	</svg>
);

export default TableTennisArt;

