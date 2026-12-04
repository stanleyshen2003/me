import React from "react";
import Link from "next/link";

import withBase from "../../shared/utils/asset";

import "./styles/logo.css";

const DEFAULT_LOGO_SRC = withBase("logo.webp");
const DEFAULT_LOGO_NAME = "Stanley Shen";

const Logo = ({
	width,
	link = true,
	src = DEFAULT_LOGO_SRC,
	name = DEFAULT_LOGO_NAME,
}) => {
	const imageElement = (
		<img
			src={src}
			alt={link ? `${name} — Home` : name}
			className="logo"
			width={width}
			style={link ? { opacity: 0.78 } : {}}
		/>
	);

	return (
		<React.Fragment>
			{link ? (
				<Link href="/" prefetch={false} aria-label={`${name} — Home`}>
					{imageElement}
				</Link>
			) : (
				imageElement
			)}
		</React.Fragment>
	);
};

export default Logo;

