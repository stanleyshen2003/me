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
	retryCount,
	onStatusChange,
	style,
	className,
	onLoad,
	onError,
	...imgProps
}) => {
	const imageKey = `${imgProps.src || ""}:${retryCount}`;
	const [loadState, setLoadState] = useState({
		key: imageKey,
		status: "loading",
	});
	const imgRef = useRef(null);

	const status = loadState.key === imageKey ? loadState.status : "loading";

	useEffect(() => {
		if (
			status === "loading" &&
			imgRef.current &&
			imgRef.current.complete
		) {
			const nextStatus =
				imgRef.current.naturalWidth > 0 ? "loaded" : "error";
			setLoadState({ key: imageKey, status: nextStatus });
			if (onStatusChange) {
				onStatusChange(photoIndex, nextStatus === "error");
			}
		}
	}, [imageKey, status, onStatusChange, photoIndex]);

	const handleLoad = (event) => {
		setLoadState({ key: imageKey, status: "loaded" });
		if (onStatusChange) {
			onStatusChange(photoIndex, false);
		}
		if (onLoad) {
			onLoad(event);
		}
	};

	const handleError = (event) => {
		setLoadState({ key: imageKey, status: "error" });
		if (onStatusChange) {
			onStatusChange(photoIndex, true);
		}
		if (onError) {
			onError(event);
		}
	};

	if (status === "error") {
		return (
			<span className="read-album-photo-error" style={style}>
				<span>Unable to load — Click to retry</span>
			</span>
		);
	}

	const isEager = photoIndex < EAGER_COUNT;
	const fetchPriority =
		photoIndex < HIGH_PRIORITY_COUNT ? "high" : undefined;

	return (
		<React.Fragment>
			{status === "loading" && (
				<span
					className="read-album-photo-shimmer"
					aria-hidden="true"
				/>
			)}
			<img
				key={retryCount}
				{...imgProps}
				ref={imgRef}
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
		</React.Fragment>
	);
};

const ReadAlbumClient = ({ album }) => {
	const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
	const [lightboxIndex, setLightboxIndex] = useState(-1);
	const [lightboxMounted, setLightboxMounted] = useState(false);
	const [compactViewport, setCompactViewport] = useState(false);
	const [failedPhotos, setFailedPhotos] = useState(() => new Set());
	const [retryCounts, setRetryCounts] = useState(() => ({}));
	const loadMoreRef = useRef(null);
	const galleryRef = useRef(null);
	const pendingFocusIndexRef = useRef(null);
	const lightboxPreloadedRef = useRef(false);
	const lastTriggerIndexRef = useRef(null);
	const wasLightboxOpenRef = useRef(false);

	useEffect(() => {
		const handleResize = () => {
			setCompactViewport(window.innerHeight < 640);
		};
		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	useEffect(() => {
		const isOpen = lightboxIndex >= 0;
		let frameId;
		if (wasLightboxOpenRef.current && !isOpen) {
			const triggerIndex = lastTriggerIndexRef.current;
			lastTriggerIndexRef.current = null;
			if (triggerIndex !== null) {
				frameId = window.requestAnimationFrame(() => {
					const triggerEl = galleryRef.current?.querySelector(
						`[data-photo-index="${triggerIndex}"]`
					);
					if (
						triggerEl &&
						triggerEl.isConnected &&
						typeof triggerEl.focus === "function"
					) {
						triggerEl.focus();
					}
				});
			}
		}
		wasLightboxOpenRef.current = isOpen;
		return () => {
			if (frameId !== undefined) {
				window.cancelAnimationFrame(frameId);
			}
		};
	}, [lightboxIndex]);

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
			{ rootMargin: "120px 0px" }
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

	const handlePhotoStatusChange = useCallback((photoIndex, isError) => {
		setFailedPhotos((prev) => {
			const has = prev.has(photoIndex);
			if (has === isError) {
				return prev;
			}
			const next = new Set(prev);
			if (isError) {
				next.add(photoIndex);
			} else {
				next.delete(photoIndex);
			}
			return next;
		});
	}, []);

	const renderImage = useCallback(
		(props, { index }) => (
			<AlbumPhotoImage
				{...props}
				photoIndex={index}
				retryCount={retryCounts[index] || 0}
				onStatusChange={handlePhotoStatusChange}
			/>
		),
		[retryCounts, handlePhotoStatusChange]
	);

	const componentsProps = useMemo(
		() => ({
			button: ({ photo, index }) => {
				const isError = failedPhotos.has(index);
				return {
					className: isError
						? "read-album-photo-button is-error"
						: "read-album-photo-button",
					"data-photo-index": index,
					"aria-label": isError
						? `Unable to load ${photo.alt || "photo"}. Click to retry`
						: undefined,
				};
			},
		}),
		[failedPhotos]
	);

	const preloadLightboxChunk = useCallback(() => {
		if (!lightboxPreloadedRef.current) {
			lightboxPreloadedRef.current = true;
			loadLightbox().catch(() => {
				lightboxPreloadedRef.current = false;
			});
		}
	}, []);

	const handlePhotoClick = useCallback(
		({ index }) => {
			if (failedPhotos.has(index)) {
				setFailedPhotos((prev) => {
					if (!prev.has(index)) {
						return prev;
					}
					const next = new Set(prev);
					next.delete(index);
					return next;
				});
				setRetryCounts((prev) => ({
					...prev,
					[index]: (prev[index] || 0) + 1,
				}));
				return;
			}

			lastTriggerIndexRef.current = index;
			setLightboxMounted(true);
			setLightboxIndex(index);
		},
		[failedPhotos]
	);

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

					<h1
						className="title read-album-title"
						lang={album.lang || undefined}
					>
						{album.title}
					</h1>

					<p
						className="subtitle read-album-subtitle"
						lang={album.lang || undefined}
					>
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
							componentsProps={componentsProps}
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
