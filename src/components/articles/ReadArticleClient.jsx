"use client";

import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import "highlight.js/styles/github-dark.css";

import MarkdownRenderer from "./MarkdownRenderer";

const ImageZoomLightbox = lazy(() => import("./ArticleImageLightbox"));
const HIDDEN_ARTICLE_TAGS = new Set(["stanley", "stanley shen", "stanleyshen"]);

const ARTICLE_LINKS = {
	Link,
	backHref: "/articles/",
	backLabel: "All articles",
	newerLabel: "← Newer",
	olderLabel: "Older →",
	hrefFor: (slug) => `/article/${slug}/`,
};

/* Also shows a note: see NoteReader for the props that articles leave out. */
const ReadArticleClient = ({
	article,
	adjacentArticles,
	links = ARTICLE_LINKS,
	sidebar = null,
	resolveUrl,
	markdownComponents,
}) => {
	const articleBodyRef = useRef(null);
	const desktopTocRef = useRef(null);
	const mobileTocRef = useRef(null);
	const mobileTocSummaryRef = useRef(null);
	const [headings, setHeadings] = useState([]);
	const [activeHeadingId, setActiveHeadingId] = useState("");
	const [lightboxImage, setLightboxImage] = useState(null);

	useEffect(() => {
		const container = articleBodyRef.current;
		if (!container) {
			return undefined;
		}

		const nodes = Array.from(container.querySelectorAll("h2, h3"));
		const usedIds = new Set(
			nodes.map((el) => el.id?.trim()).filter(Boolean)
		);
		const assignedIds = new Set();
		const extracted = nodes.map((el, index) => {
			let id = el.id?.trim() || "";
			if (!id || assignedIds.has(id)) {
				let candidate = `section-${index}`;
				let suffix = 1;
				while (usedIds.has(candidate) || assignedIds.has(candidate)) {
					candidate = `section-${index}-${suffix}`;
					suffix += 1;
				}
				id = candidate;
				el.id = id;
			}
			usedIds.add(id);
			assignedIds.add(id);
			return {
				id,
				text: el.textContent?.trim() || "",
				level: el.tagName === "H3" ? 3 : 2,
			};
		});
		setHeadings(extracted);
		setActiveHeadingId(extracted[0]?.id || "");

		if (extracted.length === 0) {
			return undefined;
		}

		let rafId = 0;
		const computeActiveHeading = () => {
			rafId = 0;
			const offset = window.innerWidth <= 1024 ? 148 : 128;
			const atBottom =
				window.innerHeight + window.scrollY >=
				document.documentElement.scrollHeight - 4;

			if (atBottom) {
				setActiveHeadingId(nodes[nodes.length - 1].id);
				return;
			}

			let currentId = nodes[0].id;
			for (const node of nodes) {
				if (node.getBoundingClientRect().top <= offset) {
					currentId = node.id;
				} else {
					break;
				}
			}

			setActiveHeadingId((prev) => (prev === currentId ? prev : currentId));
		};

		const scheduleUpdate = () => {
			if (!rafId) {
				rafId = window.requestAnimationFrame(computeActiveHeading);
			}
		};

		computeActiveHeading();
		window.addEventListener("scroll", scheduleUpdate, { passive: true });
		window.addEventListener("resize", scheduleUpdate, { passive: true });
		window.addEventListener("hashchange", scheduleUpdate);

		return () => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
			}
			window.removeEventListener("scroll", scheduleUpdate);
			window.removeEventListener("resize", scheduleUpdate);
			window.removeEventListener("hashchange", scheduleUpdate);
		};
	}, [article.slug]);

	useEffect(() => {
		const tocContainer = desktopTocRef.current;
		if (!tocContainer || !activeHeadingId) {
			return;
		}

		const escapedId =
			typeof CSS !== "undefined" && typeof CSS.escape === "function"
				? CSS.escape(activeHeadingId)
				: activeHeadingId.replace(/["\\]/g, "\\$&");
		const activeLink = tocContainer.querySelector(`a[href="#${escapedId}"]`);
		if (!activeLink) {
			return;
		}

		const containerRect = tocContainer.getBoundingClientRect();
		const linkRect = activeLink.getBoundingClientRect();
		const padding = 24;

		if (linkRect.top < containerRect.top + padding) {
			tocContainer.scrollTop -= containerRect.top + padding - linkRect.top;
		} else if (linkRect.bottom > containerRect.bottom - padding) {
			tocContainer.scrollTop +=
				linkRect.bottom - (containerRect.bottom - padding);
		}
	}, [activeHeadingId]);

	const handleImageClick = useCallback((src, alt) => {
		setLightboxImage({ src, alt });
	}, []);

	const handleMobileTocLinkClick = useCallback((id) => {
		setActiveHeadingId(id);
		if (mobileTocRef.current) {
			mobileTocRef.current.open = false;
		}
	}, []);

	const handleMobileTocKeyDown = useCallback((event) => {
		const details = mobileTocRef.current;
		if (event.key === "Escape" && details?.open) {
			const hadFocusInside = details.contains(document.activeElement);
			details.open = false;
			if (hadFocusInside) {
				mobileTocSummaryRef.current?.focus();
			}
		}
	}, []);

	const activeHeading =
		headings.find((item) => item.id === activeHeadingId) || headings[0];
	const visibleTags = (article.keywords || []).filter(
		(tag) =>
			!HIDDEN_ARTICLE_TAGS.has(
				String(tag).trim().replace(/\s+/g, " ").toLowerCase()
			)
	);

	return (
		<main id="main-content" className="read-article-shell">
			<div className="read-article-top-bar">
				<links.Link
					href={links.backHref}
					className="read-article-back-link"
				>
					<FontAwesomeIcon
						icon={faArrowLeft}
						className="read-article-back-icon"
					/>
					<span>{links.backLabel}</span>
				</links.Link>
			</div>

			<div
				className={[
					"read-article-layout",
					sidebar && "has-sidebar",
					headings.length > 0 && "has-toc",
				]
					.filter(Boolean)
					.join(" ")}
			>
				{sidebar}
				<article className="read-article-main" lang={article.lang}>
					<header className="read-article-header">
						<div className="read-article-meta">
							<span className="read-article-category">
								{article.category}
							</span>
							{article.date && (
								<>
									<time
										className="read-article-date"
										dateTime={article.isoDate}
									>
										{article.date}
									</time>
									<span
										className="read-article-dot"
										aria-hidden="true"
									>
										·
									</span>
								</>
							)}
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

						{visibleTags.length > 0 && (
							<div
								className="read-article-tags"
								aria-label="Article tags"
							>
								{visibleTags.map((tag) => (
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
						<details
							ref={mobileTocRef}
							className="read-article-toc-mobile"
							onKeyDown={handleMobileTocKeyDown}
						>
							<summary
								ref={mobileTocSummaryRef}
								className="read-article-toc-mobile-summary"
							>
								<span className="read-article-toc-mobile-label">
									On this page
								</span>
								{activeHeading && (
									<>
										<span
											className="read-article-toc-mobile-sep"
											aria-hidden="true"
										>
											·
										</span>
										<span className="read-article-toc-mobile-current">
											{activeHeading.text}
										</span>
									</>
								)}
								<span
									className="read-article-toc-mobile-chevron"
									aria-hidden="true"
								/>
							</summary>
							<nav aria-label="Table of contents">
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
												aria-current={
													activeHeadingId === item.id
														? "location"
														: undefined
												}
												onClick={() =>
													handleMobileTocLinkClick(
														item.id
													)
												}
											>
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
							resolveUrl={resolveUrl}
							linkComponent={links.Link}
							components={markdownComponents}
						/>
					</div>

					{(adjacentArticles.newer || adjacentArticles.older) && (
						<nav
							className="read-article-pager"
							aria-label="Adjacent articles"
						>
							{adjacentArticles.newer ? (
								<links.Link
									href={links.hrefFor(adjacentArticles.newer.slug)}
									className="read-article-pager-card"
								>
									<span className="read-article-pager-label">
										{links.newerLabel}
									</span>
									<span className="read-article-pager-title">
										{adjacentArticles.newer.title}
									</span>
								</links.Link>
							) : (
								<div
									className="read-article-pager-spacer"
									aria-hidden="true"
								/>
							)}

							{adjacentArticles.older && (
								<links.Link
									href={links.hrefFor(adjacentArticles.older.slug)}
									className="read-article-pager-card is-next"
								>
									<span className="read-article-pager-label">
										{links.olderLabel}
									</span>
									<span className="read-article-pager-title">
										{adjacentArticles.older.title}
									</span>
								</links.Link>
							)}
						</nav>
					)}
				</article>

				{headings.length > 0 && (
					<aside
						className="read-article-toc-desktop"
						aria-label="Table of contents"
					>
						<div
							ref={desktopTocRef}
							className="read-article-toc-sticky"
						>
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
											aria-current={
												activeHeadingId === item.id
													? "location"
													: undefined
											}
											onClick={() =>
												setActiveHeadingId(item.id)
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
