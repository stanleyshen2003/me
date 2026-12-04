import React from "react";
import Link from "next/link";

import "./styles/footer.css";

const Footer = () => {
	return (
		<footer className="footer">
			<nav className="footer-links" aria-label="Footer navigation">
				<ul className="footer-nav-link-list">
					<li className="footer-nav-link-item">
						<Link href="/">Home</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/career/">Career</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/projects/">Projects</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/articles/">Articles</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/albums/">Albums</Link>
					</li>
				</ul>
			</nav>
		</footer>
	);
};

export default Footer;

