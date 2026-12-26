"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-solid-svg-icons";

import { toggleTheme } from "../../shared/utils/theme";

const ThemeToggle = () => (
	<button
		type="button"
		className="theme-toggle"
		onClick={toggleTheme}
		aria-label="Switch between light and dark mode"
		title="Light / dark mode"
	>
		<FontAwesomeIcon icon={faMoon} className="theme-toggle-moon" />
		{/* Font Awesome's sun reads as a settings gear at this size */}
		<svg
			className="theme-toggle-sun"
			viewBox="0 0 24 24"
			width="18"
			height="18"
			fill="none"
			stroke="currentColor"
			strokeWidth="2.2"
			strokeLinecap="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="4" fill="currentColor" />
			<path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
		</svg>
	</button>
);

export default ThemeToggle;
