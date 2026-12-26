"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import INFO from "../../data/user";
import { NOTES_REPO_URL } from "../../config/notes";
import { SITE_NAME } from "../../config/site";
import {
	isNoteSlug,
	loadNote,
	loadNotesNav,
	peekNote,
	peekNotesNav,
} from "../../content/notes";
import NotesList from "./NotesList";
import { loadReader, peekReader } from "./prefetch";

/* The view for `slug` when all of it is here already, else null. */
const peekView = (slug) => {
	const notes = peekNotesNav();
	if (!notes) return null;
	if (!slug) return { status: "ready", notes };
	const note = peekNote(slug);
	const Reader = peekReader();
	return note && Reader ? { status: "ready", notes, note, Reader } : null;
};

const NotesClient = () => {
	const slug = useSearchParams().get("n");
	const [attempt, setAttempt] = useState(0);
	const [loaded, setLoaded] = useState({ status: "loading" });

	useEffect(() => {
		let cancelled = false;
		const show = (next) => {
			if (!cancelled) setLoaded({ slug, ...next });
		};

		const load = async () => {
			if (slug && !isNoteSlug(slug)) {
				show({ status: "missing" });
				return;
			}
			try {
				const [notes, note, Reader] = await Promise.all([
					// A note can still be read when only the nav fails
					slug ? loadNotesNav().catch(() => []) : loadNotesNav(),
					slug ? loadNote(slug) : null,
					slug ? loadReader() : null,
				]);
				show({ status: "ready", notes, note, Reader });
			} catch (error) {
				show({ status: error.status === 404 ? "missing" : "failed" });
			}
		};

		load();
		return () => {
			cancelled = true;
		};
	}, [slug, attempt]);

	const view =
		loaded.slug === slug
			? loaded
			: (peekView(slug) ?? { status: "loading" });
	const noteTitle = view.note?.title ?? "";
	useEffect(() => {
		document.title = `${noteTitle || INFO.notes.title} | ${SITE_NAME}`;
	}, [noteTitle]);

	if (view.status === "ready" && slug) {
		return (
			<view.Reader
				key={slug}
				slug={slug}
				note={view.note}
				notes={view.notes}
			/>
		);
	}

	return (
		<main id="main-content" className="articles-main-container">
			{!slug && <NotesList notes={view.notes} />}

			{view.status === "loading" && (
				<p className="notes-message" role="status">
					Loading…
				</p>
			)}
			{view.status === "missing" && (
				<p className="notes-message">
					This note does not exist.{" "}
					<Link href="/notes/">See all notes</Link>
				</p>
			)}
			{view.status === "failed" && (
				<p className="notes-message" role="alert">
					The notes could not be loaded from GitHub.{" "}
					<button
						type="button"
						onClick={() => {
							setLoaded({ slug, status: "loading" });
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
