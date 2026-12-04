import fs from "fs";
import path from "path";
import {
	estimateReadingTime,
	formatDisplayDate,
	parseFrontmatter,
} from "./frontmatter";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

const parseTimestamp = (dateValue) => {
	if (!dateValue) return 0;
	const ts = Date.parse(String(dateValue));
	return Number.isNaN(ts) ? 0 : ts;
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

			const isoDate = data.date ? String(data.date) : "";
			const category = data.category || data.type || "Others";
			const keywords = Array.isArray(data.keywords)
				? data.keywords
				: ["Stanley", "Stanley Shen"];

			return {
				slug: data.slug ? String(data.slug) : filenameSlug,
				legacyId:
					data.legacyId !== undefined ? Number(data.legacyId) : null,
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

	const numericId = Number(slug);
	if (Number.isInteger(numericId)) {
		return (
			articles.find((article) => article.legacyId === numericId) ?? null
		);
	}

	return null;
};

export const getArticleStaticSlugs = () => {
	const slugs = [];
	for (const article of getAllArticles()) {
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
	return ["All", ...Array.from(seen)];
};

