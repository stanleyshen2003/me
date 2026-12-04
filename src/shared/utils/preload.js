const preloadedImages = new Set();

export const preloadImageUrls = (urls) => {
	if (typeof window === "undefined" || !Array.isArray(urls)) return;
	for (const url of urls) {
		if (!url || preloadedImages.has(url)) continue;
		preloadedImages.add(url);
		const img = new window.Image();
		img.decoding = "async";
		img.src = url;
	}
};
