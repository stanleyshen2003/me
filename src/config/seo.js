import SEO from "../data/seo";
import { DEFAULT_OG_IMAGE, SITE_NAME, absoluteUrl } from "./site";

export const DEFAULT_SEO = {
	title: SITE_NAME,
	description: "",
	keywords: [],
};

export const getSeoForPage = (page) =>
	SEO.find((item) => item.page === page) ?? DEFAULT_SEO;

export const buildPageMetadata = ({
	title,
	description,
	path = "/",
	keywords = [],
	type = "website",
	image = DEFAULT_OG_IMAGE,
	publishedTime,
	absoluteTitle = false,
}) => {
	const canonical = absoluteUrl(path);
	const resolvedTitle = absoluteTitle ? { absolute: title } : title;
	const ogTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;

	return {
		title: resolvedTitle,
		description,
		keywords,
		alternates: {
			canonical,
		},
		openGraph: {
			title: ogTitle,
			description,
			url: canonical,
			siteName: SITE_NAME,
			type,
			images: [{ url: image, alt: ogTitle }],
			...(publishedTime ? { publishedTime } : {}),
		},
		twitter: {
			card: "summary_large_image",
			title: ogTitle,
			description,
			images: [image],
		},
	};
};

