import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";

import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Article from "../components/articles/article";

import INFO from "../data/user";
import myArticles, { getArticleCategories } from "../content/articles";
import { getSeoForPage } from "../config/seo";

import "./styles/articles.css";

const Articles = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = getSeoForPage("articles");
	const [selectedCategory, setSelectedCategory] = useState("All");

	const categories = useMemo(() => getArticleCategories(), []);

	const categoryCounts = useMemo(() => {
		const counts = { All: myArticles.length };
		for (const article of myArticles) {
			counts[article.category] = (counts[article.category] || 0) + 1;
		}
		return counts;
	}, []);

	const filteredArticles = useMemo(
		() =>
			selectedCategory === "All"
				? myArticles
				: myArticles.filter(
						(article) => article.category === selectedCategory
					),
		[selectedCategory]
	);

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Articles | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<div className="content-wrapper">
					<div className="articles-logo-container">
						<div className="articles-logo">
							<Logo width={40} />
						</div>
					</div>

					<main id="main-content" className="articles-main-container">
						<h1 className="title articles-title">
							{INFO.articles.title}
						</h1>

						<p className="subtitle articles-subtitle">
							{INFO.articles.description}
						</p>

						<div
							className="category-row"
							role="group"
							aria-label="Filter articles by category"
						>
							{categories.map((category) => {
								const isSelected =
									selectedCategory === category;
								return (
									<button
										key={category}
										type="button"
										aria-pressed={isSelected}
										className={`category-button ${
											isSelected ? "selected" : ""
										}`}
										onClick={() =>
											setSelectedCategory(category)
										}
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
												readingTime={
													article.readingTime
												}
												title={article.title}
												description={
													article.description
												}
												link={`/article/${article.slug}`}
											/>
										</div>
									))
								) : (
									<div className="articles-empty">
										<p>
											No articles in{" "}
											<strong>{selectedCategory}</strong>{" "}
											yet.
										</p>
										<button
											type="button"
											className="articles-empty-reset"
											onClick={() =>
												setSelectedCategory("All")
											}
										>
											Show all articles
										</button>
									</div>
								)}
							</div>
						</div>
					</main>
					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default Articles;

