import React from "react";

import { CodeBlock, extractText } from "../articles/MarkdownRenderer";
import Mermaid from "./Mermaid";

const NotePre = ({ children, ...props }) => {
	const code = React.Children.toArray(children).find((child) =>
		React.isValidElement(child)
	);
	return /\blanguage-mermaid\b/.test(code?.props?.className ?? "") ? (
		<Mermaid code={extractText(code.props.children)} />
	) : (
		<CodeBlock {...props}>{children}</CodeBlock>
	);
};

export default NotePre;
