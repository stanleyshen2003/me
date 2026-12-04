import dragonAlbum from "./myAlbums/dragon";

const myAlbums = [dragonAlbum];

export const getAlbumBySlug = (slug) => {
	if (!slug) return null;
	const matched = myAlbums.find((album) => album.slug === slug);
	if (matched) return matched;

	if (/^\d+$/.test(slug)) {
		const numericId = Number(slug);
		return (
			myAlbums.find((album) => album.legacyId === numericId) ?? null
		);
	}
	return null;
};

export const getAlbumStaticSlugs = () => {
	const slugs = [];
	myAlbums.forEach((album) => {
		slugs.push(album.slug);
		if (album.legacyId !== undefined && album.legacyId !== null) {
			slugs.push(String(album.legacyId));
		}
	});
	return slugs;
};

export default myAlbums;


