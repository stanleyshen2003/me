import React from "react";

import AboutRedirectClient from "./AboutRedirectClient";
import { SITE_BASE, absoluteUrl } from "../../config/site";

const TARGET_HREF = `${SITE_BASE}/career/`;

export const metadata = {
	title: "Career",
	description: "Redirecting to Career timeline.",
	robots: { index: false, follow: true },
	alternates: {
		canonical: absoluteUrl("/career"),
	},
	openGraph: null,
	twitter: null,
};

export default function AboutRedirectPage() {
	return (
		<div className="page-content">
			<meta httpEquiv="refresh" content={`0;url=${TARGET_HREF}`} />
			<div className="content-wrapper">
				<AboutRedirectClient />
			</div>
		</div>
	);
}

