import React from "react";
import Link from "next/link";
import { faChevronRight, faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGithub,
	faLinkedin,
	faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import Footer from "../components/common/Footer";
import JsonLd from "../components/common/JsonLd";
import Logo from "../components/common/Logo";
import SquishyHero from "../components/homepage/SquishyHero";
import HomepageArticle from "../components/homepage/HomepageArticle";
import Works from "../components/homepage/Works";
import Highlights from "../components/homepage/Highlights";
import Skills from "../components/homepage/Skills";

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
			// TODO(onboarding): Uncomment Synology role after onboarding
			// jobTitle: "Product Development Engineer (Full-Stack)",
			// worksFor: {
			// 	"@type": "Organization",
			// 	name: "Synology",
			// },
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
				<div className="homepage-logo-container">
					<div className="homepage-logo">
						<Logo
							width={40}
							link={false}
							src={INFO.main.logo}
							name={INFO.main.name}
						/>
					</div>
				</div>

				<main id="main-content" className="homepage-container">
					<div className="homepage-first-area">
						<div className="homepage-first-area-left-side">
							<div className="homepage-intro">
								<h1 className="title homepage-title">
									{INFO.homepage.title}
								</h1>

								<p className="subtitle homepage-subtitle">
									{INFO.homepage.description}
								</p>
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
									<svg
										viewBox="3 3 18 18"
										fill="none"
										width="22"
										height="22"
										aria-hidden="true"
										focusable="false"
										className="homepage-social-icon"
									>
										<path
											d="M13 9L15 15L17 9M10 15C9.06812 15 8.60218 15 8.23463 14.8478C7.74458 14.6448 7.35523 14.2554 7.15224 13.7654C7 13.3978 7 12.9319 7 12C7 11.0681 7 10.6022 7.15224 10.2346C7.35523 9.74458 7.74458 9.35523 8.23463 9.15224C8.60218 9 9.06812 9 10 9M7.2 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.07989 4 7.2V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.07989 20 7.2 20Z"
											stroke="currentColor"
											strokeWidth="2"
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
									</svg>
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
						</div>

						<div className="homepage-first-area-right-side">
							<div className="homepage-image-container">
								<SquishyHero />
							</div>
						</div>
					</div>

					<section
						className="homepage-skills"
						aria-labelledby="homepage-skills-heading"
					>
						<Skills />
					</section>

					<div className="homepage-after-title">
						<section
							className="homepage-articles"
							aria-labelledby="homepage-articles-heading"
						>
							<div className="homepage-articles-header">
								<h2
									id="homepage-articles-heading"
									className="homepage-section-heading"
								>
									Articles
								</h2>
								<Link
									href="/articles/"
									prefetch={false}
									className="homepage-articles-all-link"
								>
									All articles
									<FontAwesomeIcon
										icon={faChevronRight}
										className="homepage-articles-all-chevron"
										aria-hidden="true"
									/>
								</Link>
							</div>
							{articles.map((article) => (
								<div
									className="homepage-article"
									key={article.slug}
								>
									<HomepageArticle
										date={article.date}
										title={article.title}
										description={article.description}
										link={`/article/${article.slug}/`}
										lang={article.lang}
									/>
								</div>
							))}
						</section>

						<div className="homepage-works">
							<Works />
							<Highlights />
						</div>
					</div>
				</main>

				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
