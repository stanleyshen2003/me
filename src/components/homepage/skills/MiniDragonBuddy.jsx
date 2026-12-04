import React from "react";

/**
 * Cute mini yellow Nailong (奶龍) mascot opponent/partner for rally sports.
 * Centered around (0, 0), facing left toward Chibi Stanley.
 */
const MiniDragonBuddy = ({ className }) => (
	<g className={className}>
		{/* Cute little tail */}
		<path
			d="M 8 11 Q 15 10 14 4 Q 11 5 9 8"
			fill="#fde047"
			stroke="#18181b"
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
		{/* Chubby yellow dino body */}
		<ellipse
			cx="1"
			cy="10.5"
			rx="8.5"
			ry="8"
			fill="#fde047"
			stroke="#18181b"
			strokeWidth="2"
		/>
		{/* Cream belly */}
		<ellipse cx="-1.5" cy="11.5" rx="4.5" ry="5.2" fill="#fef9c3" />
		{/* Cute tiny feet */}
		<ellipse
			cx="-3"
			cy="18.2"
			rx="3.2"
			ry="1.9"
			fill="#fde047"
			stroke="#18181b"
			strokeWidth="1.8"
		/>
		<ellipse
			cx="4.5"
			cy="18.2"
			rx="3.2"
			ry="1.9"
			fill="#fde047"
			stroke="#18181b"
			strokeWidth="1.8"
		/>
		{/* Tiny round horns on top */}
		<circle
			cx="-3.5"
			cy="-10.5"
			r="2.4"
			fill="#facc15"
			stroke="#18181b"
			strokeWidth="1.7"
		/>
		<circle
			cx="3.5"
			cy="-10.5"
			r="2.4"
			fill="#facc15"
			stroke="#18181b"
			strokeWidth="1.7"
		/>
		{/* Round chubby Nailong head */}
		<ellipse
			cx="0"
			cy="-2.5"
			rx="10.2"
			ry="9.2"
			fill="#fde047"
			stroke="#18181b"
			strokeWidth="2"
		/>
		{/* Cute eye dots looking left */}
		<circle cx="-4.8" cy="-3.4" r="1.3" fill="#18181b" />
		<circle cx="1.8" cy="-3.4" r="1.3" fill="#18181b" />
		<circle cx="-5.2" cy="-3.9" r="0.45" fill="#ffffff" />
		<circle cx="1.4" cy="-3.9" r="0.45" fill="#ffffff" />
		{/* Rosy cheeks */}
		<ellipse
			cx="-6.8"
			cy="-0.4"
			rx="1.9"
			ry="1.1"
			fill="#fb7185"
			opacity="0.6"
		/>
		<ellipse
			cx="4.2"
			cy="-0.4"
			rx="1.9"
			ry="1.1"
			fill="#fb7185"
			opacity="0.6"
		/>
		{/* Happy open smile */}
		<path
			d="M -4.2 0.2 Q -1.6 3.0 1.0 0.2"
			fill="none"
			stroke="#18181b"
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
	</g>
);

export default MiniDragonBuddy;
