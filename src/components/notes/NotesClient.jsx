"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import INFO from "../../data/user";
import { NOTES_REPO_URL } from "../../config/notes";
import { SITE_NAME } from "../../config/site";
import { isNoteSlug, loadNote, loadNotesNav } from "../../content/notes";
import NoteReader from "./NoteReader";
import NotesList from "./NotesList";

const NotesClient = () => {
	const slug = useSearchParams().get("n");
	const [attempt, setAttempt] = useState(0);
	const [view, setView] = useState({ status: "loading" });

	useEffect(() => {
		let cancelled = false;
		const show = (next) => {
			if (!cancelled) setView({ slug, ...next });
		};

		const load = async () => {
			if (slug && !isNoteSlug(slug)) {
				show({ status: "missing" });
				return;
			}
			try {
				const [notes, note] = await Promise.all([
					// A note can still be read when only the nav fails
					slug ? loadNotesNav().catch(() => []) : loadNotesNav(),
					slug ? loadNote(slug) : null,
				]);
				show({ status: "ready", notes, note });
			} catch (error) {
				show({ status: error.status === 404 ? "missing" : "failed" });
			}
		};

		load();
		return () => {
			cancelled = true;
		};
	}, [slug, attempt]);

	const isCurrent = view.slug === slug;
	const noteTitle = isCurrent && view.note ? view.note.title : "";
	useEffect(() => {
		document.title = `${noteTitle || INFO.notes.title} | ${SITE_NAME}`;
	}, [noteTitle]);

	if (isCurrent && view.status === "ready" && slug) {
		return (
			<NoteReader
				key={slug}
				slug={slug}
				note={view.note}
				notes={view.notes}
			/>
		);
	}

	return (
		<main id="main-content" className="articles-main-container">
			{!slug && (
				<>
					<h1 className="title articles-title">{INFO.notes.title}</h1>
					<p className="subtitle articles-subtitle" lang="zh-Hant">
						{INFO.notes.description}
					</p>
				</>
			)}

			{(!isCurrent || view.status === "loading") && (
				<p className="notes-message" role="status">
					Loading…
				</p>
			)}
			{isCurrent && view.status === "ready" && (
				<NotesList notes={view.notes} />
			)}
			{isCurrent && view.status === "missing" && (
				<p className="notes-message">
					This note does not exist.{" "}
					<Link href="/notes/">See all notes</Link>
				</p>
			)}
			{isCurrent && view.status === "failed" && (
				<p className="notes-message" role="alert">
					The notes could not be loaded from GitHub.{" "}
					<button
						type="button"
						onClick={() => {
							setView({ status: "loading" });
							setAttempt((count) => count + 1);
						}}
					>
						Try again
					</button>{" "}
					or <a href={NOTES_REPO_URL}>read them on GitHub</a>.
				</p>
			)}
		</main>
	);
};

export default NotesClient;
