const rawBase = process.env.NEXT_PUBLIC_BASE_PATH ?? "/me";
const normalizedBase = rawBase.endsWith("/") ? rawBase.slice(0, -1) : rawBase;

export const withBase = (path = "") => {
	if (!path) {
		return `${normalizedBase}/`;
	}
	if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
		return path;
	}
	const cleanPath = path.startsWith("/") ? path : `/${path}`;
	if (
		normalizedBase &&
		(cleanPath === normalizedBase ||
			cleanPath.startsWith(`${normalizedBase}/`))
	) {
		return cleanPath;
	}
	return `${normalizedBase}${cleanPath}`;
};

export default withBase;

