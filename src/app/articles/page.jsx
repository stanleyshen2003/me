import React from "react";

import Footer from "../../components/common/Footer";
import Logo from "../../components/common/Logo";
import JsonLd from "../../components/common/JsonLd";
import ArticlesListClient from "../../components/articles/ArticlesListClient";

import INFO from "../../data/user";
import {
	getArticleCategories,
	getArticleMetadataList,
} from "../../content/articles";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";
import { absoluteUrl } from "../../config/site";

import "./articles.css";

const articlesSeo = getSeoForPage("articles");

export const metadata = buildPageMetadata({
	title: articlesSeo.title,
	description: articlesSeo.description,
	path: "/articles",
	keywords: articlesSeo.keywords,
});

export default function ArticlesPage() {
	const articles = getArticleMetadataList();
	const categories = getArticleCategories();

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Blog",
		name: `${INFO.articles.title} — ${INFO.main.name}`,
		description: articlesSeo.description,
		url: absoluteUrl("/articles"),
		blogPost: articles.map((article) => ({
			"@type": "BlogPosting",
			headline: article.title,
			description: article.description,
			datePublished: article.isoDate,
			url: absoluteUrl(`/article/${article.slug}`),
		})),
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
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

					<p className="subtitle articles-subtitle" lang="zh-Hant">
						{INFO.articles.description}
					</p>

					<ArticlesListClient
						articles={articles}
						categories={categories}
					/>
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
