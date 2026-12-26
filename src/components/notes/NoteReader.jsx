"use client";

import React, { useCallback, useEffect, useMemo } from "react";

import ReadArticleClient from "../articles/ReadArticleClient";
import { loadNote, noteHref, resolveNoteUrl } from "../../content/notes";
import NoteDiv from "./NoteDiv";
import NoteLink from "./NoteLink";
import NotePre from "./NotePre";

const NOTE_COMPONENTS = { div: NoteDiv, pre: NotePre };

const NOTE_LINKS = {
	Link: NoteLink,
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

	const newer = notes[index - 1] ?? null;
	const older = index === -1 ? null : (notes[index + 1] ?? null);
	useEffect(() => {
		for (const item of [newer, older]) {
			// A failed one is asked for again when it is opened
			if (item) loadNote(item.slug).catch(() => {});
		}
	}, [newer, older]);

	const siblings = notes.filter((item) => item.sections[0] === topic);
	const groups = Map.groupBy
		? Map.groupBy(siblings, (item) => item.sections.slice(1).join(" / "))
		: new Map([["", siblings]]);

	const sidebar = entry ? (
		<nav className="note-sidebar" aria-label={`${topic} notes`}>
			<div className="note-sidebar-sticky">
				<div className="note-sidebar-topic">{topic}</div>
				{[...groups].map(([group, items]) => (
					<React.Fragment key={group}>
						{group && (
							<div className="read-article-toc-heading">{group}</div>
						)}
						<ul className="read-article-toc-list">
							{items.map((item) => (
								<li key={item.slug}>
									<NoteLink
										href={noteHref(item.slug)}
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
									</NoteLink>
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
			adjacentArticles={{ newer, older }}
			links={NOTE_LINKS}
			sidebar={sidebar}
			resolveUrl={resolveUrl}
			markdownComponents={NOTE_COMPONENTS}
		/>
	);
};

export default NoteReader;
