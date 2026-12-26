import React from "react";

import Project from "./Project";

import INFO from "../../data/user";

import "./styles/allProjects.css";

const AllProjects = () => {
	return (
		<div className="all-projects-container">
			{INFO.projects.map((project) => (
				<div className="all-projects-project" key={project.id}>
					<Project
						logo={project.logo}
						invertLogoInDark={project.invertLogoInDark}
						title={project.title}
						description={project.description}
						linkText={project.linkText}
						link={project.link}
					/>
				</div>
			))}
		</div>
	);
};

export default AllProjects;
