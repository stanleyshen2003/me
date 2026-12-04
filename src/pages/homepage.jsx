import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";

import { faMailBulk } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faGithub,
	faLinkedin,
	faInstagram,
} from "@fortawesome/free-brands-svg-icons";

import Logo from "../components/common/logo";
import Footer from "../components/common/footer";
import Article from "../components/homepage/article";
import Works from "../components/homepage/works";
import Highlights from "../components/homepage/highlights";
import AllProjects from "../components/projects/allProjects";

import INFO from "../data/user";
import myArticles from "../content/articles";
import { getSeoForPage } from "../config/seo";
import withBase from "../shared/utils/asset";

import "./styles/homepage.css";

const Homepage = () => {
	const [stayLogo, setStayLogo] = useState(false);
	const [logoSize, setLogoSize] = useState(80);
	const [oldLogoSize, setOldLogoSize] = useState(80);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			let scroll = Math.round(window.pageYOffset, 2);

			let newLogoSize = 80 - (scroll * 4) / 10;

			if (newLogoSize < oldLogoSize) {
				if (newLogoSize > 40) {
					setLogoSize(newLogoSize);
					setOldLogoSize(newLogoSize);
					setStayLogo(false);
				} else {
					setStayLogo(true);
				}
			} else {
				setLogoSize(newLogoSize);
				setStayLogo(false);
			}
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, [logoSize, oldLogoSize]);

	const currentSEO = getSeoForPage("home");

	const logoStyle = {
		display: "flex",
		position: stayLogo ? "fixed" : "relative",
		top: stayLogo ? "4vh" : "auto",
		zIndex: 999,
		border: stayLogo ? "1px solid white" : "none",
		borderRadius: stayLogo ? "50%" : "none",
		boxShadow: stayLogo ? "0px 4px 10px rgba(0, 0, 0, 0.25)" : "none",
		opacity: stayLogo ? 0.5 : 1,
	};

	return (
		<React.Fragment>
			<Helmet>
				<title>{INFO.main.title}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<div className="content-wrapper">
					<div className="homepage-logo-container">
						<div
							className={
								stayLogo
									? "homepage-floating-logo is-fixed"
									: "homepage-floating-logo"
							}
							style={logoStyle}
						>
							<Logo
								width={stayLogo ? "40px" : logoSize}
								link={false}
							/>
						</div>
					</div>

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
							>
								<img
									src={withBase("cv.svg")}
									alt=""
									aria-hidden="true"
									style={{ width: "24px", height: "24px" }}
									className="svg-inline--fa fa-envelopes-bulk homepage-social-icon"
								/>
							</a>
							<a
								href={INFO.socials.github}
								target="_blank"
								rel="noreferrer"
								aria-label="GitHub profile"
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
								{myArticles.map((article) => (
									<div
										className="homepage-article"
										key={article.slug}
									>
										<Article
											date={article.date}
											title={article.title}
											description={article.description}
											link={`/article/${article.slug}`}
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
		</React.Fragment>
	);
};

export default Homepage;
