import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";

import "./styles/publications.css";

const highlightAuthor = (authorsText) => {
	const target = "Yu-Hong Shen";
	const parts = authorsText.split(target);
	if (parts.length === 1) return authorsText;

	return parts.map((part, idx) => (
		<React.Fragment key={idx}>
			{part}
			{idx < parts.length - 1 && (
				<strong className="publication-author-self">{target}</strong>
			)}
		</React.Fragment>
	));
};

const Publications = () => {
	return (
		<section
			className="publications-section"
			aria-labelledby="publications-heading"
		>
			<h2 id="publications-heading" className="projects-section-heading">
				Publications
			</h2>

			<div className="publications-list">
				{INFO.publications.map((pub) => (
					<div className="publication-row" key={pub.title}>
						<article className="publication-card">
							<div className="publication-meta">
								<span className="publication-venue">
									{pub.venue}
								</span>
								{pub.year && (
									<span
										className="publication-year"
										title={pub.conferenceDate || pub.year}
									>
										{pub.year}
									</span>
								)}
							</div>

							<h3 className="publication-title">
								{pub.link ? (
									<a
										href={pub.link}
										target="_blank"
										rel="noopener noreferrer"
									>
										{pub.title}
									</a>
								) : (
									pub.title
								)}
							</h3>

							{pub.authors && (
								<p className="publication-authors">
									{highlightAuthor(pub.authors)}
								</p>
							)}

							{pub.summary && (
								<p className="publication-summary">
									{pub.summary}
								</p>
							)}

							{pub.link && (
								<div className="publication-actions">
									<a
										href={pub.link}
										target="_blank"
										rel="noopener noreferrer"
										className="publication-link"
									>
										<span>{pub.linkLabel || "View Paper"}</span>
										<FontAwesomeIcon
											icon={faArrowUpRightFromSquare}
											className="publication-link-icon"
										/>
									</a>
								</div>
							)}
						</article>
					</div>
				))}
			</div>
		</section>
	);
};

export default Publications;
