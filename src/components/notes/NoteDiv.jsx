import React from "react";

import NoteTabs from "./NoteTabs";

const NoteDiv = ({ node: _node, children, ...props }) =>
	props.className === "note-tabs" ? (
		<NoteTabs>{children}</NoteTabs>
	) : (
		<div {...props}>{children}</div>
	);

export default NoteDiv;
