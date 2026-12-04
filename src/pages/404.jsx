import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFaceSadTear } from "@fortawesome/free-regular-svg-icons";

import Logo from "../components/common/logo";
import INFO from "../data/user";

import "./styles/404.css";

const Notfound = () => {
	useEffect(() => {
		document.title = `404 | ${INFO.main.title}`;
	}, []);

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
							<br />
							The requested path &ldquo;{window.location.pathname}
							&rdquo; was not found.
						</p>
						<Link to="/" className="not-found-link">
							Go back to the home page
						</Link>
					</div>
				</main>
			</div>
		</div>
	);
};

export default Notfound;

