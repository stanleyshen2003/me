import { NOTES_RAW_BASE } from "../../config/notes";
import { estimateReadingTime } from "../articles/frontmatter";
import { parseNav, parseNote, resolveNotePath } from "./mkdocs";

// GitHub caches raw files for 5 minutes, so asking more often gains nothing.
const CACHE_MS = 5 * 60 * 1000;
const cache = new Map();

const fetchText = (path) => {
	const hit = cache.get(path);
	if (hit && Date.now() - hit.at < CACHE_MS) {
		return hit.promise;
	}

	const promise = fetch(`${NOTES_RAW_BASE}/${path}`).then((response) => {
		if (!response.ok) {
			const error = new Error(`${path}: HTTP ${response.status}`);
			error.status = response.status;
			throw error;
		}
		return response.text();
	});
	cache.set(path, { at: Date.now(), promise });
	promise.catch(() => cache.delete(path));
	return promise;
};

export const isNoteSlug = (slug) =>
	/^[\w-]+(?:\/[\w.-]+)*$/.test(slug) && !slug.includes("..");

export const noteHref = (slug, hash = "") =>
	`/notes/?n=${encodeURIComponent(slug).replace(/%2F/g, "/")}${hash}`;

export const loadNotesNav = () => fetchText("mkdocs.yml").then(parseNav);

export const loadNote = async (slug) => {
	const source = await fetchText(`docs/${slug}.md`);
	return { ...parseNote(source), readingTime: estimateReadingTime(source), source };
};

/* Links between notes stay on this site; pictures come from the notes repo. */
export const resolveNoteUrl = (slug, url) => {
	if (!url || url.startsWith("#") || /^[a-z][a-z\d+.-]*:|^\/\//i.test(url)) {
		return url;
	}
	const [, path, hash] = url.match(/^([^#]*)(#.*)?$/);
	const resolved = resolveNotePath(slug, path);
	return resolved.endsWith(".md")
		? noteHref(resolved.replace(/\.md$/, ""), hash)
		: `${NOTES_RAW_BASE}/docs/${resolved}${hash ?? ""}`;
};
