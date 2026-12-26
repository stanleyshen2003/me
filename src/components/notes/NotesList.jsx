"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { loadNote, noteHref } from "../../content/notes";

const NotesList = ({ notes }) => {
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

	const words = query.toLowerCase().split(/\s+/).filter(Boolean);
	const groups = new Map();
	for (const note of notes) {
		if (topic !== null && (note.sections[0] ?? "Others") !== topic) continue;
		const text = [
			note.title,
			...note.sections,
			details[note.slug]?.source ?? "",
		]
			.join(" ")
			.toLowerCase();
		if (!words.every((word) => text.includes(word))) continue;
		const key = note.sections.join(" / ") || "Others";
		groups.set(key, [...(groups.get(key) ?? []), note]);
	}

	return (
		<>
			<input
				type="search"
				className="notes-search"
				placeholder="Search notes"
				aria-label="Search notes"
				value={query}
				onChange={(event) => setQuery(event.target.value)}
			/>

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

			<div className="notes-groups">
				{[...groups].map(([name, items]) => (
					<section key={name} className="notes-group" aria-label={name}>
						<h2 className="notes-group-title">
							{items[0].sections.at(-1) ?? "Others"}
							{items[0].sections.length > 1 && (
								<span className="read-article-category">
									{items[0].sections[0]}
								</span>
							)}
						</h2>
						<div className="notes-grid">
							{items.map((note) => (
								<Link
									key={note.slug}
									href={noteHref(note.slug)}
									prefetch={false}
									className="note-card"
								>
									<h3>{note.title}</h3>
									<p lang="zh-Hant">
										{details[note.slug]?.summary}
									</p>
								</Link>
							))}
						</div>
					</section>
				))}
				{groups.size === 0 && (
					<p className="notes-message">No notes match your search.</p>
				)}
			</div>
		</>
	);
};

export default NotesList;
