"use client";

import React, { useEffect, useId, useState, useSyncExternalStore } from "react";

import { getTheme, subscribeTheme } from "../../shared/utils/theme";
import { loadMermaid } from "./prefetch";

const readColor = (styles, name) => styles.getPropertyValue(name).trim();

/* Diagram colors come from the site's own tokens, so they follow the theme. */
const themeVariables = () => {
	const styles = getComputedStyle(document.documentElement);
	const ink = readColor(styles, "--primary-color");
	const line = readColor(styles, "--tertiary-color");
	const accent = readColor(styles, "--link-color");
	const soft = readColor(styles, "--accent-soft");
	const surface = readColor(styles, "--surface");
	return {
		darkMode: getTheme() === "dark",
		background: surface,
		primaryColor: soft,
		primaryBorderColor: accent,
		primaryTextColor: ink,
		secondaryColor: surface,
		tertiaryColor: readColor(styles, "--surface-muted"),
		tertiaryBorderColor: readColor(styles, "--quaternary-color"),
		tertiaryTextColor: ink,
		lineColor: line,
		textColor: ink,
		edgeLabelBackground: surface,
		noteBkgColor: readColor(styles, "--amber-soft"),
		noteTextColor: ink,
		noteBorderColor: readColor(styles, "--amber-line"),
		actorLineColor: line,
		signalColor: line,
		signalTextColor: ink,
	};
};

const Mermaid = ({ code }) => {
	const id = `mermaid-${useId().replace(/[^\w-]/g, "")}`;
	const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light");
	const [svg, setSvg] = useState("");
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		let cancelled = false;

		loadMermaid()
			.then(async ({ default: mermaid }) => {
				await document.fonts?.ready;
				mermaid.initialize({
					startOnLoad: false,
					securityLevel: "strict",
					theme: "base",
					themeVariables: themeVariables(),
					fontFamily: getComputedStyle(document.body).fontFamily,
				});
				return mermaid.render(id, code);
			})
			.then((result) => {
				if (!cancelled) {
					setSvg(result.svg);
					setFailed(false);
				}
			})
			.catch(() => {
				if (!cancelled) setFailed(true);
			});

		return () => {
			cancelled = true;
		};
	}, [id, code, theme]);

	if (failed) {
		return (
			<pre className="note-diagram-source">
				<code>{code}</code>
			</pre>
		);
	}

	return (
		<div
			className="note-diagram"
			aria-busy={!svg}
			dangerouslySetInnerHTML={{ __html: svg }}
		/>
	);
};

export default Mermaid;
