import React from "react";

import Footer from "../../components/common/Footer";
import Logo from "../../components/common/Logo";
import JsonLd from "../../components/common/JsonLd";
import Socials from "../../components/about/Socials";
import AboutTimeline from "../../components/about/AboutTimeline";

import INFO from "../../data/user";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";
import { SITE_URL, absoluteUrl } from "../../config/site";
import withBase from "../../shared/utils/asset";

import "./about.css";

const aboutSeo = getSeoForPage("about");

export const metadata = buildPageMetadata({
	title: aboutSeo.title,
	description: aboutSeo.description,
	path: "/about",
	keywords: aboutSeo.keywords,
	image: `${SITE_URL}/about.webp`,
});

export default function AboutPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		url: absoluteUrl("/about"),
		mainEntity: {
			"@type": "Person",
			name: "Yu-Hong Shen",
			alternateName: "Stanley Shen",
			description: aboutSeo.description,
			image: `${SITE_URL}/about.webp`,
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
				<div className="about-logo-container">
					<div className="about-logo">
						<Logo width={40} />
					</div>
				</div>

				<main id="main-content" className="about-container">
					<section className="about-hero" aria-label="Introduction">
						<div className="about-hero-content">
							<h1 className="title about-title">
								{INFO.about.title}
							</h1>

							<div className="about-socials">
								<Socials />
							</div>
						</div>

						<div className="about-hero-media">
							<div className="about-image-container">
								<div className="about-image-wrapper">
									<img
										src={withBase("about.webp")}
										alt="Stanley Shen"
										width={1024}
										height={1068}
										className="about-image"
									/>
								</div>
							</div>
						</div>
					</section>

					<section
						className="about-career-section"
						aria-labelledby="about-career-heading"
					>
						<h2
							id="about-career-heading"
							className="title about-career-title"
						>
							Career
						</h2>

						<AboutTimeline items={INFO.timeline} />
					</section>
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}

