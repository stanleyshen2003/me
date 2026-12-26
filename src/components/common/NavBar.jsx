"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import ThemeToggle from "./ThemeToggle";

import "./styles/navBar.css";

const NAV_ITEMS = [
	{ id: "home", label: "Home", to: "/" },
	{ id: "career", label: "Career", to: "/career/" },
	{ id: "projects", label: "Projects", to: "/projects/" },
	{ id: "articles", label: "Articles", to: "/articles/" },
	{ id: "notes", label: "Notes", to: "/notes/" },
	{ id: "albums", label: "Albums", to: "/albums/" },
];

const normalizePath = (pathname) =>
	(pathname || "/").replace(/\/+$/, "") || "/";

const matchesSegment = (normalized, prefix) =>
	normalized === prefix || normalized.startsWith(`${prefix}/`);

const getActiveNav = (normalized) => {
	if (normalized === "/") return "home";
	if (
		matchesSegment(normalized, "/career") ||
		matchesSegment(normalized, "/about")
	) {
		return "career";
	}
	if (matchesSegment(normalized, "/projects")) return "projects";
	if (
		matchesSegment(normalized, "/articles") ||
		matchesSegment(normalized, "/article")
	) {
		return "articles";
	}
	if (matchesSegment(normalized, "/notes")) return "notes";
	if (
		matchesSegment(normalized, "/albums") ||
		matchesSegment(normalized, "/album")
	) {
		return "albums";
	}
	return "";
};

const NavBar = ({ active }) => {
	const pathname = usePathname();
	const normalizedPathname = normalizePath(pathname);
	const currentActive = active ?? getActiveNav(normalizedPathname);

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
								const isCurrentPage =
									normalizedPathname ===
									normalizePath(item.to);
								// No need to fetch the page that is open, but
								// /notes/ may be showing a note, not the list
								const isHere =
									isCurrentPage && item.id !== "notes";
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
											prefetch={isHere ? false : null}
											aria-current={
												isCurrentPage
													? "page"
													: undefined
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
				<ThemeToggle />
			</div>
		</React.Fragment>
	);
};

export default NavBar;


