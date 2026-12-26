"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";

import withBase from "../../shared/utils/asset";

const SANITIZE_SCHEMA = {
	...defaultSchema,
	tagNames: Array.from(
		new Set([...(defaultSchema.tagNames || []), "details", "summary"])
	),
	attributes: {
		...defaultSchema.attributes,
		details: [
			...(defaultSchema.attributes?.details || []),
			"open",
			"lang",
			["className", /^note-/],
		],
		div: [
			...(defaultSchema.attributes?.div || []).filter(
				(attr) => (Array.isArray(attr) ? attr[0] : attr) !== "className"
			),
			["className", "dev-image-grid", /^note-/],
			"lang",
		],
		p: [...(defaultSchema.attributes?.p || []), "lang"],
		blockquote: [...(defaultSchema.attributes?.blockquote || []), "lang"],
		h1: [...(defaultSchema.attributes?.h1 || []), "id"],
		h2: [...(defaultSchema.attributes?.h2 || []), "id"],
		h3: [...(defaultSchema.attributes?.h3 || []), "id"],
		h4: [...(defaultSchema.attributes?.h4 || []), "id"],
		h5: [...(defaultSchema.attributes?.h5 || []), "id"],
		h6: [...(defaultSchema.attributes?.h6 || []), "id"],
		code: [
			...(defaultSchema.attributes?.code || []).filter(
				(attr) => (Array.isArray(attr) ? attr[0] : attr) !== "className"
			),
			["className", /^language-./, /^hljs/],
		],
		span: [
			...(defaultSchema.attributes?.span || []).filter(
				(attr) => (Array.isArray(attr) ? attr[0] : attr) !== "className"
			),
			["className", /^hljs/],
		],
		pre: [
			...(defaultSchema.attributes?.pre || []).filter(
				(attr) => (Array.isArray(attr) ? attr[0] : attr) !== "className"
			),
			["className", /^language-./, /^hljs/],
		],
	},
};

const CALLOUT_PATTERN = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i;

const CALLOUT_LABELS = {
	note: "Note",
	tip: "Tip",
	important: "Important",
	warning: "Warning",
	caution: "Caution",
};

export const extractText = (node) => {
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

export const CodeBlock = ({ children, ...preProps }) => {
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

/*
 * `resolveUrl` rewrites link and image URLs before the base path is added;
 * `linkComponent` renders the links that resolve to a page of this site;
 * `components` adds to or replaces the element renderers below. All are for
 * content that does not live in this repo, such as the notes.
 */
const MarkdownRenderer = ({
	content,
	onImageClick,
	resolveUrl,
	linkComponent: PageLink = Link,
	components: extraComponents,
}) => {
	const components = useMemo(() => {
		const resolve = resolveUrl ?? ((url) => url);
		return {
			pre: CodeBlock,
			blockquote: CalloutBlockquote,
			p: ({ node, children, ...props }) => {
				const meaningfulChildren = (node?.children || []).filter(
					(child) => !(child.type === "text" && !child.value.trim())
				);
				if (
					meaningfulChildren.length === 1 &&
					meaningfulChildren[0].type === "element" &&
					meaningfulChildren[0].tagName === "img"
				) {
					const imgProps = meaningfulChildren[0].properties || {};
					const resolvedSrc = resolveAssetUrl(
						resolve(
							typeof imgProps.src === "string"
								? imgProps.src
								: ""
						)
					);
					const alt =
						typeof imgProps.alt === "string" ? imgProps.alt : "";
					const title =
						typeof imgProps.title === "string"
							? imgProps.title
							: undefined;

					const imageElement = (
						<img
							src={resolvedSrc}
							alt={alt}
							title={title}
							width={imgProps.width}
							height={imgProps.height}
							loading="lazy"
							decoding="async"
							className={onImageClick ? "is-zoomable" : undefined}
						/>
					);

					return (
						<figure className="dev-figure" lang={props.lang}>
							{onImageClick ? (
								<button
									type="button"
									className="dev-figure-zoom-btn"
									onClick={() =>
										onImageClick(resolvedSrc, alt)
									}
									aria-label={
										alt
											? `Zoom image: ${alt}`
											: "Zoom image"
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
				}
				return <p {...props}>{children}</p>;
			},
			a: ({ href = "", children, ...props }) => {
				const target = resolve(href);
				if (resolveUrl && target.startsWith("/")) {
					return (
						<PageLink href={target} prefetch={false}>
							{children}
						</PageLink>
					);
				}
				const isExternal = /^https?:\/\//i.test(target);
				const resolvedHref =
					!isExternal && target.startsWith("/") && !target.startsWith("#")
						? withBase(target)
						: target;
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
				const imgProps = { ...props };
				delete imgProps.node;
				return (
					<img
						src={resolveAssetUrl(resolve(src))}
						alt={alt}
						title={title}
						loading="lazy"
						decoding="async"
						{...imgProps}
					/>
				);
			},
			table: ({ children, ...props }) => (
				<div className="dev-table-wrapper">
					<table {...props}>{children}</table>
				</div>
			),
			...extraComponents,
		};
	}, [onImageClick, resolveUrl, PageLink, extraComponents]);

	return (
		<ReactMarkdown
			remarkPlugins={[remarkGfm]}
			rehypePlugins={[
				rehypeRaw,
				[rehypeSanitize, SANITIZE_SCHEMA],
				rehypeSlug,
				rehypeHighlight,
			]}
			components={components}
		>
			{content}
		</ReactMarkdown>
	);
};

export default MarkdownRenderer;
