import dragonAlbum from "./myAlbums/dragon";

const myAlbums = [dragonAlbum];

export const getAlbumBySlug = (slug) =>
	myAlbums.find((album) => album.slug === slug);

export default myAlbums;

