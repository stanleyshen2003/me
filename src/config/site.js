export const SITE_NAME = "Stanley's Page";
export const SITE_ORIGIN = "https://stanleyshen2003.github.io";
export const SITE_BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "/me";
export const SITE_URL = `${SITE_ORIGIN}${SITE_BASE}`;
export const DEFAULT_OG_IMAGE = `${SITE_URL}/homepage.webp`;

export const absoluteUrl = (path = "/") => {
	const clean = path.startsWith("/") ? path : `/${path}`;
	const suffixIndex = clean.search(/[?#]/);
	const pathname =
		suffixIndex === -1 ? clean : clean.slice(0, suffixIndex);
	const suffix = suffixIndex === -1 ? "" : clean.slice(suffixIndex);

	if (pathname === "/") {
		return `${SITE_URL}/${suffix}`;
	}
	const withTrailing =
		pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname)
			? pathname
			: `${pathname}/`;
	return `${SITE_URL}${withTrailing}${suffix}`;
};

