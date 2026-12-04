"use client";

import React from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";

const ArticleImageLightbox = ({ image, onClose }) => (
	<Lightbox
		open={Boolean(image)}
		close={onClose}
		slides={image ? [image] : []}
		plugins={[Zoom]}
		zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
		render={{
			buttonPrev: () => null,
			buttonNext: () => null,
		}}
	/>
);

export default ArticleImageLightbox;
