import React from "react";

import ChibiStanleyHead from "./ChibiStanleyHead";
import MiniDragonBuddy from "./MiniDragonBuddy";

import "./tennis.css";

const TennisArt = () => (
	<svg
		viewBox="0 0 120 88"
		className="skill-art-svg skill-anim-tennis"
		aria-hidden="true"
	>
		{/* Clean tennis court ground & subtle court lines */}
		<g className="tennis-court">
			<ellipse
				cx="60"
				cy="76.5"
				rx="52"
				ry="5.5"
				fill="#ccfbf1"
				opacity="0.6"
			/>
			<line
				x1="8"
				y1="76"
				x2="112"
				y2="76"
				stroke="#cbd5e1"
				strokeWidth="2"
				strokeLinecap="round"
			/>
			<line
				x1="24"
				y1="80.5"
				x2="96"
				y2="80.5"
				stroke="#99f6e4"
				strokeWidth="1.6"
				strokeLinecap="round"
				opacity="0.75"
			/>
		</g>

		{/* Ground shadows */}
		<ellipse
			className="tennis-player-shadow"
			cx="20.5"
			cy="76.2"
			rx="11.5"
			ry="2.4"
			fill="#cbd5e1"
			opacity="0.7"
		/>
		<ellipse
			className="tennis-dragon-shadow"
			cx="98"
			cy="76.2"
			rx="11"
			ry="2.4"
			fill="#cbd5e1"
			opacity="0.7"
		/>
		<g transform="translate(59, 76.2)">
			<ellipse
				className="tennis-ball-shadow"
				cx="0"
				cy="0"
				rx="4.6"
				ry="1.4"
				fill="#94a3b8"
				opacity="0.45"
			/>
		</g>

		{/* Court bounce puffs (left court at x=49.5, right court at x=72) */}
		<g transform="translate(49.5, 75.5)">
			<g className="tennis-bounce-left">
				<path
					d="M -5 -1.4 Q -7 -3 -8.2 -2"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M 5 -1.4 Q 7 -3 8.2 -2"
					fill="none"
					stroke="#14b8a6"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="6"
					ry="1.7"
					fill="none"
					stroke="#94a3b8"
					strokeWidth="1.3"
					opacity="0.85"
				/>
			</g>
		</g>
		<g transform="translate(72, 75.5)">
			<g className="tennis-bounce-right">
				<path
					d="M -5 -1.4 Q -7 -3 -8.2 -2"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<path
					d="M 5 -1.4 Q 7 -3 8.2 -2"
					fill="none"
					stroke="#f59e0b"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
				<ellipse
					cx="0"
					cy="0"
					rx="6"
					ry="1.7"
					fill="none"
					stroke="#94a3b8"
					strokeWidth="1.3"
					opacity="0.85"
				/>
			</g>
		</g>

		{/* Low center tennis net (x ≈ 56..64) with two little net posts */}
		<g className="tennis-net">
			{/* Back net post */}
			<line
				x1="63.5"
				y1="57.5"
				x2="63.5"
				y2="74.5"
				stroke="#475569"
				strokeWidth="2.1"
				strokeLinecap="round"
			/>
			<circle
				cx="63.5"
				cy="57"
				r="1.65"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>

			{/* Net mesh body */}
			<polygon
				points="56.5,60.2 63.5,57.5 63.5,73.8 56.5,76.5"
				fill="#ffffff"
				fillOpacity="0.82"
				stroke="#64748b"
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
			<g stroke="#94a3b8" strokeWidth="0.85" strokeLinecap="round">
				<line x1="58.8" y1="59.3" x2="58.8" y2="75.6" />
				<line x1="61.2" y1="58.4" x2="61.2" y2="74.7" />
				<line x1="56.5" y1="64.2" x2="63.5" y2="61.5" />
				<line x1="56.5" y1="68.3" x2="63.5" y2="65.6" />
				<line x1="56.5" y1="72.4" x2="63.5" y2="69.7" />
			</g>

			{/* Crisp white top net tape */}
			<line
				x1="56.5"
				y1="60.2"
				x2="63.5"
				y2="57.5"
				stroke="#18181b"
				strokeWidth="2.6"
				strokeLinecap="round"
			/>
			<line
				x1="56.5"
				y1="60.2"
				x2="63.5"
				y2="57.5"
				stroke="#ffffff"
				strokeWidth="1.3"
				strokeLinecap="round"
			/>

			{/* Front net post */}
			<line
				x1="56.5"
				y1="60.2"
				x2="56.5"
				y2="77.2"
				stroke="#18181b"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			<circle
				cx="56.5"
				cy="59.7"
				r="1.75"
				fill="#14b8a6"
				stroke="#18181b"
				strokeWidth="1.2"
			/>
		</g>

		{/* Stanley forehand swoosh & impact spark */}
		<g transform="translate(47, 37)">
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
					x2="3.5"
					y2="-6.5"
					stroke="#14b8a6"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="3.5"
					y1="0"
					x2="7"
					y2="-0.5"
					stroke="#a3e635"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="1.5"
					y1="4"
					x2="4.2"
					y2="5.8"
					stroke="#14b8a6"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Mini Nailong return swoosh & impact spark */}
		<g transform="translate(76, 46)">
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
					x2="-3.5"
					y2="-6.5"
					stroke="#f59e0b"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="-3.5"
					y1="0"
					x2="-7"
					y2="-0.5"
					stroke="#a3e635"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
				<line
					x1="-1.5"
					y1="4"
					x2="-4.2"
					y2="5.8"
					stroke="#f59e0b"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			</g>
		</g>

		{/* Left player: Chibi Stanley */}
		<g transform="translate(20, 76)">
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
				<g transform="translate(7.5, -22)">
					<g className="tennis-racket-arm">
						{/* Forearm */}
						<path
							d="M -0.5 -1.4 L 7.2 -2.2 C 9.2 -2.4 9.7 0.8 7.7 1.4 L -0.2 2.2 Z"
							fill="#fff7ed"
							stroke="#18181b"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>

						{/* Oval teal tennis racket */}
						<g transform="translate(7.8, -0.5) rotate(32)">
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
								fillOpacity="0.78"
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
							cx="7.8"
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

		{/* Right player: Cute yellow Mini Nailong (奶龍) holding a tennis racket */}
		<g transform="translate(97.5, 76)">
			<g className="tennis-dragon">
				{/* Mini Nailong body & head (feet sit cleanly at y=0) */}
				<g transform="translate(0, -20)">
					<MiniDragonBuddy />
				</g>

				{/* Mini Nailong's racket arm & sunny amber tennis racket */}
				<g transform="translate(-6.5, -12)">
					<g className="tennis-dragon-racket">
						{/* Cute stubby dino arm */}
						<path
							d="M 0.5 -1.4 L -6 -2.2 C -7.8 -2.3 -8.2 0.7 -6.4 1.3 L 0.2 1.8 Z"
							fill="#fde047"
							stroke="#18181b"
							strokeWidth="1.9"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>

						{/* Mini tennis racket held facing left */}
						<g transform="translate(-6.5, -0.8) rotate(-26)">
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
								fillOpacity="0.8"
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
							cx="-6.5"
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

		{/* Bright lime tennis ball poised mid-air at rest */}
		<g transform="translate(59, 30)">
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
