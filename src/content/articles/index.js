import fs from "fs";
import path from "path";
import {
	estimateReadingTime,
	formatDisplayDate,
	parseFrontmatter,
} from "./frontmatter";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

const normalizeIsoDate = (dateValue) => {
	if (!dateValue) return "";
	const raw = String(dateValue).trim();
	const ymdMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	if (ymdMatch) {
		const year = Number(ymdMatch[1]);
		const month = Number(ymdMatch[2]);
		const day = Number(ymdMatch[3]);
		const date = new Date(Date.UTC(year, month - 1, day));
		if (
			date.getUTCFullYear() === year &&
			date.getUTCMonth() + 1 === month &&
			date.getUTCDate() === day
		) {
			return raw;
		}
		return "";
	}
	const ts = Date.parse(raw);
	return Number.isNaN(ts) ? "" : raw;
};

const parseLegacyId = (value) => {
	if (
		value === undefined ||
		value === null ||
		value === "" ||
		typeof value === "boolean"
	) {
		return null;
	}
	const parsed = Number(value);
	return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
};

const parseTimestamp = (dateValue) => {
	if (!dateValue) return 0;
	const ts = Date.parse(String(dateValue));
	return Number.isNaN(ts) ? 0 : ts;
};

const assertUniqueRoutes = (articles) => {
	const seenRoutes = new Map();
	for (const article of articles) {
		if (seenRoutes.has(article.slug)) {
			throw new Error(
				`Duplicate article route slug "${article.slug}" (collides with ${seenRoutes.get(article.slug)}).`
			);
		}
		seenRoutes.set(article.slug, `slug:${article.slug}`);

		if (article.legacyId !== null) {
			const legacySlug = String(article.legacyId);
			if (seenRoutes.has(legacySlug)) {
				throw new Error(
					`Duplicate article legacyId route "${legacySlug}" for "${article.slug}" (collides with ${seenRoutes.get(legacySlug)}).`
				);
			}
			seenRoutes.set(legacySlug, `legacyId:${article.slug}`);
		}
	}
};

let cachedArticles = null;

export const getAllArticles = () => {
	if (cachedArticles && process.env.NODE_ENV === "production") {
		return cachedArticles;
	}

	if (!fs.existsSync(POSTS_DIR)) {
		return [];
	}

	const files = fs
		.readdirSync(POSTS_DIR)
		.filter((file) => file.toLowerCase().endsWith(".md"));

	const articles = files
		.map((file) => {
			const filenameSlug = file.replace(/\.md$/i, "");
			const rawContent = fs.readFileSync(
				path.join(POSTS_DIR, file),
				"utf8"
			);
			const { data, content } = parseFrontmatter(rawContent);

			if (data.draft === true) {
				return null;
			}

			const isoDate = normalizeIsoDate(data.date);
			const category = data.category || data.type || "Others";
			const keywords = Array.isArray(data.keywords)
				? data.keywords.map((kw) => String(kw).trim()).filter(Boolean)
				: ["Stanley", "Stanley Shen"];

			return {
				slug: data.slug ? String(data.slug).trim() : filenameSlug,
				legacyId: parseLegacyId(data.legacyId),
				title: data.title || filenameSlug,
				description: data.description || "",
				isoDate,
				date: formatDisplayDate(isoDate),
				category,
				type: category,
				keywords,
				lang: data.lang || "zh-Hant",
				readingTime: estimateReadingTime(content),
				body: content,
				_timestamp: parseTimestamp(isoDate),
			};
		})
		.filter(Boolean)
		.sort((a, b) => b._timestamp - a._timestamp);

	assertUniqueRoutes(articles);

	cachedArticles = articles;
	return articles;
};

export const getArticleMetadataList = () =>
	getAllArticles().map(({ body: _body, _timestamp, ...meta }) => meta);

export const getArticleBySlug = (slug) => {
	if (!slug) return null;
	const articles = getAllArticles();
	const bySlug = articles.find((article) => article.slug === slug);
	if (bySlug) return bySlug;

	const rawSlug = String(slug);
	const numericId = Number(rawSlug);
	if (
		/^\d+$/.test(rawSlug) &&
		Number.isSafeInteger(numericId) &&
		numericId > 0
	) {
		return (
			articles.find((article) => article.legacyId === numericId) ?? null
		);
	}

	return null;
};

export const getArticleStaticSlugs = () => {
	const articles = getAllArticles();
	assertUniqueRoutes(articles);
	const slugs = [];
	for (const article of articles) {
		slugs.push(article.slug);
		if (article.legacyId !== null) {
			slugs.push(String(article.legacyId));
		}
	}
	return slugs;
};

export const getArticleCategories = () => {
	const seen = new Set();
	for (const article of getAllArticles()) {
		seen.add(article.category);
	}
	return Array.from(seen);
};

