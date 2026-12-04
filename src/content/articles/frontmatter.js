const unquote = (value) => {
	const trimmed = value.trim();
	if (
		(trimmed.startsWith('"') && trimmed.endsWith('"')) ||
		(trimmed.startsWith("'") && trimmed.endsWith("'"))
	) {
		return trimmed.slice(1, -1);
	}
	return trimmed;
};

const parseScalar = (raw) => {
	const trimmed = raw.trim();
	if (trimmed === "true") return true;
	if (trimmed === "false") return false;
	if (/^-?\d+$/.test(trimmed)) return Number(trimmed);
	if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
		const inner = trimmed.slice(1, -1).trim();
		if (!inner) return [];
		return inner.split(",").map((item) => unquote(item));
	}
	return unquote(trimmed);
};

export const parseFrontmatter = (rawMarkdown) => {
	const normalized = rawMarkdown.replace(/\r\n/g, "\n");
	const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);

	if (!match) {
		return { data: {}, content: normalized };
	}

	const [, yamlBlock, content] = match;
	const data = {};
	const lines = yamlBlock.split("\n");

	let currentArrayKey = null;

	for (const line of lines) {
		if (!line.trim() || line.trim().startsWith("#")) {
			continue;
		}

		const listItemMatch = line.match(/^\s*-\s+(.*)$/);
		if (listItemMatch && currentArrayKey) {
			if (!Array.isArray(data[currentArrayKey])) {
				data[currentArrayKey] = [];
			}
			data[currentArrayKey].push(parseScalar(listItemMatch[1]));
			continue;
		}

		const keyValueMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
		if (keyValueMatch) {
			const [, key, rawValue] = keyValueMatch;
			if (rawValue.trim() === "") {
				data[key] = [];
				currentArrayKey = key;
			} else {
				data[key] = parseScalar(rawValue);
				currentArrayKey = null;
			}
		}
	}

	return { data, content: content.trim() };
};

export const formatDisplayDate = (isoOrTextDate) => {
	if (!isoOrTextDate) return "";
	const parsed = new Date(`${isoOrTextDate}T00:00:00`);
	if (Number.isNaN(parsed.getTime())) {
		return String(isoOrTextDate);
	}
	return parsed.toLocaleDateString("en-GB", {
		day: "2-digit",
		month: "long",
		year: "numeric",
	});
};

export const estimateReadingTime = (markdown) => {
	const plain = markdown
		.replace(/```[\s\S]*?```/g, " ")
		.replace(/`[^`]*`/g, " ")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
		.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
		.replace(/<[^>]+>/g, " ")
		.replace(/[#>*_~|-]/g, " ");

	const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
	const nonCjkWords = plain
		.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ")
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;

	const minutes = Math.ceil(cjkChars / 400 + nonCjkWords / 220);
	return Math.max(1, minutes);
};
