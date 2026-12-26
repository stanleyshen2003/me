"use client";

import React, { useCallback, useEffect, useMemo } from "react";
import Link from "next/link";

import ReadArticleClient from "../articles/ReadArticleClient";
import { noteHref, resolveNoteUrl } from "../../content/notes";
import NoteDiv from "./NoteDiv";
import NotePre from "./NotePre";

const NOTE_COMPONENTS = { div: NoteDiv, pre: NotePre };

const NOTE_LINKS = {
	backHref: "/notes/",
	backLabel: "All notes",
	newerLabel: "← Previous",
	olderLabel: "Next →",
	hrefFor: noteHref,
};

const NoteReader = ({ slug, note, notes }) => {
	const index = notes.findIndex((item) => item.slug === slug);
	const entry = notes[index];
	const topic = entry?.sections[0];

	const article = useMemo(
		() => ({
			slug,
			title: note.title || entry?.title || slug,
			category: entry?.sections.join(" / ") || "Notes",
			readingTime: note.readingTime,
			lang: "zh-Hant",
			body: note.body,
		}),
		[slug, note, entry]
	);

	const resolveUrl = useCallback((url) => resolveNoteUrl(slug, url), [slug]);

	// The text arrives after the page, so the browser has missed the #hash.
	useEffect(() => {
		const id = decodeURIComponent(window.location.hash.slice(1));
		if (id) document.getElementById(id)?.scrollIntoView();
	}, [slug]);

	const siblings = notes.filter((item) => item.sections[0] === topic);
	const groups = Map.groupBy
		? Map.groupBy(siblings, (item) => item.sections.slice(1).join(" / "))
		: new Map([["", siblings]]);

	const sidebar = entry ? (
		<nav className="note-sidebar" aria-label={`${topic} notes`}>
			<div className="note-sidebar-sticky">
				{[...groups].map(([group, items]) => (
					<React.Fragment key={group}>
						<div className="read-article-toc-heading">
							{group || topic}
						</div>
						<ul className="read-article-toc-list">
							{items.map((item) => (
								<li key={item.slug}>
									<Link
										href={noteHref(item.slug)}
										prefetch={false}
										className={
											item.slug === slug
												? "is-active"
												: undefined
										}
										aria-current={
											item.slug === slug
												? "page"
												: undefined
										}
									>
										{item.title}
									</Link>
								</li>
							))}
						</ul>
					</React.Fragment>
				))}
			</div>
		</nav>
	) : null;

	return (
		<ReadArticleClient
			article={article}
			adjacentArticles={{
				newer: notes[index - 1] ?? null,
				older: index === -1 ? null : (notes[index + 1] ?? null),
			}}
			links={NOTE_LINKS}
			sidebar={sidebar}
			resolveUrl={resolveUrl}
			markdownComponents={NOTE_COMPONENTS}
		/>
	);
};

export default NoteReader;
