import React from "react";
import { notFound } from "next/navigation";

import Footer from "../../../components/common/footer";
import Logo from "../../../components/common/logo";
import JsonLd from "../../../components/common/JsonLd";
import ReadAlbumClient from "../../../components/albums/ReadAlbumClient";

import {
	getAlbumBySlug,
	getAlbumStaticSlugs,
} from "../../../content/albums";
import { buildPageMetadata } from "../../../config/seo";
import { SITE_ORIGIN, absoluteUrl } from "../../../config/site";

import "./readAlbum.css";

export function generateStaticParams() {
	return getAlbumStaticSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const album = getAlbumBySlug(slug);
	if (!album) {
		return { title: "Album Not Found" };
	}

	const coverUrl = album.representative.startsWith("http")
		? album.representative
		: `${SITE_ORIGIN}${album.representative}`;

	return buildPageMetadata({
		title: album.title,
		description: album.description,
		path: `/album/${album.slug}`,
		keywords: album.keywords,
		image: coverUrl,
	});
}

export default async function ReadAlbumPage({ params }) {
	const { slug } = await params;
	const album = getAlbumBySlug(slug);

	if (!album) {
		notFound();
	}

	const coverUrl = album.representative.startsWith("http")
		? album.representative
		: `${SITE_ORIGIN}${album.representative}`;

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "ImageGallery",
		name: album.title,
		description: album.description,
		url: absoluteUrl(`/album/${album.slug}`),
		image: coverUrl,
		numberOfItems: album.photos.length,
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<div className="read-album-logo-container">
					<div className="read-album-logo">
						<Logo width={40} />
					</div>
				</div>

				<ReadAlbumClient album={album} />

				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
