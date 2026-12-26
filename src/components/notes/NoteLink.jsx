"use client";

import React from "react";
import Link from "next/link";

import withBase from "../../shared/utils/asset";
import { prefetchNote } from "./prefetch";

/*
 * A link from one part of /notes/ to another. Only `?n=` changes, so the page is
 * already here and the router need not fetch it again.
 */
const NoteLink = ({ href, ...props }) => {
	const prefetch = () => {
		const slug = new URL(href, window.location.href).searchParams.get("n");
		if (slug) prefetchNote(slug);
	};

	return (
		<Link
			{...props}
			href={href}
			prefetch={false}
			onMouseEnter={prefetch}
			onTouchStart={prefetch}
			onFocus={prefetch}
			onNavigate={(event) => {
				event.preventDefault();
				window.history.pushState(null, "", withBase(href));
				window.scrollTo(0, 0);
			}}
		/>
	);
};

export default NoteLink;
