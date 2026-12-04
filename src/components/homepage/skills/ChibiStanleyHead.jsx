import React from "react";

/**
 * Shared cute chibi likeness of Stanley Shen (fluffy short black hair with soft
 * side-swept bangs + thin rectangular glasses + friendly smile + rosy cheeks).
 * Centered around (0, 0) with approximate radius ~13 in SVG units; wrap in
 * <g transform="translate(x, y)"> to place anywhere inside a 120x88 viewBox.
 */
const ChibiStanleyHead = ({
	expression = "happy",
	glasses = true,
	facing = "front",
	swimCap = false,
	className,
}) => {
	const lookX = facing === "right" ? 1.4 : facing === "left" ? -1.4 : 0;

	return (
		<g className={className}>
			{/* Cute ears */}
			<circle
				cx="-11.8"
				cy="1.5"
				r="2.4"
				fill="#ffedd5"
				stroke="#18181b"
				strokeWidth="1.8"
			/>
			<circle
				cx="11.8"
				cy="1.5"
				r="2.4"
				fill="#ffedd5"
				stroke="#18181b"
				strokeWidth="1.8"
			/>

			{/* Base round chibi head */}
			<circle
				cx="0"
				cy="0"
				r="11.8"
				fill="#fff7ed"
				stroke="#18181b"
				strokeWidth="2.1"
			/>

			{swimCap ? (
				<>
					{/* Teal swim cap */}
					<path
						d="M -11.5 -1.5 C -11.5 -10.5, -5.5 -13.2, 0.5 -13.2 C 6.5 -13.2, 11.6 -9.8, 11.6 -1.5 C 8 -4.5, -7.5 -4.5, -11.5 -1.5 Z"
						fill="#0f766e"
						stroke="#18181b"
						strokeWidth="2"
						strokeLinejoin="round"
					/>
					{/* Cute little black hair tufts peeking beneath the cap */}
					<path
						d="M -6.2 -3.4 L -4.2 -0.6 L -2.1 -3.6 L 0.2 -0.8 L 2.8 -3.5"
						fill="#18181b"
						stroke="#18181b"
						strokeWidth="1.3"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
					{/* Swim goggles */}
					<rect
						x={-8.2 + lookX * 0.5}
						y="-2.4"
						width="7.2"
						height="5.2"
						rx="2.3"
						fill="#bae6fd"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
					<rect
						x={1 + lookX * 0.5}
						y="-2.4"
						width="7.2"
						height="5.2"
						rx="2.3"
						fill="#bae6fd"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
					<line
						x1={-1 + lookX * 0.5}
						y1="0.2"
						x2={1 + lookX * 0.5}
						y2="0.2"
						stroke="#18181b"
						strokeWidth="1.8"
					/>
					{/* Eye dots inside goggles */}
					<circle cx={-4.6 + lookX} cy="0.3" r="1.25" fill="#18181b" />
					<circle cx={4.6 + lookX} cy="0.3" r="1.25" fill="#18181b" />
					{/* Goggle sheen */}
					<line
						x1={-6.4 + lookX * 0.5}
						y1="-1"
						x2={-5.2 + lookX * 0.5}
						y2="-1"
						stroke="#ffffff"
						strokeWidth="1.1"
						strokeLinecap="round"
					/>
					<line
						x1={2.8 + lookX * 0.5}
						y1="-1"
						x2={4 + lookX * 0.5}
						y2="-1"
						stroke="#ffffff"
						strokeWidth="1.1"
						strokeLinecap="round"
					/>
				</>
			) : (
				<>
					{/* Fluffy short jet-black hair with soft side-swept bangs */}
					<path
						d="M -12.1 0.8 C -13.2 -6.2, -9.8 -13.4, -0.4 -13.8 C 7.6 -14.2, 13.1 -8.4, 12.2 0.8 C 11.4 -1.8, 10.2 -3.6, 8.6 -4.6 C 7.2 -2.6, 5.2 -2.2, 3.8 -4.4 C 1.8 -1.8, -0.8 -1.6, -2.5 -4.2 C -4.6 -1.8, -7.2 -2.0, -8.8 -4.2 C -10.2 -3.0, -11.4 -1.4, -12.1 0.8 Z"
						fill="#18181b"
						stroke="#18181b"
						strokeWidth="1.4"
						strokeLinejoin="round"
					/>
					{/* Subtle hair highlight */}
					<path
						d="M -5.5 -10.4 Q -0.5 -12.1 4.6 -10.2"
						fill="none"
						stroke="#52525b"
						strokeWidth="1.1"
						strokeLinecap="round"
						opacity="0.7"
					/>

					{/* Eyes */}
					{expression === "serene" ? (
						<>
							<path
								d={`M ${-6.2 + lookX} 0.6 Q ${-4.4 + lookX} -1.2 ${-2.6 + lookX} 0.6`}
								fill="none"
								stroke="#18181b"
								strokeWidth="1.7"
								strokeLinecap="round"
							/>
							<path
								d={`M ${2.6 + lookX} 0.6 Q ${4.4 + lookX} -1.2 ${6.2 + lookX} 0.6`}
								fill="none"
								stroke="#18181b"
								strokeWidth="1.7"
								strokeLinecap="round"
							/>
						</>
					) : (
						<>
							<circle
								cx={-4.4 + lookX}
								cy="0.6"
								r="1.35"
								fill="#18181b"
							/>
							<circle
								cx={4.4 + lookX}
								cy="0.6"
								r="1.35"
								fill="#18181b"
							/>
							<circle
								cx={-4.9 + lookX}
								cy="0.1"
								r="0.45"
								fill="#ffffff"
							/>
							<circle
								cx={3.9 + lookX}
								cy="0.1"
								r="0.45"
								fill="#ffffff"
							/>
						</>
					)}

					{/* Determined tiny brow for Tennis */}
					{expression === "determined" && (
						<>
							<line
								x1={-6.4 + lookX}
								y1="-2.2"
								x2={-2.8 + lookX}
								y2="-1.4"
								stroke="#18181b"
								strokeWidth="1.3"
								strokeLinecap="round"
							/>
							<line
								x1={6.4 + lookX}
								y1="-2.2"
								x2={2.8 + lookX}
								y2="-1.4"
								stroke="#18181b"
								strokeWidth="1.3"
								strokeLinecap="round"
							/>
						</>
					)}

					{/* Signature thin rectangular glasses */}
					{glasses && (
						<g>
							<rect
								x={-8.4 + lookX * 0.7}
								y="-1.7"
								width="7.4"
								height="4.8"
								rx="1.6"
								fill="#ffffff"
								fillOpacity="0.28"
								stroke="#3f3f46"
								strokeWidth="1.3"
							/>
							<rect
								x={1 + lookX * 0.7}
								y="-1.7"
								width="7.4"
								height="4.8"
								rx="1.6"
								fill="#ffffff"
								fillOpacity="0.28"
								stroke="#3f3f46"
								strokeWidth="1.3"
							/>
							<line
								x1={-1 + lookX * 0.7}
								y1="0.4"
								x2={1 + lookX * 0.7}
								y2="0.4"
								stroke="#3f3f46"
								strokeWidth="1.2"
							/>
							<line
								x1={-11.2}
								y1="0.3"
								x2={-8.4 + lookX * 0.7}
								y2="0.3"
								stroke="#3f3f46"
								strokeWidth="1.1"
							/>
							<line
								x1={8.4 + lookX * 0.7}
								y1="0.3"
								x2={11.2}
								y2="0.3"
								stroke="#3f3f46"
								strokeWidth="1.1"
							/>
						</g>
					)}
				</>
			)}

			{/* Soft rosy cheeks */}
			<ellipse
				cx={-6.8 + lookX * 0.5}
				cy="4.4"
				rx="2.1"
				ry="1.2"
				fill="#fda4af"
				opacity="0.72"
			/>
			<ellipse
				cx={6.8 + lookX * 0.5}
				cy="4.4"
				rx="2.1"
				ry="1.2"
				fill="#fda4af"
				opacity="0.72"
			/>

			{/* Friendly smile */}
			{expression === "focused" ? (
				<path
					d={`M ${-2.2 + lookX * 0.7} 5.4 Q ${lookX * 0.7} 6.8 ${2.4 + lookX * 0.7} 5.4`}
					fill="none"
					stroke="#18181b"
					strokeWidth="1.6"
					strokeLinecap="round"
				/>
			) : (
				<path
					d={`M ${-2.8 + lookX * 0.7} 5.2 Q ${lookX * 0.7} 7.6 ${2.8 + lookX * 0.7} 5.2`}
					fill="none"
					stroke="#18181b"
					strokeWidth="1.7"
					strokeLinecap="round"
				/>
			)}
		</g>
	);
};

export default ChibiStanleyHead;
