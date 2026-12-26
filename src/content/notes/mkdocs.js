/* Turns the MkDocs Material syntax used in the notes repo into Markdown that
 * MarkdownRenderer can show. Pure functions, no DOM and no network. */

const FENCE = /^\s*(`{3,}|~{3,})/;
const ADMONITION = /^(\s*)(!!!|\?\?\?\+?)\s+([\w-]+)(?:\s+"(.*)")?\s*$/;
const TAB = /^(\s*)===\s+"(.*)"\s*$/;
const IMAGE_LINE = /^\s*!\[[^\]]*\]\([^)]*\)\s*$/;

const indentOf = (line) => line.match(/^ */)[0].length;

const escapeHtml = (text) =>
	text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;");

const inlineTitle = (text) =>
	escapeHtml(text).replace(/`([^`]+)`/g, "<code>$1</code>");

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/* Lines under a block marker: blank, or indented 4 more than the marker. */
const takeBody = (lines, start, indent) => {
	let end = start;
	while (
		end < lines.length &&
		(!lines[end].trim() || indentOf(lines[end]) >= indent + 4)
	) {
		end += 1;
	}
	const body = lines
		.slice(start, end)
		.map((line) => (line.trim() ? " ".repeat(indent) + line.slice(indent + 4) : ""));
	return { body, end };
};

const convertLines = (lines) => {
	const out = [];
	let i = 0;

	while (i < lines.length) {
		const line = lines[i];

		const fence = line.match(FENCE);
		if (fence) {
			const close = new RegExp(`^\\s*${fence[1][0]}{${fence[1].length},}\\s*$`);
			out.push(line);
			i += 1;
			while (i < lines.length && !close.test(lines[i])) {
				out.push(lines[i]);
				i += 1;
			}
			if (i < lines.length) {
				out.push(lines[i]);
				i += 1;
			}
			continue;
		}

		const admonition = line.match(ADMONITION);
		if (admonition) {
			const [, pad, marker, kind, rawTitle] = admonition;
			const { body, end } = takeBody(lines, i + 1, pad.length);
			const title = inlineTitle(rawTitle ?? capitalize(kind));
			const className = `note-box note-box-${kind.toLowerCase()}`;
			const [open, close] =
				marker === "!!!"
					? [
							`<div class="${className}">${title ? `<div class="note-box-title">${title}</div>` : ""}`,
							"</div>",
						]
					: [
							`<details class="${className}"${marker.endsWith("+") ? " open" : ""}><summary>${title}</summary>`,
							"</details>",
						];
			out.push("", pad + open, "", ...convertLines(body), "", pad + close, "");
			i = end;
			continue;
		}

		const tab = line.match(TAB);
		if (tab) {
			const pad = tab[1];
			out.push("", `${pad}<div class="note-tabs">`, "");
			let current = tab;
			while (current && current[1] === pad) {
				const { body, end } = takeBody(lines, i + 1, pad.length);
				out.push(
					`${pad}<div class="note-tab" title="${escapeHtml(current[2])}">`,
					"",
					...convertLines(body),
					"",
					`${pad}</div>`,
					""
				);
				i = end;
				current = lines[i]?.match(TAB);
			}
			out.push(`${pad}</div>`, "");
			continue;
		}

		// Light and dark versions of a picture sit on adjacent lines; split
		// them so that each becomes a figure of its own.
		if (IMAGE_LINE.test(line)) {
			out.push("", line, "");
		} else {
			out.push(line);
		}
		i += 1;
	}

	return out;
};

const toPlainText = (markdown) =>
	markdown
		.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
		.replace(/[*`]/g, "")
		.trim();

/* First paragraph of the TL;DR box, or of the note when it has none. */
const extractSummary = (lines) => {
	const start = lines.findIndex((line) => /^!!!\s+abstract\b/.test(line));
	const text = start === -1 ? lines : takeBody(lines, start + 1, 0).body;
	const paragraph =
		text
			.join("\n")
			.trim()
			.split(/\n\s*\n/)
			.find((block) => /^[^\s#!?|=`<>-]/.test(block)) ?? "";
	return toPlainText(paragraph.replace(/\n/g, " "));
};

export const parseNote = (source) => {
	const lines = source.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").split("\n");
	const titleIndex = lines.findIndex((line) => line.trim());
	const heading = lines[titleIndex]?.match(/^#\s+(.+?)\s*$/);
	const bodyLines = heading ? lines.slice(titleIndex + 1) : lines;

	return {
		title: heading ? toPlainText(heading[1]) : "",
		summary: extractSummary(bodyLines),
		body: convertLines(bodyLines).join("\n").trim(),
	};
};

/* Reads only the `nav:` block of mkdocs.yml, in file order. */
export const parseNav = (yaml) => {
	const lines = yaml.replace(/\r\n/g, "\n").split("\n");
	const start = lines.findIndex((line) => /^nav:\s*$/.test(line));
	if (start === -1) return [];

	const notes = [];
	const sections = [];
	for (const line of lines.slice(start + 1)) {
		if (!line.trim() || line.trim().startsWith("#")) continue;
		const item = line.match(/^(\s*)-\s+(.*?)\s*$/);
		if (!item) break;

		const indent = item[1].length;
		while (sections.length && sections[sections.length - 1].indent >= indent) {
			sections.pop();
		}

		const entry = item[2].match(/^(?:(.*?):(?:\s+|$))?(.*)$/);
		const title = (entry[1] ?? "").replace(/^(["'])(.*)\1$/, "$2");
		const file = entry[2].replace(/^(["'])(.*)\1$/, "$2");

		if (!file) {
			sections.push({ indent, title });
		} else if (file.endsWith(".md") && file !== "index.md") {
			const slug = file.replace(/\.md$/, "");
			notes.push({
				slug,
				title: title || slug.split("/").pop(),
				sections: sections.map((section) => section.title),
			});
		}
	}
	return notes;
};

/* Resolves a path written in a note against that note's own folder. */
export const resolveNotePath = (slug, relative) =>
	new URL(relative, `https://notes.invalid/${slug}`).pathname.slice(1);
