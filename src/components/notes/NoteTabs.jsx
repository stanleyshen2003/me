"use client";

import React, { useId, useRef, useState } from "react";

/* Children are the `note-tab` panels that mkdocs.js writes, titled by `title`. */
const NoteTabs = ({ children }) => {
	const id = useId();
	const buttonsRef = useRef([]);
	const [active, setActive] = useState(0);
	const panels = React.Children.toArray(children).filter((child) =>
		React.isValidElement(child)
	);

	const handleKeyDown = (event) => {
		const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
		if (!step) return;
		event.preventDefault();
		const next = (active + step + panels.length) % panels.length;
		setActive(next);
		buttonsRef.current[next]?.focus();
	};

	return (
		<div className="note-tabs">
			<div className="note-tablist" role="tablist" onKeyDown={handleKeyDown}>
				{panels.map((panel, index) => (
					<button
						key={panel.props.title}
						ref={(element) => {
							buttonsRef.current[index] = element;
						}}
						type="button"
						role="tab"
						id={`${id}-tab-${index}`}
						aria-controls={`${id}-panel-${index}`}
						aria-selected={index === active}
						tabIndex={index === active ? 0 : -1}
						onClick={() => setActive(index)}
					>
						{panel.props.title}
					</button>
				))}
			</div>
			{panels.map((panel, index) => (
				<div
					key={panel.props.title}
					role="tabpanel"
					id={`${id}-panel-${index}`}
					aria-labelledby={`${id}-tab-${index}`}
					hidden={index !== active}
				>
					{panel.props.children}
				</div>
			))}
		</div>
	);
};

export default NoteTabs;
