import React from "react";

import Footer from "../../components/common/footer";
import Logo from "../../components/common/logo";
import JsonLd from "../../components/common/JsonLd";
import Socials from "../../components/about/socials";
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
					<div className="about-main">
						<div className="about-right-side">
							<h1 className="title about-title">
								{INFO.about.title}
							</h1>

							<div
								className="about-quick-badges"
								aria-label="Credentials and certificates"
							>
								<span className="about-quick-badge">
									M.S. CS @ NYCU
								</span>
								<span className="about-quick-badge">
									Synology PDE (Full-Stack)
								</span>
								{INFO.certificates.map((cert) => (
									<span
										key={cert.name}
										className="about-quick-badge"
										title={cert.detail}
									>
										{cert.name}
									</span>
								))}
							</div>

							<AboutTimeline items={INFO.timeline} />
						</div>

						<aside className="about-left-side">
							<div className="about-sidebar-sticky">
								<div className="about-image-container">
									<div className="about-image-wrapper">
										<img
											src={withBase("about.webp")}
											alt="Stanley Shen"
											className="about-image"
										/>
									</div>
								</div>

								<div className="about-socials">
									<Socials />
								</div>
							</div>
						</aside>
					</div>
					<div className="about-socials-mobile">
						<Socials />
					</div>
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}

