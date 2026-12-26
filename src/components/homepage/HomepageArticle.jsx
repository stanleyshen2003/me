"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

import "./styles/article.css";

const HomepageArticle = (props) => {
	const { title, description, date, link, lang } = props;

	// An article brings the Markdown renderer, so wait for a sign of interest
	const [wanted, setWanted] = useState(false);
	const want = () => setWanted(true);

	return (
		<Link
			href={link}
			prefetch={wanted ? null : false}
			onMouseEnter={want}
			onTouchStart={want}
			onFocus={want}
			className="homepage-article-card"
		>
			<div className="homepage-article-content">
				<div className="homepage-article-date">{date}</div>
				<h3 className="homepage-article-title" lang={lang}>
					{title}
				</h3>
				<div className="homepage-article-description" lang={lang}>
					{description}
				</div>
				<div className="homepage-article-link">
					<span>Read article</span>
					<FontAwesomeIcon
						className="homepage-article-chevron"
						style={{ fontSize: "10px" }}
						icon={faChevronRight}
					/>
				</div>
			</div>
		</Link>
	);
};

export default HomepageArticle;

