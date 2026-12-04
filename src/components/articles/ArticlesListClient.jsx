"use client";

import React, { useMemo, useState } from "react";
import Article from "./Article";

const ArticlesListClient = ({ articles, categories }) => {
	const [selectedCategory, setSelectedCategory] = useState(null);

	const categoryCounts = useMemo(() => {
		const counts = new Map();
		for (const article of articles) {
			counts.set(
				article.category,
				(counts.get(article.category) ?? 0) + 1
			);
		}
		return counts;
	}, [articles]);

	const filteredArticles = useMemo(
		() =>
			selectedCategory === null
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
				<button
					type="button"
					aria-pressed={selectedCategory === null}
					className={`category-button ${
						selectedCategory === null ? "selected" : ""
					}`}
					onClick={() => setSelectedCategory(null)}
				>
					<span>All</span>
					<span className="category-count">{articles.length}</span>
				</button>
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
								{categoryCounts.get(category) ?? 0}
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
									lang={article.lang}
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
								onClick={() => setSelectedCategory(null)}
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
