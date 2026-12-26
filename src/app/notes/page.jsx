import React, { Suspense } from "react";

import Footer from "../../components/common/Footer";
import Logo from "../../components/common/Logo";
import NotesClient from "../../components/notes/NotesClient";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";

import "../articles/articles.css";
import "../article/[slug]/readArticle.css";
import "./notes.css";

const notesSeo = getSeoForPage("notes");

export const metadata = buildPageMetadata({
	title: notesSeo.title,
	description: notesSeo.description,
	path: "/notes",
	keywords: notesSeo.keywords,
});

export default function NotesPage() {
	return (
		<div className="page-content">
			<div className="content-wrapper notes-wrapper">
				<div className="articles-logo-container">
					<div className="articles-logo">
						<Logo width={40} />
					</div>
				</div>

				<Suspense fallback={null}>
					<NotesClient />
				</Suspense>

				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
