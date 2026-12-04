import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowUpRightFromSquare,
	faCodeMerge,
} from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";

import "./styles/openSource.css";

const OpenSource = () => {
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
					{INFO.openSource.length} Merged PRs
				</span>
			</div>

			<div className="opensource-list">
				{INFO.openSource.map((item) => (
					<div
						className="opensource-row"
						key={`${item.repo}-${item.pr}`}
					>
						<a
							href={item.link}
							target="_blank"
							rel="noopener noreferrer"
							className="opensource-card"
						>
							<div className="opensource-meta">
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
								<FontAwesomeIcon
									icon={faArrowUpRightFromSquare}
									className="opensource-external-icon"
									aria-hidden="true"
								/>
							</div>

							<div className="opensource-title">{item.title}</div>
						</a>
					</div>
				))}
			</div>
		</section>
	);
};

export default OpenSource;
