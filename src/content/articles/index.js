import {
	estimateReadingTime,
	formatDisplayDate,
	parseFrontmatter,
} from "./frontmatter";

const markdownModules = import.meta.glob("../posts/*.md", {
	query: "?raw",
	import: "default",
	eager: true,
});

const parseTimestamp = (dateValue) => {
	if (!dateValue) return 0;
	const ts = Date.parse(String(dateValue));
	return Number.isNaN(ts) ? 0 : ts;
};

const myArticles = Object.entries(markdownModules)
	.map(([filePath, rawContent]) => {
		const filenameSlug = filePath
			.split("/")
			.pop()
			.replace(/\.md$/i, "");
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

export const getArticleBySlug = (slug) => {
	if (!slug) return null;
	const bySlug = myArticles.find((article) => article.slug === slug);
	if (bySlug) return bySlug;

	const numericId = Number(slug);
	if (Number.isInteger(numericId)) {
		return (
			myArticles.find((article) => article.legacyId === numericId) ?? null
		);
	}

	return null;
};

export const getArticleCategories = () => {
	const seen = new Set();
	for (const article of myArticles) {
		seen.add(article.category);
	}
	return ["All", ...Array.from(seen)];
};

export default myArticles;
