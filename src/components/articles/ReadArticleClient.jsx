"use client";

import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "highlight.js/styles/github-dark.css";

import MarkdownRenderer from "./MarkdownRenderer";

const ImageZoomLightbox = lazy(() => import("./ArticleImageLightbox"));

const ReadArticleClient = ({ article, adjacentArticles }) => {
	const articleBodyRef = useRef(null);
	const [headings, setHeadings] = useState([]);
	const [activeHeadingId, setActiveHeadingId] = useState("");
	const [lightboxImage, setLightboxImage] = useState(null);

	useEffect(() => {
		const container = articleBodyRef.current;
		if (!container) {
			return undefined;
		}

		const nodes = Array.from(container.querySelectorAll("h2[id], h3[id]"));
		const extracted = nodes.map((el) => ({
			id: el.id,
			text: el.textContent?.trim() || "",
			level: el.tagName === "H3" ? 3 : 2,
		}));
		setHeadings(extracted);
		setActiveHeadingId(extracted[0]?.id || "");

		if (
			extracted.length === 0 ||
			typeof IntersectionObserver === "undefined"
		) {
			return undefined;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.find((entry) => entry.isIntersecting);
				if (visible?.target?.id) {
					setActiveHeadingId(visible.target.id);
				}
			},
			{ rootMargin: "-96px 0px -70% 0px", threshold: 0 }
		);

		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, [article.slug]);

	const handleImageClick = useCallback((src, alt) => {
		setLightboxImage({ src, alt });
	}, []);

	return (
		<main id="main-content" className="read-article-shell">
			<div className="read-article-top-bar">
				<Link href="/articles/" className="read-article-back-link">
					<FontAwesomeIcon
						icon={faArrowLeft}
						className="read-article-back-icon"
					/>
					<span>All articles</span>
				</Link>
			</div>

			<div
				className={
					headings.length > 0
						? "read-article-layout has-toc"
						: "read-article-layout"
				}
			>
				<article className="read-article-main" lang={article.lang}>
					<header className="read-article-header">
						<div className="read-article-meta">
							<span className="read-article-category">
								{article.category}
							</span>
							<time
								className="read-article-date"
								dateTime={article.isoDate}
							>
								{article.date}
							</time>
							<span className="read-article-dot" aria-hidden="true">
								·
							</span>
							<span className="read-article-reading-time">
								{article.readingTime} min read
							</span>
						</div>

						<h1 className="title read-article-title">
							{article.title}
						</h1>

						{article.description && (
							<p className="read-article-lead">
								{article.description}
							</p>
						)}

						{article.keywords.length > 0 && (
							<div
								className="read-article-tags"
								aria-label="Article tags"
							>
								{article.keywords.map((tag) => (
									<span
										key={tag}
										className="read-article-tag"
									>
										#{tag}
									</span>
								))}
							</div>
						)}
					</header>

					{headings.length > 0 && (
						<details className="read-article-toc-mobile">
							<summary>On this page</summary>
							<nav aria-label="Table of contents">
								<ul className="read-article-toc-list">
									{headings.map((item) => (
										<li
											key={item.id}
											className={`toc-level-${item.level}`}
										>
											<a href={`#${item.id}`}>
												{item.text}
											</a>
										</li>
									))}
								</ul>
							</nav>
						</details>
					)}

					<div
						ref={articleBodyRef}
						className="dev-prose read-article-body"
					>
						<MarkdownRenderer
							content={article.body}
							onImageClick={handleImageClick}
						/>
					</div>

					{(adjacentArticles.newer || adjacentArticles.older) && (
						<nav
							className="read-article-pager"
							aria-label="Adjacent articles"
						>
							{adjacentArticles.newer ? (
								<Link
									href={`/article/${adjacentArticles.newer.slug}/`}
									className="read-article-pager-card"
								>
									<span className="read-article-pager-label">
										← Newer
									</span>
									<span className="read-article-pager-title">
										{adjacentArticles.newer.title}
									</span>
								</Link>
							) : (
								<div />
							)}

							{adjacentArticles.older && (
								<Link
									href={`/article/${adjacentArticles.older.slug}/`}
									className="read-article-pager-card is-next"
								>
									<span className="read-article-pager-label">
										Older →
									</span>
									<span className="read-article-pager-title">
										{adjacentArticles.older.title}
									</span>
								</Link>
							)}
						</nav>
					)}
				</article>

				{headings.length > 0 && (
					<aside
						className="read-article-toc-desktop"
						aria-label="Table of contents"
					>
						<div className="read-article-toc-sticky">
							<div className="read-article-toc-heading">
								On this page
							</div>
							<ul className="read-article-toc-list">
								{headings.map((item) => (
									<li
										key={item.id}
										className={`toc-level-${item.level}`}
									>
										<a
											href={`#${item.id}`}
											className={
												activeHeadingId === item.id
													? "is-active"
													: undefined
											}
										>
											{item.text}
										</a>
									</li>
								))}
							</ul>
						</div>
					</aside>
				)}
			</div>

			{lightboxImage && (
				<Suspense fallback={null}>
					<ImageZoomLightbox
						image={lightboxImage}
						onClose={() => setLightboxImage(null)}
					/>
				</Suspense>
			)}
		</main>
	);
};

export default ReadArticleClient;
