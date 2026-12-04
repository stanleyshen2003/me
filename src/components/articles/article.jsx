import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

import "./style/article.css";

const Article = (props) => {
	const { date, category, readingTime, title, description, link } = props;

	return (
		<Link href={link} className="article-card-link">
			<article className="article">
				<div className="article-left-side">
					<div className="article-date">{date}</div>
				</div>

				<div className="article-right-side">
					<div className="article-meta">
						{category && (
							<span className="article-category-badge">
								{category}
							</span>
						)}
						{readingTime && (
							<span className="article-reading-time">
								{readingTime} min read
							</span>
						)}
					</div>
					<h2 className="article-title">{title}</h2>
					<p className="article-description">{description}</p>
					<div className="article-link">
						<span>Read article</span>
						<FontAwesomeIcon
							className="article-link-chevron"
							style={{ fontSize: "10px" }}
							icon={faChevronRight}
						/>
					</div>
				</div>
			</article>
		</Link>
	);
};

export default Article;


