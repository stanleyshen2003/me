import { lazy } from "react";

const loaders = {
	"/": () => import("../../pages/homepage"),
	"/about": () => import("../../pages/about"),
	"/projects": () => import("../../pages/projects"),
	"/articles": () => import("../../pages/articles"),
	"/article": () => import("../../pages/readArticle"),
	"/albums": () => import("../../pages/albums"),
	"/album": () => import("../../pages/readAlbum"),
	"/404": () => import("../../pages/404"),
};

const preloaded = new Set();

export const preloadRoute = (path) => {
	if (!path) return;
	const key = path.startsWith("/article/")
		? "/article"
		: path.startsWith("/album/")
			? "/album"
			: path;

	const loader = loaders[key];
	if (loader && !preloaded.has(key)) {
		preloaded.add(key);
		loader().catch(() => {
			preloaded.delete(key);
		});
	}
};

export const preloadedImages = new Set();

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

export const Homepage = lazy(loaders["/"]);
export const About = lazy(loaders["/about"]);
export const Projects = lazy(loaders["/projects"]);
export const Articles = lazy(loaders["/articles"]);
export const ReadArticle = lazy(loaders["/article"]);
export const Albums = lazy(loaders["/albums"]);
export const ReadAlbum = lazy(loaders["/album"]);
export const NotFound = lazy(loaders["/404"]);
