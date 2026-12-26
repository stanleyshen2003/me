import { NOTES_RAW_BASE } from "../../config/notes";
import { estimateReadingTime } from "../articles/frontmatter";
import { parseNav, parseNote, resolveNotePath } from "./mkdocs";

// GitHub caches raw files for 5 minutes, so asking more often gains nothing.
const CACHE_MS = 5 * 60 * 1000;
const cache = new Map();

const load = (path, parse) => {
	const hit = cache.get(path);
	if (hit && Date.now() - hit.at < CACHE_MS) {
		return hit.promise;
	}

	const entry = { at: Date.now(), value: hit?.value };
	entry.promise = fetch(`${NOTES_RAW_BASE}/${path}`)
		.then((response) => {
			if (!response.ok) {
				const error = new Error(`${path}: HTTP ${response.status}`);
				error.status = response.status;
				throw error;
			}
			return response.text();
		})
		.then((text) => (entry.value = parse(text)));
	cache.set(path, entry);
	entry.promise.catch(() => cache.delete(path));
	return entry.promise;
};

const NAV_PATH = "mkdocs.yml";
const notePath = (slug) => `docs/${slug}.md`;

const readNote = (source) => ({
	...parseNote(source),
	readingTime: estimateReadingTime(source),
	source,
});

export const isNoteSlug = (slug) =>
	/^[\w-]+(?:\/[\w.-]+)*$/.test(slug) && !slug.includes("..");

export const noteHref = (slug, hash = "") =>
	`/notes/?n=${encodeURIComponent(slug).replace(/%2F/g, "/")}${hash}`;

export const loadNotesNav = () => load(NAV_PATH, parseNav);

export const loadNote = (slug) => load(notePath(slug), readNote);

/* What has already arrived, so that a page can show it in its first render. */
export const peekNotesNav = () => cache.get(NAV_PATH)?.value;

export const peekNote = (slug) => cache.get(notePath(slug))?.value;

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
