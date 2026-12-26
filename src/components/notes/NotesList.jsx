"use client";

import React, { useEffect, useMemo, useState } from "react";

import INFO from "../../data/user";
import { loadNote, noteHref, peekNote } from "../../content/notes";
import NoteLink from "./NoteLink";
import { loadReader } from "./prefetch";

const NO_NOTES = [];

/* `notes` is missing until the nav arrives; the heading and search do not wait. */
const NotesList = ({ notes = NO_NOTES }) => {
	const [topic, setTopic] = useState(null);
	const [query, setQuery] = useState("");
	const [details, setDetails] = useState({});

	// The list shows at once from the nav; summaries and full-text search
	// fill in as each note arrives.
	useEffect(() => {
		let cancelled = false;
		for (const { slug } of notes) {
			loadNote(slug)
				.then((note) => {
					if (!cancelled) {
						setDetails((prev) => ({ ...prev, [slug]: note }));
					}
				})
				.catch(() => {
					// The title still links to the note, which reports the error
				});
		}
		// A visitor who sees the list is likely to open a note next
		if (notes.length) loadReader().catch(() => {});
		return () => {
			cancelled = true;
		};
	}, [notes]);

	const topics = useMemo(() => {
		const counts = new Map();
		for (const { sections } of notes) {
			const name = sections[0] ?? "Others";
			counts.set(name, (counts.get(name) ?? 0) + 1);
		}
		return [...counts];
	}, [notes]);

	const detailsOf = (slug) => details[slug] ?? peekNote(slug);
	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	// Topic (C/C++, Network) > group (Build, Linux) > notes, in nav order
	const shown = new Map();
	for (const note of notes) {
		if (topic !== null && (note.sections[0] ?? "Others") !== topic) continue;
		const text = [
			note.title,
			...note.sections,
			detailsOf(note.slug)?.source ?? "",
		]
			.join(" ")
			.toLowerCase();
		if (!words.every((word) => text.includes(word))) continue;
		const [topicName = "Others", ...rest] = note.sections;
		const groupName = rest.join(" / ");
		if (!shown.has(topicName)) shown.set(topicName, new Map());
		const groups = shown.get(topicName);
		groups.set(groupName, [...(groups.get(groupName) ?? []), note]);
	}

	return (
		<>
			<div className="notes-header">
				<h1 className="title notes-title">{INFO.notes.title}</h1>
				<input
					type="search"
					className="notes-search"
					placeholder="Search notes"
					aria-label="Search notes"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
				/>
			</div>
			<p className="subtitle articles-subtitle" lang="zh-Hant">
				{INFO.notes.description}
			</p>

			{notes.length > 0 && (
				<>
					<div
						className="category-row"
						role="group"
						aria-label="Filter notes by topic"
					>
						{[[null, notes.length], ...topics].map(([name, count]) => (
							<button
								key={name ?? "all"}
								type="button"
								aria-pressed={topic === name}
								className={`category-button ${topic === name ? "selected" : ""}`}
								onClick={() => setTopic(name)}
							>
								<span>{name ?? "All"}</span>
								<span className="category-count">{count}</span>
							</button>
						))}
					</div>

					<div className="notes-topics">
						{[...shown].map(([topicName, groups]) => (
							<section
								key={topicName}
								className="notes-topic"
								aria-label={topicName}
							>
								<h2 className="notes-topic-title">{topicName}</h2>
								{[...groups].map(([groupName, items]) => (
									<div key={groupName} className="notes-group">
										{groupName && (
											<h3 className="notes-group-title">
												{groupName}
											</h3>
										)}
										<div className="notes-grid">
											{items.map((note) => (
												<NoteLink
													key={note.slug}
													href={noteHref(note.slug)}
													className="note-card"
												>
													<h4>{note.title}</h4>
													<p lang="zh-Hant">
														{detailsOf(note.slug)?.summary}
													</p>
												</NoteLink>
											))}
										</div>
									</div>
								))}
							</section>
						))}
						{shown.size === 0 && (
							<p className="notes-message">No notes match your search.</p>
						)}
					</div>
				</>
			)}
		</>
	);
};

export default NotesList;
