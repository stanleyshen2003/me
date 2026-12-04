import React from "react";

import Footer from "../../components/common/Footer";
import Logo from "../../components/common/Logo";
import JsonLd from "../../components/common/JsonLd";
import Album from "../../components/albums/Album";

import INFO from "../../data/user";
import myAlbums from "../../content/albums";
import { buildPageMetadata, getSeoForPage } from "../../config/seo";
import { absoluteUrl } from "../../config/site";

import "./albums.css";

const albumsSeo = getSeoForPage("albums");

export const metadata = buildPageMetadata({
	title: albumsSeo.title,
	description: albumsSeo.description,
	path: "/albums",
	keywords: albumsSeo.keywords,
});

export default function AlbumsPage() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "CollectionPage",
		name: INFO.albums.title,
		description: albumsSeo.description,
		url: absoluteUrl("/albums"),
	};

	return (
		<div className="page-content">
			<JsonLd data={jsonLd} />
			<div className="content-wrapper">
				<div className="albums-logo-container">
					<div className="albums-logo">
						<Logo width={40} />
					</div>
				</div>

				<main id="main-content" className="albums-main-container">
					<h1 className="title albums-title">{INFO.albums.title}</h1>

					<p className="subtitle albums-subtitle">
						{INFO.albums.description}
					</p>

					<div className="albums-container">
						<div className="albums-wrapper">
							{myAlbums.map((album) => (
								<div className="albums-album" key={album.slug}>
									<Album
										title={album.title}
										description={album.description}
										lang={album.lang}
										date={album.date}
										photoCount={album.photos.length}
										link={`/album/${album.slug}/`}
										representativeImage={
											album.representative
										}
										representativeThumb={
											album.representativeThumb
										}
										previewPhotos={album.photos
											.slice(0, 6)
											.map((p) => p.src)}
									/>
								</div>
							))}
						</div>
					</div>
				</main>
				<div className="page-footer">
					<Footer />
				</div>
			</div>
		</div>
	);
}
