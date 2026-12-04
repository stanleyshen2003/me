"use client";

import React, { useEffect, useState } from "react";
import Logo from "../common/logo";

const HomepageLogo = ({ src, name } = {}) => {
	const [stayLogo, setStayLogo] = useState(false);
	const [logoSize, setLogoSize] = useState(80);

	useEffect(() => {
		const handleScroll = () => {
			const scroll = Math.round(window.scrollY);
			const nextSize = 80 - (scroll * 4) / 10;

			if (nextSize <= 40) {
				setLogoSize(40);
				setStayLogo(true);
			} else {
				setLogoSize(Math.min(80, nextSize));
				setStayLogo(false);
			}
		};

		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const logoStyle = {
		display: "flex",
		position: stayLogo ? "fixed" : "relative",
		top: stayLogo ? "4vh" : "auto",
		border: stayLogo ? "1px solid white" : "none",
		borderRadius: stayLogo ? "50%" : "none",
		boxShadow: stayLogo ? "0px 4px 10px rgba(0, 0, 0, 0.25)" : "none",
		opacity: stayLogo ? 0.78 : 1,
	};

	return (
		<div className="homepage-logo-container">
			<div
				className={
					stayLogo
						? "homepage-floating-logo is-fixed"
						: "homepage-floating-logo"
				}
				style={logoStyle}
			>
				<Logo
					width={stayLogo ? 40 : Math.round(logoSize)}
					link={false}
					src={src}
					name={name}
				/>
			</div>
		</div>
	);
};

export default HomepageLogo;
