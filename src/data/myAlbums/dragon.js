import withBase from "../../shared/utils/asset";
import dragonPhotosManifest from "./dragon.photos.json";

const ALBUM_FOLDER = "dragon";
const ALBUM_TITLE = "可愛小奶龍";

const photos = dragonPhotosManifest.map((item, index) => {
	const encodedFile = encodeURIComponent(item.file);
	const fullSrc = withBase(`albums/${ALBUM_FOLDER}/${encodedFile}`);
	const thumbSrc = withBase(`albums/${ALBUM_FOLDER}/thumbs/${encodedFile}`);

	return {
		key: `${ALBUM_FOLDER}-${item.file}`,
		src: thumbSrc,
		width: item.thumbWidth,
		height: item.thumbHeight,
		fullSrc,
		fullWidth: item.width,
		fullHeight: item.height,
		thumbSrc,
		alt: item.alt || `${ALBUM_TITLE} — photo ${index + 1}`,
	};
});

const dragonAlbum = {
	slug: "little-dragon",
	legacyId: 1,
	lang: "zh-Hant",
	date: "Last Update: 24 June 2025",
	title: ALBUM_TITLE,
	description:
		"這是我的舒壓小夥伴奶龍，他陪我過了 N 個壓力大的夜晚，這是一些他的可愛照片 (歐洲龍)。",
	type: "Others",
	keywords: ["Little Dragon", "Stanley", "Stanley Shen"],
	photos,
	representative: withBase("albums/representative/dragon.webp"),
	representativeThumb: withBase("albums/representative/thumbs/dragon.webp"),
};

export default dragonAlbum;

