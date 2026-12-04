"use client";

import React, { useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";

import withBase from "../../shared/utils/asset";

const CALLOUT_PATTERN = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i;

const CALLOUT_LABELS = {
	note: "Note",
	tip: "Tip",
	important: "Important",
	warning: "Warning",
	caution: "Caution",
};

const extractText = (node) => {
	if (typeof node === "string" || typeof node === "number") {
		return String(node);
	}
	if (Array.isArray(node)) {
		return node.map(extractText).join("");
	}
	if (React.isValidElement(node) && node.props?.children) {
		return extractText(node.props.children);
	}
	return "";
};

const CodeBlock = ({ children, ...preProps }) => {
	const [copied, setCopied] = useState(false);

	const codeChild = React.Children.toArray(children).find(
		(child) => React.isValidElement(child) && child.type === "code"
	);
	const className = codeChild?.props?.className || "";
	const langMatch = className.match(/language-([a-zA-Z0-9_-]+)/);
	const language = langMatch ? langMatch[1] : "";
	const rawCode = extractText(codeChild?.props?.children ?? children).replace(
		/\n$/,
		""
	);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(rawCode);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 1800);
		} catch {
			// Fallback ignored if clipboard permission denied
		}
	};

	return (
		<div className="dev-code-block">
			<div className="dev-code-header">
				<span className="dev-code-lang">{language || "text"}</span>
				<button
					type="button"
					className="dev-code-copy"
					onClick={handleCopy}
					aria-label="Copy code to clipboard"
				>
					{copied ? "Copied!" : "Copy"}
				</button>
			</div>
			<pre {...preProps}>{children}</pre>
		</div>
	);
};

const CalloutBlockquote = ({ children, ...props }) => {
	const childArray = React.Children.toArray(children);
	const firstElementIndex = childArray.findIndex((child) =>
		React.isValidElement(child)
	);

	if (firstElementIndex !== -1) {
		const firstEl = childArray[firstElementIndex];
		const firstChildren = React.Children.toArray(firstEl.props?.children);
		const firstChild = firstChildren[0];

		if (typeof firstChild === "string") {
			const match = firstChild.match(CALLOUT_PATTERN);
			if (match) {
				const kind = match[1].toLowerCase();
				const remainingFirstText = firstChild.replace(CALLOUT_PATTERN, "");
				const updatedFirstChildren = [
					...(remainingFirstText ? [remainingFirstText] : []),
					...firstChildren.slice(1),
				];

				const updatedChildren = [...childArray];
				updatedChildren[firstElementIndex] = React.cloneElement(
					firstEl,
					{},
					updatedFirstChildren
				);

				return (
					<aside
						className={`dev-callout dev-callout-${kind}`}
						aria-label={CALLOUT_LABELS[kind] || "Note"}
					>
						<div className="dev-callout-title">
							{CALLOUT_LABELS[kind] || "Note"}
						</div>
						<div className="dev-callout-body">{updatedChildren}</div>
					</aside>
				);
			}
		}
	}

	return <blockquote {...props}>{children}</blockquote>;
};

const resolveAssetUrl = (src) => {
	if (!src) return "";
	if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) {
		return src;
	}
	return withBase(src);
};

const MarkdownRenderer = ({ content, onImageClick }) => {
	const components = useMemo(
		() => ({
			pre: CodeBlock,
			blockquote: CalloutBlockquote,
			p: ({ node, children, ...props }) => {
				const meaningfulChildren = (node?.children || []).filter(
					(child) => !(child.type === "text" && !child.value.trim())
				);
				if (
					meaningfulChildren.length === 1 &&
					meaningfulChildren[0].tagName === "img"
				) {
					return <React.Fragment>{children}</React.Fragment>;
				}
				return <p {...props}>{children}</p>;
			},
			a: ({ href = "", children, ...props }) => {
				const isExternal = /^https?:\/\//i.test(href);
				const resolvedHref =
					!isExternal && href.startsWith("/") && !href.startsWith("#")
						? withBase(href)
						: href;
				return (
					<a
						href={resolvedHref}
						target={isExternal ? "_blank" : undefined}
						rel={isExternal ? "noreferrer noopener" : undefined}
						{...props}
					>
						{children}
					</a>
				);
			},
			img: ({ src, alt = "", title, ...props }) => {
				const resolvedSrc = resolveAssetUrl(src);
				const handleClick = () => {
					if (onImageClick) {
						onImageClick(resolvedSrc, alt);
					}
				};

				const imageElement = (
					<img
						src={resolvedSrc}
						alt={alt}
						title={title}
						loading="lazy"
						decoding="async"
						className={onImageClick ? "is-zoomable" : undefined}
						{...props}
					/>
				);

				return (
					<figure className="dev-figure">
						{onImageClick ? (
							<button
								type="button"
								className="dev-figure-zoom-btn"
								onClick={handleClick}
								aria-label={
									alt ? `Zoom image: ${alt}` : "Zoom image"
								}
							>
								{imageElement}
							</button>
						) : (
							imageElement
						)}
						{alt && <figcaption>{alt}</figcaption>}
					</figure>
				);
			},
			table: ({ children, ...props }) => (
				<div className="dev-table-wrapper">
					<table {...props}>{children}</table>
				</div>
			),
		}),
		[onImageClick]
	);

	return (
		<ReactMarkdown
			remarkPlugins={[remarkGfm]}
			rehypePlugins={[rehypeRaw, rehypeSlug, rehypeHighlight]}
			components={components}
		>
			{content}
		</ReactMarkdown>
	);
};

export default MarkdownRenderer;
