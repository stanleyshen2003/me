import React from "react";
import Link from "next/link";

import "./styles/footer.css";

const Footer = () => {
	return (
		<footer className="footer">
			<nav className="footer-links" aria-label="Footer navigation">
				<ul className="footer-nav-link-list">
					<li className="footer-nav-link-item">
						<Link href="/" prefetch={false}>
							Home
						</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/career/" prefetch={false}>
							Career
						</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/projects/" prefetch={false}>
							Projects
						</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/articles/" prefetch={false}>
							Articles
						</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/notes/" prefetch={false}>
							Notes
						</Link>
					</li>
					<li className="footer-nav-link-item">
						<Link href="/albums/" prefetch={false}>
							Albums
						</Link>
					</li>
				</ul>
			</nav>
		</footer>
	);
};

export default Footer;

