import React from "react";
import { Link } from "react-router-dom";

import { preloadRoute } from "../../app/router/routes";

import "./styles/navBar.css";

const NAV_ITEMS = [
	{ id: "home", label: "Home", to: "/" },
	{ id: "about", label: "About", to: "/about" },
	{ id: "projects", label: "Projects", to: "/projects" },
	{ id: "articles", label: "Articles", to: "/articles" },
	{ id: "albums", label: "Albums", to: "/albums" },
];

const NavBar = (props) => {
	const { active } = props;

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
								const isActive = active === item.id;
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
											to={item.to}
											aria-current={
												isActive ? "page" : undefined
											}
											onMouseEnter={() =>
												preloadRoute(item.to)
											}
											onFocus={() =>
												preloadRoute(item.to)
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

