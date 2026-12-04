"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowUpRightFromSquare,
	faChevronDown,
	faChevronUp,
	faCodeMerge,
} from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";

import "./styles/openSource.css";

const INITIAL_VISIBLE_COUNT = 6;

const OpenSource = () => {
	const [expanded, setExpanded] = useState(false);
	const totalCount = INFO.openSource.length;
	const hasOverflow = totalCount > INITIAL_VISIBLE_COUNT;
	const visibleItems =
		hasOverflow && !expanded
			? INFO.openSource.slice(0, INITIAL_VISIBLE_COUNT)
			: INFO.openSource;

	return (
		<section
			className="opensource-section"
			aria-labelledby="opensource-heading"
		>
			<div className="projects-section-heading-row">
				<h2
					id="opensource-heading"
					className="projects-section-heading"
				>
					Open Source
				</h2>
				<span className="projects-section-badge">
					{totalCount} Merged PRs
				</span>
			</div>

			<div id="opensource-list" className="opensource-list">
				{visibleItems.map((item) => (
					<div
						className="opensource-row"
						key={`${item.repo}-${item.pr}`}
					>
						<a
							href={item.link}
							target="_blank"
							rel="noopener noreferrer"
							className="opensource-card"
							title={item.title}
							aria-label={`${item.repo} ${item.pr} (${item.tag}): ${item.title}`}
						>
							<div className="opensource-meta">
								<div className="opensource-badges">
									<span className="opensource-repo">
										{item.repo}
									</span>
									<span
										className="opensource-pr-pill"
										title="Merged PR"
										aria-label={`Merged PR ${item.pr}`}
									>
										<FontAwesomeIcon
											icon={faCodeMerge}
											className="opensource-pr-icon"
											aria-hidden="true"
										/>
										<span>{item.pr}</span>
									</span>
									<span className="opensource-tag">
										{item.tag}
									</span>
								</div>
								<FontAwesomeIcon
									icon={faArrowUpRightFromSquare}
									className="opensource-external-icon"
									aria-hidden="true"
								/>
							</div>
						</a>
					</div>
				))}
			</div>

			{hasOverflow && (
				<div className="opensource-toggle-row">
					<button
						type="button"
						className="opensource-toggle-btn"
						onClick={() => setExpanded((prev) => !prev)}
						aria-expanded={expanded}
						aria-controls="opensource-list"
					>
						<span>
							{expanded ? "Show less" : `Show all (${totalCount})`}
						</span>
						<FontAwesomeIcon
							icon={expanded ? faChevronUp : faChevronDown}
							className="opensource-toggle-icon"
							aria-hidden="true"
						/>
					</button>
				</div>
			)}
		</section>
	);
};

export default OpenSource;
