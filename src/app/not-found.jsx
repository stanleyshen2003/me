import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFaceSadTear } from "@fortawesome/free-regular-svg-icons";

import Logo from "../components/common/Logo";

import "./not-found.css";

export const metadata = {
	title: "404 — Page Not Found",
	description: "The requested page could not be found.",
	robots: { index: false, follow: false },
	openGraph: null,
	twitter: null,
};

export default function NotFound() {
	return (
		<div className="not-found page-content">
			<div className="content-wrapper">
				<div className="notfound-logo-container">
					<div className="notfound-logo">
						<Logo width={40} />
					</div>
				</div>
				<main id="main-content" className="notfound-container">
					<div className="notfound-message">
						<h1 className="notfound-title">
							Oops! <FontAwesomeIcon icon={faFaceSadTear} />
						</h1>
						<p className="not-found-message">
							We can&apos;t seem to find the page you&apos;re
							looking for.
						</p>
						<Link href="/" className="not-found-link">
							Go back to the home page
						</Link>
					</div>
				</main>
			</div>
		</div>
	);
}
