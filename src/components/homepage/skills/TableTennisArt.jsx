import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";
import "./tableTennis.css";

const TableTennisArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMid meet"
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

		{/* Subtle full-width floor line */}
		<line
			x1="-120"
			y1="84"
			x2="380"
			y2="84"
			stroke="#cbd5e1"
			strokeWidth="1.4"
			strokeLinecap="round"
			opacity="0.7"
		/>

		{/* Soft ground shadows */}
		<ellipse cx="36" cy="84.5" rx="13" ry="2.6" fill="#e2e8f0" />
		<ellipse cx="130" cy="84.8" rx="64" ry="3.2" fill="#e2e8f0" />
		<ellipse cx="224" cy="84.5" rx="12.5" ry="2.6" fill="#e2e8f0" />

		{/* Wide Sleek Teal Ping-Pong Table (x = 68..192, center x = 130) */}
		<g className="tt-table">
			{/* Back table legs */}
			<line
				x1="82"
				y1="73.5"
				x2="79"
				y2="81.2"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<line
				x1="178"
				y1="73.5"
				x2="181"
				y2="81.2"
				stroke="#0f766e"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			{/* Front dark table legs */}
			<line
				x1="76"
				y1="73.5"
				x2="73"
				y2="84"
				stroke="#18181b"
				strokeWidth="2.3"
				strokeLinecap="round"
			/>
			<line
				x1="184"
				y1="73.5"
				x2="187"
				y2="84"
				stroke="#18181b"
				strokeWidth="2.3"
				strokeLinecap="round"
			/>
			{/* Leg support crossbar & center strut */}
			<line
				x1="74.5"
				y1="79.5"
				x2="185.5"
				y2="79.5"
				stroke="#94a3b8"
				strokeWidth="1.4"
				strokeLinecap="round"
			/>
			<line
				x1="130"
				y1="73.5"
				x2="130"
				y2="79.5"
				stroke="#64748b"
				strokeWidth="1.6"
				strokeLinecap="round"
			/>

			{/* Table front apron */}
			<rect
				x="68"
				y="69.5"
				width="124"
				height="4.2"
				rx="1.2"
				fill="#0f766e"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinejoin="round"
			/>

			{/* Table top surface */}
			<polygon
				points="74,59.5 186,59.5 192,69.5 68,69.5"
				fill="url(#tt-table-top)"
				stroke="#18181b"
				strokeWidth="2"
				strokeLinejoin="round"
			/>

			{/* Crisp white court borders & center line */}
			<polygon
				points="75.2,61 184.8,61 189.8,68.1 70.2,68.1"
				fill="none"
				stroke="#ffffff"
				strokeWidth="1.2"
				strokeLinejoin="round"
				opacity="0.92"
			/>
			<line
				x1="72.6"
				y1="64.5"
				x2="187.4"
				y2="64.5"
				stroke="#ffffff"
				strokeWidth="1.3"
				strokeLinecap="round"
				opacity="0.92"
			/>

			{/* Dynamic ball shadow tracking across table surface */}
			<g transform="translate(130, 64.5)">
				<ellipse
					className="tt-ball-shadow"
					cx="0"
					cy="0"
					rx="3.8"
					ry="1.2"
					fill="#0c5953"
					opacity="0.24"
				/>
			</g>

			{/* Expanding bounce rings on Stanley's half (x = 92) and Nailong's half (x = 168) */}
			<g transform="translate(92, 64.5)">
				<g className="tt-bounce-left">
					<ellipse
						cx="0"
						cy="0"
						rx="7.5"
						ry="2.3"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.5"
					/>
					<ellipse
						cx="0"
						cy="0"
						rx="4.2"
						ry="1.3"
						fill="none"
						stroke="#fde047"
						strokeWidth="1.2"
					/>
				</g>
			</g>
			<g transform="translate(168, 64.5)">
				<g className="tt-bounce-right">
					<ellipse
						cx="0"
						cy="0"
						rx="7.5"
						ry="2.3"
						fill="none"
						stroke="#ffffff"
						strokeWidth="1.5"
					/>
					<ellipse
						cx="0"
						cy="0"
						rx="4.2"
						ry="1.3"
						fill="none"
						stroke="#fde047"
						strokeWidth="1.2"
					/>
				</g>
			</g>

			{/* Crisp White Center Mesh Net (x = 128..132) */}
			<g className="tt-net">
				{/* Back net post */}
				<line
					x1="132"
					y1="51"
					x2="132"
					y2="59.5"
					stroke="#18181b"
					strokeWidth="2"
					strokeLinecap="round"
				/>
				{/* White mesh panel */}
				<polygon
					points="132,51 128,61 128,69.5 132,59.5"
					fill="#ffffff"
					fillOpacity="0.88"
					stroke="#18181b"
					strokeWidth="1.4"
					strokeLinejoin="round"
				/>
				{/* Mesh grid lines */}
				<g stroke="#64748b" strokeWidth="0.75" opacity="0.75">
					<line x1="129.3" y1="57.7" x2="129.3" y2="66.2" />
					<line x1="130.7" y1="54.3" x2="130.7" y2="62.8" />
					<line x1="132" y1="53.8" x2="128" y2="63.8" />
					<line x1="132" y1="56.6" x2="128" y2="66.6" />
				</g>
				{/* Crisp white top net tape */}
				<line
					x1="132"
					y1="51"
					x2="128"
					y2="61"
					stroke="#18181b"
					strokeWidth="2.6"
					strokeLinecap="round"
				/>
				<line
					x1="132"
					y1="51"
					x2="128"
					y2="61"
					stroke="#ffffff"
					strokeWidth="1.4"
					strokeLinecap="round"
				/>
				{/* Front net post clamp */}
				<line
					x1="128"
					y1="61"
					x2="128"
					y2="71.5"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Left Player: Chibi Stanley (x ≈ 36, paddle strike point x ≈ 54) */}
		<g className="tt-stanley">
			{/* Planted legs & sporty sneakers */}
			<g className="tt-stanley-legs">
				<path
					d="M 32.5 72 L 31.3 80.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<path
					d="M 39.5 72 L 40.7 80.5"
					fill="none"
					stroke="#18181b"
					strokeWidth="2.2"
					strokeLinecap="round"
				/>
				<ellipse
					cx="31"
					cy="82"
					rx="4.1"
					ry="2.1"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.9"
				/>
				<ellipse
					cx="41.4"
					cy="82"
					rx="4.3"
					ry="2.1"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="1.9"
				/>
				<path
					d="M 29.2 81.6 Q 31 80.5 33 81.6"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.15"
					strokeLinecap="round"
				/>
				<path
					d="M 39.5 81.6 Q 41.4 80.5 43.4 81.6"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.15"
					strokeLinecap="round"
				/>
			</g>

			{/* Leaning upper body (pivoted cleanly at waist 36, 72) */}
			<g transform="translate(36, 72)">
				<g className="tt-stanley-body">
					{/* Back balance arm */}
					<path
						d="M -5.5 -14 Q -10.5 -12 -11.8 -8.2"
						fill="none"
						stroke="#18181b"
						strokeWidth="5.8"
						strokeLinecap="round"
					/>
					<path
						d="M -5.5 -14 Q -10.5 -12 -11.8 -8.2"
						fill="none"
						stroke="#14b8a6"
						strokeWidth="2.3"
						strokeLinecap="round"
					/>
					<circle
						cx="-12"
						cy="-7.7"
						r="2.3"
						fill="#fff7ed"
						stroke="#18181b"
						strokeWidth="1.9"
					/>

					{/* Signature teal sporty shirt & shorts */}
					<path
						d="M -6.4 -14.8 C -7.4 -8 -6.8 -1.5 -4 0 L 4.2 0 C 6.8 -1.5 7.4 -8 6.4 -14.8 C 5.3 -18.2 -5.3 -18.2 -6.4 -14.8 Z"
						fill="#14b8a6"
						stroke="#18181b"
						strokeWidth="2.1"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					<path
						d="M -6.2 -4.2 L 6.3 -4.2 L 4.2 0 L -4 0 Z"
						fill="#0f766e"
						stroke="#18181b"
						strokeWidth="1.9"
						strokeLinejoin="round"
					/>
					<path
						d="M -3.1 -16.8 Q 0.1 -13.8 3.3 -16.8"
						fill="none"
						stroke="#ccfbf1"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
					<line
						x1="-4.6"
						y1="-9.6"
						x2="4.6"
						y2="-9.6"
						stroke="#ccfbf1"
						strokeWidth="1.35"
						strokeLinecap="round"
						opacity="0.85"
					/>

					{/* Chibi Stanley Head (fluffy black hair + rectangular glasses) */}
					<g transform="translate(0, -27.5) scale(0.9)">
						<g className="tt-stanley-head">
							<ChibiStanleyHead facing="right" expression="happy" />
						</g>
					</g>

					{/* Stanley's Paddle Arm & Coral-Red Ping-Pong Paddle (shoulder at 41.5, 58) */}
					<g transform="translate(5.5, -14)">
						<g className="tt-stanley-arm">
							<path
								d="M 0 0 Q 4.5 1.8 9 -0.8"
								fill="none"
								stroke="#18181b"
								strokeWidth="5.8"
								strokeLinecap="round"
							/>
							<path
								d="M 0 0 Q 4.5 1.8 9 -0.8"
								fill="none"
								stroke="#14b8a6"
								strokeWidth="2.3"
								strokeLinecap="round"
							/>

							{/* Classic coral-red paddle centered at world (54, 49.5) */}
							<g transform="translate(12.5, -8.5) rotate(24)">
								<rect
									x="-1.6"
									y="4.6"
									width="3.2"
									height="6.6"
									rx="1.3"
									fill="#f59e0b"
									stroke="#18181b"
									strokeWidth="1.8"
								/>
								<ellipse
									cx="0"
									cy="0"
									rx="4.8"
									ry="5.8"
									fill="#ef4444"
									stroke="#18181b"
									strokeWidth="2"
								/>
								<path
									d="M -1.9 -3.1 Q 0.3 -4.1 2.1 -1.8"
									fill="none"
									stroke="#f87171"
									strokeWidth="1.5"
									strokeLinecap="round"
								/>
							</g>

							{/* Gripping hand */}
							<circle
								cx="9"
								cy="-0.8"
								r="2.4"
								fill="#fff7ed"
								stroke="#18181b"
								strokeWidth="1.9"
							/>
						</g>
					</g>
				</g>
			</g>
		</g>

		{/* Right Player: Cute Yellow Mini Nailong (x ≈ 224, paddle strike point x ≈ 206) */}
		<g className="tt-dragon">
			<g transform="translate(224, 84)">
				<g className="tt-dragon-body">
					<g transform="translate(0, -22) scale(1.1)">
						<MiniDragonBuddy />
					</g>

					{/* Nailong's Paddle Arm & Coral/Teal Paddle (shoulder at 217.5, 68) */}
					<g transform="translate(-6.5, -16)">
						<g className="tt-dragon-arm">
							{/* Chubby yellow forearm */}
							<path
								d="M 0 0 Q -4.5 -2 -8 -8"
								fill="none"
								stroke="#18181b"
								strokeWidth="6"
								strokeLinecap="round"
							/>
							<path
								d="M 0 0 Q -4.5 -2 -8 -8"
								fill="none"
								stroke="#fde047"
								strokeWidth="2.8"
								strokeLinecap="round"
							/>

							{/* Coral/teal ping-pong paddle centered at world (206, 52.5) */}
							<g transform="translate(-11.5, -15.5) rotate(-24)">
								<rect
									x="-1.6"
									y="4.6"
									width="3.2"
									height="6.6"
									rx="1.3"
									fill="#14b8a6"
									stroke="#18181b"
									strokeWidth="1.8"
								/>
								<ellipse
									cx="0"
									cy="0"
									rx="4.8"
									ry="5.8"
									fill="#ef4444"
									stroke="#18181b"
									strokeWidth="2"
								/>
								<path
									d="M 1.9 -3.1 Q -0.3 -4.1 -2.1 -1.8"
									fill="none"
									stroke="#fca5a5"
									strokeWidth="1.5"
									strokeLinecap="round"
								/>
							</g>

							{/* Cute gripping yellow paw */}
							<circle
								cx="-8"
								cy="-8"
								r="2.4"
								fill="#fde047"
								stroke="#18181b"
								strokeWidth="1.9"
							/>
						</g>
					</g>
				</g>
			</g>
		</g>

		{/* Stanley paddle-hit spark lines */}
		<g transform="translate(59.5, 49.5)">
			<g className="tt-hit-spark-left">
				<line
					x1="0"
					y1="-4"
					x2="3"
					y2="-6.4"
					stroke="#fb923c"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
				<line
					x1="1.6"
					y1="0"
					x2="5"
					y2="-0.5"
					stroke="#fde047"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
				<line
					x1="0"
					y1="3.8"
					x2="3"
					y2="5.6"
					stroke="#fb923c"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Nailong paddle-hit spark lines */}
		<g transform="translate(200.5, 51)">
			<g className="tt-hit-spark-right">
				<line
					x1="0"
					y1="-4"
					x2="-3"
					y2="-6.4"
					stroke="#fb923c"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
				<line
					x1="-1.6"
					y1="0"
					x2="-5"
					y2="-0.5"
					stroke="#fde047"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
				<line
					x1="0"
					y1="3.8"
					x2="-3"
					y2="5.6"
					stroke="#fb923c"
					strokeWidth="1.65"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Warm-Orange Ping-Pong Ball (poised above the center net at rest: x = 130, y = 30) */}
		<g transform="translate(130, 30)">
			<g className="tt-ball-x">
				<g className="tt-ball-y">
					<g className="tt-ball-shape">
						<circle
							cx="0"
							cy="0"
							r="3.8"
							fill="url(#tt-ball-grad)"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
						<circle
							cx="-1.2"
							cy="-1.3"
							r="1.05"
							fill="#fffbeb"
							opacity="0.95"
						/>
					</g>
				</g>
			</g>
		</g>
	</svg>
);

export default TableTennisArt;

