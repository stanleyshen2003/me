import React from "react";

import Footer from "../../components/common/footer";
import Logo from "../../components/common/logo";
import JsonLd from "../../components/common/JsonLd";
import Publications from "../../components/projects/publications";
import OpenSource from "../../components/projects/openSource";
import AllProjects from "../../components/projects/allProjects";

import INFO from "../../data/user";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";
import { absoluteUrl } from "../../config/site";

import "./projects.css";

const projectsSeo = getSeoForPage("projects");

export const metadata = buildPageMetadata({
	title: projectsSeo.title,
	description: projectsSeo.description,
	path: "/projects",
	keywords: projectsSeo.keywords,
});

export default function ProjectsPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: INFO.pj.title,
		description: projectsSeo.description,
		url: absoluteUrl("/projects"),
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<div className="projects-logo-container">
					<div className="projects-logo">
						<Logo width={40} />
					</div>
				</div>
				<main id="main-content" className="projects-container">
					<h1 className="title projects-title">{INFO.pj.title}</h1>

					<p className="subtitle projects-subtitle">
						{INFO.pj.description}
					</p>

					<div className="projects-highlights-grid">
						<Publications />
						<OpenSource />
					</div>

					<section
						className="projects-list"
						aria-labelledby="selected-projects-heading"
					>
						<div className="projects-section-heading-row">
							<h2
								id="selected-projects-heading"
								className="projects-section-heading"
							>
								Projects
							</h2>
						</div>
						<AllProjects />
					</section>
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}

