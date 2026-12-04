import React from "react";
import { notFound } from "next/navigation";

import Footer from "../../../components/common/footer";
import Logo from "../../../components/common/logo";
import JsonLd from "../../../components/common/JsonLd";
import ReadArticleClient from "../../../components/articles/ReadArticleClient";

import INFO from "../../../data/user";
import {
	getAllArticles,
	getArticleBySlug,
	getArticleStaticSlugs,
} from "../../../content/articles";
import { buildPageMetadata } from "../../../config/seo";
import { DEFAULT_OG_IMAGE, absoluteUrl } from "../../../config/site";

import "./readArticle.css";

export function generateStaticParams() {
	return getArticleStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const article = getArticleBySlug(slug);
	if (!article) {
		return { title: "Article Not Found" };
	}

	const seoKeywords = article.keywords.some(
		(kw) => kw.toLowerCase() === "stanley shen"
	)
		? article.keywords
		: [...article.keywords, "Stanley Shen"];

	return buildPageMetadata({
		title: article.title,
		description: article.description,
		path: `/article/${article.slug}`,
		keywords: seoKeywords,
		type: "article",
		publishedTime: article.isoDate || undefined,
	});
}

export default async function ReadArticlePage({ params }) {
	const { slug } = await params;
	const article = getArticleBySlug(slug);

	if (!article) {
		notFound();
	}

	const allArticles = getAllArticles();
	const idx = allArticles.findIndex((item) => item.slug === article.slug);
	const adjacentArticles = {
		newer:
			idx > 0
				? {
						slug: allArticles[idx - 1].slug,
						title: allArticles[idx - 1].title,
					}
				: null,
		older:
			idx >= 0 && idx < allArticles.length - 1
				? {
						slug: allArticles[idx + 1].slug,
						title: allArticles[idx + 1].title,
					}
				: null,
	};

	const canonicalUrl = absoluteUrl(`/article/${article.slug}`);
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: article.title,
		description: article.description,
		datePublished: article.isoDate,
		inLanguage: article.lang,
		keywords: article.keywords.join(", "),
		url: canonicalUrl,
		image: DEFAULT_OG_IMAGE,
		author: {
			"@type": "Person",
			name: "Yu-Hong (Stanley) Shen",
			url: absoluteUrl("/"),
		},
		publisher: {
			"@type": "Person",
			name: INFO.main.name,
		},
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<div className="read-article-logo-container">
					<div className="read-article-logo">
						<Logo width={40} />
					</div>
				</div>

				<ReadArticleClient
					article={article}
					adjacentArticles={adjacentArticles}
				/>

				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
