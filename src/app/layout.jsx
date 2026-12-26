import React from "react";
import { Heebo, Roboto } from "next/font/google";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

import NavBar from "../components/common/NavBar";
import {
	DEFAULT_OG_IMAGE,
	SITE_NAME,
	SITE_ORIGIN,
	SITE_URL,
} from "../config/site";
import { getSeoForPage } from "../config/seo";
import withBase from "../shared/utils/asset";
import { THEME_COLORS, THEME_INIT_SCRIPT } from "../shared/utils/theme";

import "../index.css";
import "../app.css";

config.autoAddCss = false;

const heebo = Heebo({
	subsets: ["latin"],
	weight: ["300", "400", "600", "700"],
	variable: "--font-heebo",
	display: "swap",
});

const roboto = Roboto({
	subsets: ["latin"],
	weight: ["400", "500", "700"],
	variable: "--font-roboto",
	display: "swap",
});

const homeSeo = getSeoForPage("home");

export const metadata = {
	metadataBase: new URL(SITE_ORIGIN),
	title: {
		default: homeSeo.title,
		template: `%s | ${SITE_NAME}`,
	},
	description: homeSeo.description,
	keywords: homeSeo.keywords,
	authors: [{ name: "Yu-Hong (Stanley) Shen", url: `${SITE_URL}/` }],
	creator: "Stanley Shen",
	icons: {
		icon: withBase("favicon.ico"),
	},
	openGraph: {
		type: "website",
		siteName: SITE_NAME,
		title: homeSeo.title,
		description: homeSeo.description,
		url: `${SITE_URL}/`,
		images: [{ url: DEFAULT_OG_IMAGE, alt: SITE_NAME }],
	},
	twitter: {
		card: "summary_large_image",
		title: homeSeo.title,
		description: homeSeo.description,
		images: [DEFAULT_OG_IMAGE],
	},
	robots: {
		index: true,
		follow: true,
	},
};

export const viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
		{ media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
	],
};

export default function RootLayout({ children }) {
	return (
		<html
			lang="en"
			className={`${heebo.variable} ${roboto.variable}`}
			suppressHydrationWarning
		>
			<head>
				<script
					dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
				/>
			</head>
			<body>
				<NavBar />
				{children}
			</body>
		</html>
	);
}
