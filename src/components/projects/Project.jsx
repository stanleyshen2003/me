import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLink } from "@fortawesome/free-solid-svg-icons";

import "./styles/project.css";

const Project = (props) => {
	const { logo, invertLogoInDark, title, description, linkText, link } =
		props;

	return (
		<React.Fragment>
			<div className="project">
				<a href={link} target="_blank" rel="noopener noreferrer">
					<div className="project-container">
						<div
							className={
								invertLogoInDark
									? "project-logo invert-in-dark"
									: "project-logo"
							}
						>
							<img
								src={logo}
								alt=""
								aria-hidden="true"
								loading="lazy"
								decoding="async"
							/>
						</div>
						<div className="project-title">{title}</div>
						<div className="project-description">{description}</div>
						<div className="project-link">
							<div className="project-link-icon">
								<FontAwesomeIcon icon={faLink} />
							</div>

							<div className="project-link-text">{linkText}</div>
						</div>
					</div>
				</a>
			</div>
		</React.Fragment>
	);
};

export default Project;
