"use client";

import React, { useEffect, useRef } from "react";
import Lightbox from "yet-another-react-lightbox";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";

const AlbumLightbox = ({ open, index, close, slides, compactViewport }) => {
	const thumbnailsRef = useRef(null);

	useEffect(() => {
		if (!open) {
			return undefined;
		}

		const html = document.documentElement;
		const previousOverflow = html.style.overflow;
		html.style.overflow = "hidden";

		return () => {
			html.style.overflow = previousOverflow;
		};
	}, [open]);

	useEffect(() => {
		if (!open) {
			return;
		}

		if (compactViewport) {
			thumbnailsRef.current?.hide();
		} else {
			thumbnailsRef.current?.show();
		}
	}, [open, compactViewport]);

	return (
		<Lightbox
			open={open}
			index={index}
			close={close}
			slides={slides}
			plugins={[Counter, Zoom, Thumbnails]}
			counter={{ container: { style: { top: 0, bottom: "unset" } } }}
			zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
			thumbnails={{
				ref: thumbnailsRef,
				showToggle: true,
				hidden: compactViewport,
				imageFit: "cover",
				borderRadius: 6,
				gap: 10,
			}}
			carousel={{ finite: false, preload: 2, padding: 16 }}
			styles={{
				container: {
					paddingTop: 40,
					paddingBottom: 24,
				},
			}}
			animation={{ fade: 220, swipe: 300 }}
		/>
	);
};

export default AlbumLightbox;
