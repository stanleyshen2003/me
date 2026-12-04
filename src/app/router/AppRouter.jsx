import React, { Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import ReactGA from "react-ga4";

import NavBar from "../../components/common/navBar";
import { TRACKING_ID } from "../../data/tracking";
import {
	About,
	Albums,
	Articles,
	Homepage,
	NotFound,
	Projects,
	ReadAlbum,
	ReadArticle,
} from "./routes";

const getActiveNav = (pathname) => {
	if (pathname === "/" || pathname === "") return "home";
	if (pathname.startsWith("/about")) return "about";
	if (pathname.startsWith("/projects")) return "projects";
	if (pathname.startsWith("/articles") || pathname.startsWith("/article/")) {
		return "articles";
	}
	if (pathname.startsWith("/albums") || pathname.startsWith("/album/")) {
		return "albums";
	}
	return "";
};

const RouteFallback = () => (
	<div className="page-content">
		<div className="route-progress-bar" role="progressbar" aria-label="Loading page" />
		<div className="content-wrapper route-loading-shell" />
	</div>
);

const AppRouter = () => {
	const location = useLocation();
	const activeNav = getActiveNav(location.pathname);

	useEffect(() => {
		if (TRACKING_ID) {
			ReactGA.initialize(TRACKING_ID);
		}
	}, []);

	return (
		<React.Fragment>
			<NavBar active={activeNav} />
			<Suspense fallback={<RouteFallback />}>
				<Routes>
					<Route path="/" element={<Homepage />} />
					<Route path="/about" element={<About />} />
					<Route path="/projects" element={<Projects />} />
					<Route path="/articles" element={<Articles />} />
					<Route path="/article/:slug" element={<ReadArticle />} />
					<Route path="/albums" element={<Albums />} />
					<Route path="/album/:slug" element={<ReadAlbum />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</Suspense>
		</React.Fragment>
	);
};

export default AppRouter;

