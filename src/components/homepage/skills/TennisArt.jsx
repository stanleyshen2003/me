import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";

import "./tennis.css";

const TennisArt = () => (
	<svg
		viewBox="0 0 260 96"
		preserveAspectRatio="xMidYMid meet"
		className="skill-art-svg skill-anim-tennis"
		aria-hidden="true"
	>
		{/* Full-width pastel mint/sage tennis court strip & crisp white court lines */}
		<g className="tennis-court">
			<rect
				x="-120"
				y="78"
				width="500"
				height="28"
				fill="#ddf4eb"
			/>
			<rect
				x="-120"
				y="88.5"
				width="500"
				height="17.5"
				fill="#cdece0"
				opacity="0.65"
			/>
			<line
				x1="-120"
				y1="78"
				x2="380"
				y2="78"
				stroke="#a7dfd0"
				strokeWidth="1.2"
			/>
			{/* Far sideline & crisp white court baseline */}
			<line
				x1="-120"
				y1="79.5"
				x2="380"
				y2="79.5"
				stroke="#ffffff"
				strokeWidth="1.4"
				opacity="0.88"
			/>
			<line
				x1="-120"
				y1="88.5"
				x2="380"
				y2="88.5"
				stroke="#ffffff"
				strokeWidth="2.2"
			/>
			{/* Perspective court baselines, service lines & center line */}
			<g
				stroke="#ffffff"
				strokeWidth="1.5"
				strokeLinecap="round"
				opacity="0.82"
			>
				<line x1="22" y1="79.5" x2="15" y2="88.5" />
				<line x1="86" y1="79.5" x2="82" y2="88.5" />
				<line x1="130" y1="79.5" x2="130" y2="88.5" opacity="0.65" />
				<line x1="174" y1="79.5" x2="178" y2="88.5" />
				<line x1="238" y1="79.5" x2="245" y2="88.5" />
			</g>
		</g>

		{/* Ground shadows */}
		<ellipse
			className="tennis-player-shadow"
			cx="34.5"
			cy="83.8"
			rx="11.5"
			ry="2.4"
			fill="#5f9c8a"
			opacity="0.34"
		/>
		<ellipse
			className="tennis-dragon-shadow"
			cx="226.5"
			cy="83.8"
			rx="11"
			ry="2.4"
			fill="#5f9c8a"
			opacity="0.34"
		/>
		<line
			x1="125"
			y1="84.4"
			x2="135"
			y2="81.4"
			stroke="#5f9c8a"
			strokeWidth="2.6"
			strokeLinecap="round"
			opacity="0.28"
		/>
		<g transform="translate(130, 83.8)">
			<ellipse
				className="tennis-ball-shadow"
				cx="0"
				cy="0"
				rx="4.6"
				ry="1.4"
				fill="#4b8775"
				opacity="0.36"
			/>
		</g>

		{/* Court bounce rings & puffs (left court x=84, right court x=176) */}
		<g transform="translate(84, 83.5)">
			<g className="tennis-bounce-left">
				<path
					d="M -5.5 -1.4 Q -7.8 -3.4 -9.2 -2.2"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M 5.5 -1.4 Q 7.8 -3.4 9.2 -2.2"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="7.5"
					ry="2.1"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.7"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="4.2"
					ry="1.2"
					fill="none"
					stroke="#0f766e"
					strokeWidth="1.1"
					opacity="0.85"
				/>
			</g>
		</g>
		<g transform="translate(176, 83.5)">
			<g className="tennis-bounce-right">
				<path
					d="M -5.5 -1.4 Q -7.8 -3.4 -9.2 -2.2"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M 5.5 -1.4 Q 7.8 -3.4 9.2 -2.2"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="7.5"
					ry="2.1"
					fill="none"
					stroke="#ffffff"
					strokeWidth="1.7"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="4.2"
					ry="1.2"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="1.1"
					opacity="0.9"
				/>
			</g>
		</g>

		{/* Low 2-post center tennis net (x = 125..135) */}
		<g className="tennis-net">
			{/* Back net post */}
			<line
				x1="134.5"
				y1="63"
				x2="134.5"
				y2="81.2"
				stroke="#475569"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<circle
				cx="134.5"
				cy="62.4"
				r="1.65"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>

			{/* Net mesh body */}
			<polygon
				points="125.5,66 134.5,63 134.5,80.5 125.5,83.5"
				fill="#ffffff"
				fillOpacity="0.86"
				stroke="#64748b"
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
			<g stroke="#94a3b8" strokeWidth="0.85" strokeLinecap="round">
				<line x1="127.75" y1="65.25" x2="127.75" y2="82.75" />
				<line x1="130" y1="64.5" x2="130" y2="82" />
				<line x1="132.25" y1="63.75" x2="132.25" y2="81.25" />
				<line x1="125.5" y1="70.4" x2="134.5" y2="67.4" />
				<line x1="125.5" y1="74.8" x2="134.5" y2="71.8" />
				<line x1="125.5" y1="79.1" x2="134.5" y2="76.1" />
			</g>

			{/* Crisp white top net tape */}
			<line
				x1="125.5"
				y1="66"
				x2="134.5"
				y2="63"
				stroke="#18181b"
				strokeWidth="2.7"
				strokeLinecap="round"
			/>
			<line
				x1="125.5"
				y1="66"
				x2="134.5"
				y2="63"
				stroke="#ffffff"
				strokeWidth="1.35"
				strokeLinecap="round"
			/>

			{/* Front net post */}
			<line
				x1="125.5"
				y1="66"
				x2="125.5"
				y2="84.8"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<circle
				cx="125.5"
				cy="65.4"
				r="1.75"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
		</g>

		{/* Stanley forehand swoosh & impact spark (at strike point x ≈ 54) */}
		<g transform="translate(55, 38)">
			<g className="tennis-swing-left">
				<path
					d="M 1 11 Q 5 -1 -4 -11"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="2.1"
					strokeLinecap="round"
					opacity="0.85"
				/>
				<path
					d="M -3 11 Q 0 1 -6 -6"
					fill="none"
					stroke="#99f6e4"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
			</g>
			<g className="tennis-spark-left">
				<line
					x1="1"
					y1="-4"
					x2="3.8"
					y2="-6.8"
					stroke="#14b8a6"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="3.5"
					y1="0"
					x2="7.5"
					y2="-0.5"
					stroke="#a3e635"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
				<line
					x1="1.5"
					y1="4"
					x2="4.4"
					y2="6"
					stroke="#14b8a6"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Mini Nailong return swoosh & impact spark (at strike point x ≈ 206) */}
		<g transform="translate(205, 48)">
			<g className="tennis-swing-right">
				<path
					d="M -1 9 Q -4 -1 4 -10"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="2"
					strokeLinecap="round"
					opacity="0.85"
				/>
				<path
					d="M 3 9 Q 0 1 6 -5"
					fill="none"
					stroke="#fde68a"
					strokeWidth="1.5"
					strokeLinecap="round"
				/>
			</g>
			<g className="tennis-spark-right">
				<line
					x1="-1"
					y1="-4"
					x2="-3.8"
					y2="-6.8"
					stroke="#f59e0b"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="-3.5"
					y1="0"
					x2="-7.5"
					y2="-0.5"
					stroke="#a3e635"
					strokeWidth="1.8"
					strokeLinecap="round"
				/>
				<line
					x1="-1.5"
					y1="4"
					x2="-4.4"
					y2="6"
					stroke="#f59e0b"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Left player: Chibi Stanley (x ≈ 34, strike point x ≈ 54) */}
		<g transform="translate(34, 83.5)">
			<g className="tennis-player">
				{/* Cute sneakers */}
				<ellipse
					cx="-4.2"
					cy="-2.6"
					rx="3.9"
					ry="2.2"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="2"
				/>
				<ellipse
					cx="5.2"
					cy="-2.6"
					rx="3.9"
					ry="2.2"
					fill="#ffffff"
					stroke="#18181b"
					strokeWidth="2"
				/>
				<path
					d="M -6 -2.8 Q -4.2 -3.8 -2.4 -2.8"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.1"
					strokeLinecap="round"
				/>
				<path
					d="M 3.4 -2.8 Q 5.2 -3.8 7 -2.8"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.1"
					strokeLinecap="round"
				/>

				{/* Left balancing arm */}
				<g transform="translate(-6.5, -22)">
					<g className="tennis-left-arm">
						<path
							d="M 0 0 Q -4.8 1.8 -5.8 5.2 C -6.2 6.8 -4.2 7.8 -2.4 7 L 0.6 4.6"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>
				</g>

				{/* Signature teal sporty shirt & shorts */}
				<path
					d="M -7.8 -7.2 C -8.6 -16 -6.5 -25.8 0.5 -25.8 C 7.5 -25.8 9.6 -16 8.8 -7.2 C 8.5 -5.2 6.2 -4.4 0.5 -4.4 C -5.2 -4.4 -7.5 -5.2 -7.8 -7.2 Z"
					fill="#14b8a6"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M -7.7 -10.5 Q 0.5 -8.9 8.7 -10.5 L 8.8 -7.2 C 8.5 -5.2 6.2 -4.4 0.5 -4.4 C -5.2 -4.4 -7.5 -5.2 -7.8 -7.2 Z"
					fill="#0f766e"
					stroke="#18181b"
					strokeWidth="2.1"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d="M -2.8 -24.8 L 0.5 -21.4 L 3.8 -24.8"
					fill="none"
					stroke="#ccfbf1"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>

				{/* Shared Chibi Stanley head (fluffy black hair + glasses) */}
				<g transform="translate(0.5, -38.5) scale(0.92)">
					<ChibiStanleyHead expression="determined" facing="right" />
				</g>

				{/* Enthusiastic tiny sweat drop */}
				<g transform="translate(-11.5, -52)">
					<g className="tennis-sweat">
						<path
							d="M 0 -2.6 C 0 -2.6 2.1 0.3 2.1 1.5 A 2.1 2.1 0 1 1 -2.1 1.5 C -2.1 0.3 0 -2.6 0 -2.6 Z"
							fill="#ccfbf1"
							stroke="#0f766e"
							strokeWidth="1.4"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</g>
				</g>

				{/* Right swinging arm + oval tennis racket */}
				<g transform="translate(7.2, -22)">
					<g className="tennis-racket-arm">
						{/* Forearm */}
						<path
							d="M -0.5 -1.4 L 7 -2.2 C 9 -2.4 9.5 0.8 7.5 1.4 L -0.2 2.2 Z"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>

						{/* Oval teal tennis racket */}
						<g transform="translate(7.6, -0.5) rotate(18)">
							{/* Grip handle */}
							<rect
								x="-1.5"
								y="-4"
								width="3"
								height="8.5"
								rx="1.2"
								fill="#0f766e"
								stroke="#18181b"
								strokeWidth="1.7"
							/>
							<line
								x1="-1"
								y1="-1.2"
								x2="1"
								y2="-0.1"
								stroke="#ccfbf1"
								strokeWidth="0.85"
								strokeLinecap="round"
							/>
							<line
								x1="-1"
								y1="1.5"
								x2="1"
								y2="2.6"
								stroke="#ccfbf1"
								strokeWidth="0.85"
								strokeLinecap="round"
							/>

							{/* Open V-throat */}
							<path
								d="M -1.2 -4 L -4 -9.8 M 1.2 -4 L 4 -9.8"
								fill="none"
								stroke="#18181b"
								strokeWidth="3.1"
								strokeLinecap="round"
							/>
							<path
								d="M -1.2 -4 L -4 -9.8 M 1.2 -4 L 4 -9.8"
								fill="none"
								stroke="#14b8a6"
								strokeWidth="1.3"
								strokeLinecap="round"
							/>
							<line
								x1="-3.1"
								y1="-8.8"
								x2="3.1"
								y2="-8.8"
								stroke="#18181b"
								strokeWidth="1.5"
								strokeLinecap="round"
							/>

							{/* Oval string bed */}
							<ellipse
								cx="0"
								cy="-17.8"
								rx="6.5"
								ry="8.6"
								fill="#ffffff"
								fillOpacity="0.82"
							/>
							<g
								stroke="#94a3b8"
								strokeWidth="0.8"
								strokeLinecap="round"
							>
								<line x1="-3.2" y1="-25.2" x2="-3.2" y2="-10.4" />
								<line x1="0" y1="-26.2" x2="0" y2="-9.4" />
								<line x1="3.2" y1="-25.2" x2="3.2" y2="-10.4" />
								<line x1="-5.5" y1="-22.2" x2="5.5" y2="-22.2" />
								<line x1="-6.3" y1="-17.8" x2="6.3" y2="-17.8" />
								<line x1="-5.5" y1="-13.4" x2="5.5" y2="-13.4" />
							</g>

							{/* Oval frame */}
							<ellipse
								cx="0"
								cy="-17.8"
								rx="6.5"
								ry="8.6"
								fill="none"
								stroke="#18181b"
								strokeWidth="3.5"
							/>
							<ellipse
								cx="0"
								cy="-17.8"
								rx="6.5"
								ry="8.6"
								fill="none"
								stroke="#14b8a6"
								strokeWidth="1.5"
							/>
						</g>

						{/* Cute hand gripping racket */}
						<circle
							cx="7.6"
							cy="-0.5"
							r="2.7"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="1.9"
						/>
					</g>
				</g>
			</g>
		</g>

		{/* Right player: Cute yellow Mini Nailong (奶龍) at x ≈ 226, strike point x ≈ 206 */}
		<g transform="translate(226, 83.5)">
			<g className="tennis-dragon">
				{/* Mini Nailong body & head (feet sit cleanly at y=0) */}
				<g transform="translate(0, -20)">
					<MiniDragonBuddy />
				</g>

				{/* Mini Nailong's racket arm & sunny amber tennis racket */}
				<g transform="translate(-7, -13)">
					<g className="tennis-dragon-racket">
						{/* Cute stubby dino arm */}
						<path
							d="M 0.5 -1.4 L -6.3 -2.2 C -8.1 -2.3 -8.5 0.7 -6.7 1.3 L 0.2 1.8 Z"
							fill="#fde047"
							stroke="#18181b"
							strokeWidth="1.9"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>

						{/* Mini tennis racket held facing left */}
						<g transform="translate(-6.8, -0.8) rotate(-26)">
							{/* Grip handle */}
							<rect
								x="-1.4"
								y="-3.4"
								width="2.8"
								height="7.4"
								rx="1.1"
								fill="#ea580c"
								stroke="#18181b"
								strokeWidth="1.6"
							/>
							<line
								x1="-0.9"
								y1="-0.6"
								x2="0.9"
								y2="0.4"
								stroke="#fef3c7"
								strokeWidth="0.8"
								strokeLinecap="round"
							/>

							{/* Open V-throat */}
							<path
								d="M -1.1 -3.4 L -3.4 -8.4 M 1.1 -3.4 L 3.4 -8.4"
								fill="none"
								stroke="#18181b"
								strokeWidth="2.8"
								strokeLinecap="round"
							/>
							<path
								d="M -1.1 -3.4 L -3.4 -8.4 M 1.1 -3.4 L 3.4 -8.4"
								fill="none"
								stroke="#f59e0b"
								strokeWidth="1.2"
								strokeLinecap="round"
							/>
							<line
								x1="-2.7"
								y1="-7.6"
								x2="2.7"
								y2="-7.6"
								stroke="#18181b"
								strokeWidth="1.4"
								strokeLinecap="round"
							/>

							{/* Oval string bed */}
							<ellipse
								cx="0"
								cy="-15.4"
								rx="5.6"
								ry="7.4"
								fill="#ffffff"
								fillOpacity="0.82"
							/>
							<g
								stroke="#94a3b8"
								strokeWidth="0.75"
								strokeLinecap="round"
							>
								<line x1="-2.7" y1="-21.7" x2="-2.7" y2="-9.1" />
								<line x1="0" y1="-22.6" x2="0" y2="-8.2" />
								<line x1="2.7" y1="-21.7" x2="2.7" y2="-9.1" />
								<line x1="-4.6" y1="-19" x2="4.6" y2="-19" />
								<line x1="-5.4" y1="-15.4" x2="5.4" y2="-15.4" />
								<line x1="-4.6" y1="-11.8" x2="4.6" y2="-11.8" />
							</g>

							{/* Oval frame */}
							<ellipse
								cx="0"
								cy="-15.4"
								rx="5.6"
								ry="7.4"
								fill="none"
								stroke="#18181b"
								strokeWidth="3.2"
							/>
							<ellipse
								cx="0"
								cy="-15.4"
								rx="5.6"
								ry="7.4"
								fill="none"
								stroke="#f59e0b"
								strokeWidth="1.4"
							/>
						</g>

						{/* Cute yellow paw gripping handle */}
						<circle
							cx="-6.8"
							cy="-0.8"
							r="2.5"
							fill="#fde047"
							stroke="#18181b"
							strokeWidth="1.8"
						/>
					</g>
				</g>
			</g>
		</g>

		{/* Bright lime tennis ball poised cleanly above the center net at rest (x=130, y=26) */}
		<g transform="translate(130, 26)">
			<g className="tennis-ball-x">
				<g className="tennis-ball-y">
					<g className="tennis-ball-spin">
						<circle cx="0" cy="0" r="4.3" fill="#bef264" />
						<path
							d="M 3.0 -3.1 A 4.3 4.3 0 0 1 -3.1 3.0 A 5.0 5.0 0 0 0 3.0 -3.1 Z"
							fill="#a3e635"
						/>
						<path
							d="M -2.7 -3.3 Q -0.4 0 -2.7 3.3"
							fill="none"
							stroke="#ffffff"
							strokeWidth="1.2"
							strokeLinecap="round"
						/>
						<path
							d="M 2.7 -3.3 Q 0.4 0 2.7 3.3"
							fill="none"
							stroke="#ffffff"
							strokeWidth="1.2"
							strokeLinecap="round"
						/>
						<circle
							cx="0"
							cy="0"
							r="4.3"
							fill="none"
							stroke="#18181b"
							strokeWidth="1.9"
						/>
					</g>
				</g>
			</g>
		</g>
	</svg>
);

export default TennisArt;
