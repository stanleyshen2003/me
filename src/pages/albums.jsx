import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";

import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Album from "../components/albums/album";

import INFO from "../data/user";
import myAlbums from "../content/albums";
import { getSeoForPage } from "../config/seo";

import "./styles/albums.css";

const Albums = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = getSeoForPage("albums");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`Albums | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<div className="content-wrapper">
					<div className="albums-logo-container">
						<div className="albums-logo">
							<Logo width={40} />
						</div>
					</div>

					<main id="main-content" className="albums-main-container">
						<h1 className="title albums-title">
							{INFO.albums.title}
						</h1>

						<p className="subtitle albums-subtitle">
							{INFO.albums.description}
						</p>

						<div className="albums-container">
							<div className="albums-wrapper">
								{myAlbums.map((album) => (
									<div
										className="albums-album"
										key={album.slug}
									>
										<Album
											title={album.title}
											description={album.description}
											date={album.date}
											photoCount={album.photos.length}
											link={`/album/${album.slug}`}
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
		</React.Fragment>
	);
};

export default Albums;
