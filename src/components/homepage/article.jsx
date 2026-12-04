import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

import "./styles/article.css";

const Article = (props) => {
	const { title, description, date, link } = props;

	return (
		<Link href={link} className="homepage-article-card">
			<div className="homepage-article-content">
				<div className="homepage-article-date">{date}</div>
				<div className="homepage-article-title">{title}</div>
				<div className="homepage-article-description">{description}</div>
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

export default Article;

