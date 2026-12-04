"use client";

import React, { useMemo, useState } from "react";
import Article from "./article";

const ArticlesListClient = ({ articles, categories }) => {
	const [selectedCategory, setSelectedCategory] = useState("All");

	const categoryCounts = useMemo(() => {
		const counts = { All: articles.length };
		for (const article of articles) {
			counts[article.category] = (counts[article.category] || 0) + 1;
		}
		return counts;
	}, [articles]);

	const filteredArticles = useMemo(
		() =>
			selectedCategory === "All"
				? articles
				: articles.filter(
						(article) => article.category === selectedCategory
					),
		[articles, selectedCategory]
	);

	return (
		<React.Fragment>
			<div
				className="category-row"
				role="group"
				aria-label="Filter articles by category"
			>
				{categories.map((category) => {
					const isSelected = selectedCategory === category;
					return (
						<button
							key={category}
							type="button"
							aria-pressed={isSelected}
							className={`category-button ${
								isSelected ? "selected" : ""
							}`}
							onClick={() => setSelectedCategory(category)}
						>
							<span>{category}</span>
							<span className="category-count">
								{categoryCounts[category] || 0}
							</span>
						</button>
					);
				})}
			</div>

			<div className="articles-container">
				<div className="articles-wrapper">
					{filteredArticles.length > 0 ? (
						filteredArticles.map((article) => (
							<div
								className="articles-article"
								key={article.slug}
							>
								<Article
									date={article.date}
									category={article.category}
									readingTime={article.readingTime}
									title={article.title}
									description={article.description}
									link={`/article/${article.slug}/`}
								/>
							</div>
						))
					) : (
						<div className="articles-empty">
							<p>
								No articles in{" "}
								<strong>{selectedCategory}</strong> yet.
							</p>
							<button
								type="button"
								className="articles-empty-reset"
								onClick={() => setSelectedCategory("All")}
							>
								Show all articles
							</button>
						</div>
					)}
				</div>
			</div>
		</React.Fragment>
	);
};

export default ArticlesListClient;
