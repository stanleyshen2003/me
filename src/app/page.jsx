import React from "react";
import { faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGithub,
	faLinkedin,
	faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import Footer from "../components/common/footer";
import JsonLd from "../components/common/JsonLd";
import HomepageLogo from "../components/homepage/HomepageLogo";
import Article from "../components/homepage/article";
import Works from "../components/homepage/works";
import Highlights from "../components/homepage/highlights";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import { getArticleMetadataList } from "../content/articles";
import { buildPageMetadata, getSeoForPage } from "../config/seo";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "../config/site";
import withBase from "../shared/utils/asset";

import "./homepage.css";

const homeSeo = getSeoForPage("home");

export const metadata = buildPageMetadata({
	title: homeSeo.title,
	description: homeSeo.description,
	path: "/",
	keywords: homeSeo.keywords,
	absoluteTitle: true,
});

export default function HomePage() {
	const articles = getArticleMetadataList();

	const jsonLd = [
		{
			"@context": "https://schema.org",
			"@type": "WebSite",
			name: SITE_NAME,
			url: `${SITE_URL}/`,
			description: homeSeo.description,
		},
		{
			"@context": "https://schema.org",
			"@type": "Person",
			name: "Yu-Hong Shen",
			alternateName: "Stanley Shen",
			url: `${SITE_URL}/`,
			image: DEFAULT_OG_IMAGE,
			email: `mailto:${INFO.main.email}`,
			jobTitle: "Product Development Engineer (Full-Stack)",
			worksFor: {
				"@type": "Organization",
				name: "Synology",
			},
			alumniOf: {
				"@type": "CollegeOrUniversity",
				name: "National Yang Ming Chiao Tung University",
			},
			sameAs: [
				INFO.socials.github,
				INFO.socials.linkedin,
				INFO.socials.instagram,
			],
		},
	];

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<HomepageLogo />

				<main id="main-content" className="homepage-container">
					<div className="homepage-first-area">
						<div className="homepage-first-area-left-side">
							<h1 className="title homepage-title">
								{INFO.homepage.title}
							</h1>

							<p className="subtitle homepage-subtitle">
								{INFO.homepage.description}
							</p>
						</div>

						<div className="homepage-first-area-right-side">
							<div className="homepage-image-container">
								<div className="homepage-image-wrapper">
									<img
										src={withBase("homepage.webp")}
										alt="Stanley Shen portrait"
										className="homepage-image"
									/>
								</div>
							</div>
						</div>
					</div>

					<div className="homepage-socials">
						<a
							href={withBase("cv_new.pdf")}
							target="_blank"
							rel="noreferrer"
							download="Stanley_Shen_CV.pdf"
							aria-label="Download Stanley Shen's CV"
							title="Download CV"
							className="homepage-social-link"
						>
							<img
								src={withBase("cv.svg")}
								alt=""
								aria-hidden="true"
								style={{ width: "22px", height: "22px" }}
								className="homepage-social-icon"
							/>
						</a>
						<a
							href={INFO.socials.github}
							target="_blank"
							rel="noreferrer"
							aria-label="GitHub profile"
							title="GitHub"
							className="homepage-social-link"
						>
							<FontAwesomeIcon
								icon={faGithub}
								className="homepage-social-icon"
							/>
						</a>
						<a
							href={INFO.socials.linkedin}
							target="_blank"
							rel="noreferrer"
							aria-label="LinkedIn profile"
							title="LinkedIn"
							className="homepage-social-link"
						>
							<FontAwesomeIcon
								icon={faLinkedin}
								className="homepage-social-icon"
							/>
						</a>
						<a
							href={INFO.socials.instagram}
							target="_blank"
							rel="noreferrer"
							aria-label="Instagram profile"
							title="Instagram"
							className="homepage-social-link"
						>
							<FontAwesomeIcon
								icon={faInstagram}
								className="homepage-social-icon"
							/>
						</a>
						<a
							href={`mailto:${INFO.main.email}`}
							target="_blank"
							rel="noreferrer"
							aria-label={`Email ${INFO.main.email}`}
							title="Email"
							className="homepage-social-link"
						>
							<FontAwesomeIcon
								icon={faMailBulk}
								className="homepage-social-icon"
							/>
						</a>
					</div>

					<div className="homepage-projects">
						<AllProjects />
					</div>

					<div className="homepage-after-title">
						<div className="homepage-articles">
							{articles.map((article) => (
								<div
									className="homepage-article"
									key={article.slug}
								>
									<Article
										date={article.date}
										title={article.title}
										description={article.description}
										link={`/article/${article.slug}/`}
									/>
								</div>
							))}
						</div>

						<div className="homepage-works">
							<Works />
							<Highlights />
						</div>
					</div>

					<div className="page-footer">
						<Footer />
					</div>
				</main>
			</div>
		</div>
	);
}
