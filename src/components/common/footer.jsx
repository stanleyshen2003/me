import React from "react";
import { Link } from "react-router-dom";

import "./styles/footer.css";

const Footer = () => {
	return (
		<footer className="footer">
			<nav className="footer-links" aria-label="Footer navigation">
				<ul className="footer-nav-link-list">
					<li className="footer-nav-link-item">
						<Link to="/">Home</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link to="/about">About</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link to="/projects">Projects</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link to="/articles">Articles</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link to="/albums">Albums</Link>
					</li>
				</ul>
			</nav>
		</footer>
	);
};

export default Footer;
