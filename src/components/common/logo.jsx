import React from "react";
import { Link } from "react-router-dom";

import INFO from "../../data/user";

import "./styles/logo.css";

const Logo = (props) => {
	let { width, link } = props;

	if (link === undefined) {
		link = true;
	}

	const imageElement = (
		<img
			src={INFO.main.logo}
			alt={link ? `${INFO.main.name} — Home` : INFO.main.name}
			className="logo"
			width={width}
			style={link ? { opacity: 0.75 } : {}}
		/>
	);

	return (
		<React.Fragment>
			{link ? (
				<Link to="/" aria-label={`${INFO.main.name} — Home`}>
					{imageElement}
				</Link>
			) : (
				imageElement
			)}
		</React.Fragment>
	);
};

export default Logo;
