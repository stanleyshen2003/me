import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

import { preloadRoute } from "../../app/router/routes";

import "./style/article.css";

const Article = (props) => {
	const { date, category, readingTime, title, description, link } = props;

	const handlePreload = () => preloadRoute(link);

	return (
		<Link
			to={link}
			className="article-card-link"
			onMouseEnter={handlePreload}
			onFocus={handlePreload}
		>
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
						Read article{" "}
						<FontAwesomeIcon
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

