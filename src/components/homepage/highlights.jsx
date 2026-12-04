import React from "react";
import { faGraduationCap } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";
import INFO from "../../data/user";

import "./styles/highlights.css";

const Highlights = () => {
	const { education, publications, certificates } = INFO;

	return (
		<div className="highlights">
			<Card
				icon={faGraduationCap}
				title="Education & Highlights"
				body={
					<div className="highlights-body">
						<div className="highlights-section">
							{education.map((edu) => (
								<div className="highlight-item" key={edu.degree}>
									<div className="highlight-row">
										<div className="highlight-title">
											{edu.school}
										</div>
										<div className="highlight-period">
											{edu.period}
										</div>
									</div>
									<div className="highlight-subtitle">
										{edu.degree}
									</div>
									<div className="highlight-meta">
										{edu.meta}
									</div>
								</div>
							))}
						</div>

						{publications.length > 0 && (
							<div className="highlights-section highlights-divider">
								<div className="highlights-label">
									Publications
								</div>
								{publications.map((pub) => (
									<div
										className="highlight-pub"
										key={pub.title}
									>
										{pub.link ? (
											<a
												href={pub.link}
												target="_blank"
												rel="noreferrer"
												className="highlight-pub-title"
											>
												{pub.title}
											</a>
										) : (
											<div className="highlight-pub-title">
												{pub.title}
											</div>
										)}
										<div className="highlight-pub-venue">
											{pub.venue}
										</div>
									</div>
								))}
							</div>
						)}

						{certificates.length > 0 && (
							<div className="highlights-section highlights-divider">
								<div className="highlights-label">
									Certificates
								</div>
								<div className="highlights-badges">
									{certificates.map((cert) => (
										<span
											className="highlight-badge"
											key={cert.name}
											title={cert.detail}
										>
											{cert.name}
										</span>
									))}
								</div>
							</div>
						)}
					</div>
				}
			/>
		</div>
	);
};

export default Highlights;
