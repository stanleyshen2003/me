"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import "./styles/navBar.css";

const NAV_ITEMS = [
	{ id: "home", label: "Home", to: "/" },
	{ id: "about", label: "About", to: "/about/" },
	{ id: "projects", label: "Projects", to: "/projects/" },
	{ id: "articles", label: "Articles", to: "/articles/" },
	{ id: "albums", label: "Albums", to: "/albums/" },
];

const getActiveNav = (pathname) => {
	const normalized = (pathname || "/").replace(/\/+$/, "") || "/";
	if (normalized === "/") return "home";
	if (normalized.startsWith("/about")) return "about";
	if (normalized.startsWith("/projects")) return "projects";
	if (
		normalized.startsWith("/articles") ||
		normalized.startsWith("/article/")
	) {
		return "articles";
	}
	if (normalized.startsWith("/albums") || normalized.startsWith("/album/")) {
		return "albums";
	}
	return "";
};

const NavBar = ({ active }) => {
	const pathname = usePathname();
	const currentActive = active ?? getActiveNav(pathname);

	return (
		<React.Fragment>
			<a href="#main-content" className="skip-link">
				Skip to content
			</a>
			<div className="nav-container">
				<nav className="navbar" aria-label="Primary navigation">
					<div className="nav-background">
						<ul className="nav-list">
							{NAV_ITEMS.map((item) => {
								const isActive = currentActive === item.id;
								return (
									<li
										key={item.id}
										className={
											isActive
												? "nav-item active"
												: "nav-item"
										}
									>
										<Link
											href={item.to}
											aria-current={
												isActive ? "page" : undefined
											}
										>
											{item.label}
										</Link>
									</li>
								);
							})}
						</ul>
					</div>
				</nav>
			</div>
		</React.Fragment>
	);
};

export default NavBar;


