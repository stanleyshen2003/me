import React from "react";

import Footer from "../../components/common/Footer";
import Logo from "../../components/common/Logo";
import JsonLd from "../../components/common/JsonLd";
import AboutTimeline from "../../components/about/AboutTimeline";

import INFO from "../../data/user";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "../../config/site";

import "./career.css";

const careerSeo = getSeoForPage("career");

export const metadata = buildPageMetadata({
	title: careerSeo.title,
	description: careerSeo.description,
	path: "/career",
	keywords: careerSeo.keywords,
	image: DEFAULT_OG_IMAGE,
});

export default function CareerPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		url: absoluteUrl("/career"),
		mainEntity: {
			"@type": "Person",
			name: "Yu-Hong Shen",
			alternateName: "Stanley Shen",
			description: careerSeo.description,
			image: DEFAULT_OG_IMAGE,
			email: `mailto:${INFO.main.email}`,
			sameAs: [
				INFO.socials.github,
				INFO.socials.linkedin,
				INFO.socials.instagram,
			],
		},
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<div className="career-logo-container">
					<div className="career-logo">
						<Logo width={40} />
					</div>
				</div>

				<main id="main-content" className="career-container">
					<h1 className="title career-title">Career Timeline</h1>

					<AboutTimeline items={INFO.timeline} />
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
