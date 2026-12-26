import { SITE_URL, absoluteUrl } from "../config/site";
import { getAllArticles } from "../content/articles";
import myAlbums from "../content/albums";

export const dynamic = "force-static";

const parseValidDate = (value) => {
	if (!value) return undefined;
	const parsed = new Date(value);
	return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

export default function sitemap() {
	const staticPages = [
		{ url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1.0 },
		{
			url: absoluteUrl("/career"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: absoluteUrl("/projects"),
			changeFrequency: "monthly",
			priority: 0.8,
		},
		{
			url: absoluteUrl("/articles"),
			changeFrequency: "weekly",
			priority: 0.9,
		},
		{
			url: absoluteUrl("/notes"),
			changeFrequency: "weekly",
			priority: 0.8,
		},
		{
			url: absoluteUrl("/albums"),
			changeFrequency: "monthly",
			priority: 0.7,
		},
	];

	const articlePages = getAllArticles().map((article) => {
		const lastModified = parseValidDate(
			article.updatedAt || article.isoDate
		);
		return {
			url: absoluteUrl(`/article/${article.slug}`),
			...(lastModified ? { lastModified } : {}),
			changeFrequency: "monthly",
			priority: 0.85,
		};
	});

	const albumPages = myAlbums.map((album) => ({
		url: absoluteUrl(`/album/${album.slug}`),
		changeFrequency: "monthly",
		priority: 0.7,
	}));

	return [...staticPages, ...articlePages, ...albumPages];
}
