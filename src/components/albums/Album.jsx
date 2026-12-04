"use client";

import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

import { preloadImageUrls } from "../../shared/utils/preload";

import "./styles/album.css";

const Album = (props) => {
	const {
		title,
		description,
		lang,
		date,
		photoCount,
		link,
		representativeImage,
		representativeThumb,
		previewPhotos = [],
	} = props;

	const coverSrcSet = representativeThumb
		? `${representativeThumb} 480w, ${representativeImage} 1024w`
		: undefined;

	const handlePreload = () => {
		preloadImageUrls(previewPhotos);
	};

	return (
		<Link
			href={link}
			prefetch={false}
			className="album-card-link"
			onMouseEnter={handlePreload}
			onFocus={handlePreload}
		>
			<article className="album">
				<div className="album-left-side">
					<img
						src={representativeThumb || representativeImage}
						srcSet={coverSrcSet}
						sizes="(max-width: 640px) calc(100vw - 60px), 132px"
						alt=""
						aria-hidden="true"
						loading="lazy"
						decoding="async"
						className="album-image"
					/>
				</div>

				<div className="album-right-side">
					<div className="album-meta">
						{date && <span className="album-date">{date}</span>}
						{typeof photoCount === "number" && (
							<span className="album-count">
								{photoCount} photos
							</span>
						)}
					</div>
					<h2 className="album-title" lang={lang || undefined}>
						{title}
					</h2>
					<p className="album-description" lang={lang || undefined}>
						{description}
					</p>
					<div className="album-link">
						<span>View Album</span>
						<FontAwesomeIcon
							className="album-link-chevron"
							style={{ fontSize: "10px" }}
							icon={faChevronRight}
						/>
					</div>
				</div>
			</article>
		</Link>
	);
};

export default Album;


