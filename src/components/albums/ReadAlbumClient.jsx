"use client";

import React, {
	Suspense,
	lazy,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { RowsPhotoAlbum } from "react-photo-album";
import "react-photo-album/rows.css";

const loadLightbox = () => import("./AlbumLightbox");
const AlbumLightbox = lazy(loadLightbox);

const BATCH_SIZE = 20;
const EAGER_COUNT = 6;
const HIGH_PRIORITY_COUNT = 4;

const AlbumPhotoImage = ({
	photoIndex,
	style,
	className,
	onLoad,
	onError,
	...imgProps
}) => {
	const [status, setStatus] = useState("loading");
	const [retryKey, setRetryKey] = useState(0);
	const imgRef = useRef(null);

	useEffect(() => {
		if (imgRef.current && imgRef.current.complete) {
			setStatus(imgRef.current.naturalWidth > 0 ? "loaded" : "error");
		}
	}, [imgProps.src, retryKey]);

	const handleLoad = (event) => {
		setStatus("loaded");
		if (onLoad) {
			onLoad(event);
		}
	};

	const handleError = (event) => {
		setStatus("error");
		if (onError) {
			onError(event);
		}
	};

	const handleRetry = (event) => {
		event.stopPropagation();
		setStatus("loading");
		setRetryKey((k) => k + 1);
	};

	if (status === "error") {
		return (
			<div
				className="read-album-photo-error"
				style={style}
				role="img"
				aria-label={imgProps.alt || "Photo failed to load"}
			>
				<span>Unable to load</span>
				<span
					role="button"
					tabIndex={0}
					className="read-album-photo-retry"
					onClick={handleRetry}
					onKeyDown={(e) => {
						if (e.key === "Enter" || e.key === " ") {
							e.preventDefault();
							handleRetry(e);
						}
					}}
				>
					Retry
				</span>
			</div>
		);
	}

	const isEager = photoIndex < EAGER_COUNT;
	const fetchPriority =
		photoIndex < HIGH_PRIORITY_COUNT ? "high" : undefined;

	return (
		<img
			key={retryKey}
			ref={imgRef}
			{...imgProps}
			loading={isEager ? "eager" : "lazy"}
			fetchPriority={fetchPriority}
			decoding="async"
			onLoad={handleLoad}
			onError={handleError}
			style={style}
			className={[
				className,
				"read-album-photo-img",
				status === "loaded" ? "is-loaded" : "is-loading",
			]
				.filter(Boolean)
				.join(" ")}
		/>
	);
};

const ReadAlbumClient = ({ album }) => {
	const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
	const [lightboxIndex, setLightboxIndex] = useState(-1);
	const [lightboxMounted, setLightboxMounted] = useState(false);
	const [compactViewport, setCompactViewport] = useState(false);
	const loadMoreRef = useRef(null);
	const galleryRef = useRef(null);
	const pendingFocusIndexRef = useRef(null);
	const lightboxPreloadedRef = useRef(false);

	useEffect(() => {
		const handleResize = () => {
			setCompactViewport(window.innerHeight < 640);
		};
		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const totalPhotos = album.photos.length;
	const hasMore = visibleCount < totalPhotos;

	const loadMore = useCallback(() => {
		setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, totalPhotos));
	}, [totalPhotos]);

	const handleManualLoadMore = useCallback(() => {
		pendingFocusIndexRef.current = visibleCount;
		loadMore();
	}, [visibleCount, loadMore]);

	useEffect(() => {
		if (pendingFocusIndexRef.current === null) {
			return;
		}
		const targetIndex = pendingFocusIndexRef.current;
		pendingFocusIndexRef.current = null;
		const nextBtn = galleryRef.current?.querySelector(
			`[data-photo-index="${targetIndex}"]`
		);
		if (nextBtn) {
			nextBtn.focus();
		}
	}, [visibleCount]);

	useEffect(() => {
		if (!hasMore || typeof IntersectionObserver === "undefined") {
			return undefined;
		}

		const sentinel = loadMoreRef.current;
		if (!sentinel) {
			return undefined;
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					loadMore();
				}
			},
			{ rootMargin: "450px 0px" }
		);

		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [hasMore, loadMore]);

	const visiblePhotos = useMemo(
		() => album.photos.slice(0, visibleCount),
		[album.photos, visibleCount]
	);

	const lightboxSlides = useMemo(
		() =>
			album.photos.map((photo) => ({
				src: photo.fullSrc || photo.src,
				width: photo.fullWidth || photo.width,
				height: photo.fullHeight || photo.height,
				alt: photo.alt,
				thumbnail: photo.thumbSrc || photo.src,
			})),
		[album.photos]
	);

	const renderImage = useCallback(
		(props, { index }) => (
			<AlbumPhotoImage {...props} photoIndex={index} />
		),
		[]
	);

	const preloadLightboxChunk = useCallback(() => {
		if (!lightboxPreloadedRef.current) {
			lightboxPreloadedRef.current = true;
			loadLightbox();
		}
	}, []);

	const handlePhotoClick = useCallback(({ index }) => {
		setLightboxMounted(true);
		setLightboxIndex(index);
	}, []);

	return (
		<React.Fragment>
			<main id="main-content" className="read-album-container">
				<div className="read-album-top-bar">
					<Link href="/albums/" className="read-album-back-link">
						<FontAwesomeIcon
							icon={faArrowLeft}
							className="read-album-back-icon"
						/>
						<span>All albums</span>
					</Link>
				</div>

				<div className="read-album-wrapper">
					<div className="read-album-meta-row">
						<div className="read-album-date-container">
							<div className="read-album-date">{album.date}</div>
						</div>
						<span className="read-album-count">
							{totalPhotos} photos
						</span>
					</div>

					<h1 className="title read-album-title">{album.title}</h1>

					<p className="subtitle read-album-subtitle">
						{album.description}
					</p>

					<div
						className="read-album-body"
						ref={galleryRef}
						onMouseEnter={preloadLightboxChunk}
						onFocus={preloadLightboxChunk}
					>
						<div className="sr-only" aria-live="polite">
							Showing {visiblePhotos.length} of {totalPhotos}{" "}
							photos
						</div>
						<RowsPhotoAlbum
							photos={visiblePhotos}
							defaultContainerWidth={960}
							targetRowHeight={(containerWidth) =>
								containerWidth < 500 ? 170 : 240
							}
							spacing={(containerWidth) =>
								containerWidth < 500 ? 8 : 12
							}
							onClick={handlePhotoClick}
							render={{ image: renderImage }}
							componentsProps={{
								button: ({ index }) => ({
									className: "read-album-photo-button",
									"data-photo-index": index,
								}),
							}}
						/>

						{hasMore && (
							<div className="read-album-load-more">
								<div
									ref={loadMoreRef}
									className="read-album-sentinel"
									aria-hidden="true"
								/>
								<button
									type="button"
									className="read-album-load-more-button"
									onClick={handleManualLoadMore}
								>
									Show more photos ({visiblePhotos.length} /{" "}
									{totalPhotos})
								</button>
							</div>
						)}
					</div>
				</div>
			</main>

			{lightboxMounted && (
				<Suspense fallback={null}>
					<AlbumLightbox
						open={lightboxIndex >= 0}
						index={lightboxIndex}
						close={() => setLightboxIndex(-1)}
						slides={lightboxSlides}
						compactViewport={compactViewport}
					/>
				</Suspense>
			)}
		</React.Fragment>
	);
};

export default ReadAlbumClient;
