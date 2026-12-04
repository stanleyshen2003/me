import dragonAlbum from "./myAlbums/dragon";

const myAlbums = [dragonAlbum];

export const getAlbumBySlug = (slug) => {
	if (!slug) return null;
	const matched = myAlbums.find((album) => album.slug === slug);
	if (matched) return matched;

	const numericIndex = Number(slug);
	if (Number.isInteger(numericIndex) && numericIndex >= 1) {
		return myAlbums[numericIndex - 1] ?? null;
	}
	return null;
};

export const getAlbumStaticSlugs = () => {
	const slugs = [];
	myAlbums.forEach((album, index) => {
		slugs.push(album.slug);
		slugs.push(String(index + 1));
	});
	return slugs;
};

export default myAlbums;


