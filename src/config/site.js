import withBase from "../shared/utils/asset";

export const SITE_NAME = "Stanley Shen";
export const SITE_ORIGIN = "https://stanleyshen2003.github.io";
export const SITE_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "/me";
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE}`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/homepage.webp`;

export const absoluteUrl = (path = "/") => {
	const clean = path.startsWith("/") ? path : `/${path}`;
	if (clean === "/") {
		return `${SITE_URL}/`;
	}
	const withTrailing = clean.endsWith("/") || /\.[a-z0-9]+$/i.test(clean)
		? clean
		: `${clean}/`;
	return `${SITE_URL}${withTrailing}`;
};

export const buildAsset = withBase;

