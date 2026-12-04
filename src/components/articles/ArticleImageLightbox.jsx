"use client";

import React, { useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

const ArticleImageLightbox = ({ image, onClose }) => {
	const open = Boolean(image);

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

	return (
		<Lightbox
			open={open}
			close={onClose}
			slides={image ? [image] : []}
			plugins={[Zoom]}
			carousel={{ finite: true }}
			zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
			render={{
				buttonPrev: () => null,
				buttonNext: () => null,
			}}
		/>
	);
};

export default ArticleImageLightbox;
