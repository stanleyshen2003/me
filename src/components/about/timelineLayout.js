export const BRANCH_COLORS = {
	Main: "#cbd5e1",
	Education: "#4f46e5",
	Work: "#0f766e",
	WorkAlt: "#0d9488",
	Publications: "#d97706",
};

export const parseYM = (ym) => {
	if (!ym) return 0;
	const [yearStr, monthStr] = ym.split("-");
	return Number(yearStr) * 12 + (Number(monthStr) - 1);
};

export const formatYM = (ym) => (ym ? ym.replace("-", ".") : "");

export const formatDuration = (start, end, ongoing) => {
	if (ongoing) return "Ongoing";
	const months = parseYM(end) - parseYM(start) + 1;
	if (months <= 0) return "";
	const yrs = Math.floor(months / 12);
	const rem = months % 12;
	if (yrs === 0) return `${rem} ${rem === 1 ? "mo" : "mos"}`;
	if (rem === 0) return `${yrs} ${yrs === 1 ? "yr" : "yrs"}`;
	return `${yrs}y ${rem}m`;
};

export const getAnchorYM = (item) =>
	item.type === "point" ? item.date : item.start;

export const buildGraphLayout = (items) => {
	const hasEducation = items.some(
		(item) => item.type === "interval" && item.category === "Education"
	);

	// Use exact continuous month intervals [startMonth, endMonth] for non-overlapping lane placement.
	// Touching endpoints (end === next.start, e.g., Microsoft ending 2026-12 & Synology starting 2026-12)
	// do NOT overlap because every branch's curves stay strictly within [yEnd, yStart].
	const spans = items.map((item, idx) => {
		if (item.type !== "interval") {
			return { idx, lane: 0, startM: 0, endM: 0 };
		}
		const startM = parseYM(item.start);
		const endM = item.ongoing ? Infinity : parseYM(item.end);
		return { idx, lane: -1, startM, endM };
	});

	const laneOccupancy = new Map();
	const overlaps = (a, b) => a.startM < b.endM && b.startM < a.endM;

	const placeOnLane = (span, minLane) => {
		let lane = minLane;
		while (true) {
			const existing = laneOccupancy.get(lane) || [];
			if (!existing.some((other) => overlaps(span, other))) {
				existing.push(span);
				laneOccupancy.set(lane, existing);
				span.lane = lane;
				return;
			}
			lane += 1;
		}
	};

	// Education intervals occupy Lane 1 for a dedicated academic branch
	for (let i = items.length - 1; i >= 0; i -= 1) {
		if (items[i].type === "interval" && items[i].category === "Education") {
			placeOnLane(spans[i], 1);
		}
	}

	// Work intervals branch out to Lane 2 (or Lane 1 when filtered to Work only)
	const workMinLane = hasEducation ? 2 : 1;
	for (let i = items.length - 1; i >= 0; i -= 1) {
		if (items[i].type === "interval" && items[i].category !== "Education") {
			placeOnLane(spans[i], workMinLane);
		}
	}

	const maxLane = spans.reduce((max, s) => Math.max(max, s.lane), 0);
	const hasOngoing = items.some((item) => item.ongoing);
	const newestAnchorM =
		items.length > 0 ? parseYM(getAnchorYM(items[0])) : 0;
	const hasTopExtension =
		!hasOngoing &&
		items.length > 0 &&
		items.some(
			(item) =>
				item.type === "interval" &&
				!item.ongoing &&
				parseYM(item.end) > newestAnchorM
		);

	return { spans, maxLane, hasOngoing, hasTopExtension };
};

export const getBranchColor = (item, lane, activeFilter) => {
	if (item.category === "Education") return BRANCH_COLORS.Education;
	if (item.category === "Publications") return BRANCH_COLORS.Publications;
	return lane > 2 || (activeFilter === "Work" && lane > 1)
		? BRANCH_COLORS.WorkAlt
		: BRANCH_COLORS.Work;
};

// Build piecewise-linear timeToY(ym) anchored at every row's exact (anchorYM, nodeY)
// so every branch forks at its exact start date and merges at its exact end date.
export const computeBranchShapes = ({
	items,
	spans,
	metrics,
	xMain,
	laneStep,
	activeFilter,
}) => {
	if (
		items.length === 0 ||
		spans.length !== items.length ||
		metrics.height <= 0 ||
		metrics.rows.length !== items.length ||
		!metrics.rows.every(Boolean)
	) {
		return [];
	}

	// Collect monotone anchor knots from newest (top, smallest Y) to oldest (bottom, largest Y).
	// When multiple rows share the exact same timestamp (e.g., 2025-09 CoRL & NYCU M.S.),
	// preserve topY (first row) and bottomY (last row) so strictly older dates interpolate
	// below the last row of that timestamp and never overshoot above it.
	const knots = [];
	for (let i = 0; i < items.length; i += 1) {
		const t = parseYM(getAnchorYM(items[i]));
		const y = metrics.rows[i].nodeY;
		if (knots.length === 0 || knots[knots.length - 1].t !== t) {
			knots.push({ t, topY: y, bottomY: y });
		} else {
			knots[knots.length - 1].bottomY = y;
		}
	}

	const timeToY = (targetM, fallbackRowIdx) => {
		if (knots.length === 0) return metrics.headY;

		if (targetM > knots[0].t) {
			const spanAbove = Math.max(24, knots[0].topY - metrics.headY);
			return Math.max(
				metrics.headY,
				knots[0].topY - Math.min(spanAbove, 36)
			);
		}
		if (targetM === knots[0].t) {
			return knots[0].topY;
		}

		for (let k = 0; k < knots.length - 1; k += 1) {
			const newer = knots[k];
			const older = knots[k + 1];
			if (targetM === older.t) {
				return older.topY;
			}
			if (targetM < newer.t && targetM > older.t) {
				const frac = (newer.t - targetM) / (newer.t - older.t);
				const gap = older.topY - newer.bottomY;
				const rawY = newer.bottomY + frac * gap;
				if (gap >= 36) {
					return Math.min(
						older.topY - 18,
						Math.max(newer.bottomY + 18, rawY)
					);
				}
				return rawY;
			}
		}

		return (
			metrics.rows[fallbackRowIdx]?.nodeY ??
			knots[knots.length - 1].bottomY
		);
	};

	return items.map((item, idx) => {
		const span = spans[idx];
		const row = metrics.rows[idx];
		const color = getBranchColor(item, span.lane, activeFilter);

		if (item.type !== "interval") {
			return {
				id: item.id,
				type: "point",
				lane: 0,
				cx: xMain,
				cy: row.nodeY,
				color,
			};
		}

		const x = xMain + span.lane * laneStep;
		const yStart = row.nodeY;
		const rawYEnd = item.ongoing
			? metrics.headY
			: timeToY(parseYM(item.end), idx);

		// Ensure visible vertical span even if an interval starts and ends in the same month
		const yEnd =
			!item.ongoing && yStart - rawYEnd < 24
				? Math.max(metrics.headY, yStart - 24)
				: rawYEnd;

		const totalSpan = Math.max(12, yStart - yEnd);
		const hBot = Math.min(18, totalSpan * (item.ongoing ? 0.45 : 0.35));
		const hTop = item.ongoing ? 0 : Math.min(18, totalSpan * 0.35);

		// Strictly contained inside [yEnd, yStart]:
		// Forks out from main trunk at (xMain, yStart), runs vertically along lane x,
		// and merges cleanly back into main trunk at (xMain, yEnd) (or reaches HEAD at yEnd).
		let d = `M ${xMain} ${yStart}`;
		d += ` C ${xMain} ${yStart - hBot * 0.55}, ${x} ${
			yStart - hBot * 0.45
		}, ${x} ${yStart - hBot}`;

		if (item.ongoing) {
			d += ` L ${x} ${yEnd}`;
		} else {
			d += ` L ${x} ${yEnd + hTop}`;
			d += ` C ${x} ${yEnd + hTop * 0.45}, ${xMain} ${
				yEnd + hTop * 0.55
			}, ${xMain} ${yEnd}`;
		}

		return {
			id: item.id,
			type: "interval",
			ongoing: Boolean(item.ongoing),
			lane: span.lane,
			cx: xMain,
			cy: yStart,
			branchX: x,
			yTop: yEnd,
			yBottom: yStart,
			d,
			color,
		};
	});
};

export const computeMainLineBounds = ({
	hasOngoing,
	metrics,
	branchShapes,
}) => {
	if (
		!metrics ||
		metrics.height <= 0 ||
		!metrics.rows ||
		metrics.rows.length === 0 ||
		!metrics.rows.every(Boolean)
	) {
		return { mainLineTop: 0, mainLineBottom: 0 };
	}

	const firstAnchorY = hasOngoing ? metrics.headY : metrics.rows[0].nodeY;
	const mainLineTop = Math.min(
		firstAnchorY,
		...branchShapes
			.filter((s) => s.type === "interval")
			.map((s) => s.yTop)
	);
	const mainLineBottom = metrics.rows[metrics.rows.length - 1].nodeY;

	return { mainLineTop, mainLineBottom };
};

// Deduplicated ending-point YYYY.MM ticks aligned with finished branch merge points
export const computeEndTicks = ({
	items,
	branchShapes,
	metrics,
	hasOngoing,
}) => {
	if (
		items.length === 0 ||
		branchShapes.length !== items.length ||
		metrics.height <= 0 ||
		metrics.rows.length !== items.length ||
		!metrics.rows.every(Boolean)
	) {
		return [];
	}

	const rowAnchors = items.map((item, idx) => ({
		y: metrics.rows[idx].nodeY,
		ym: formatYM(getAnchorYM(item)),
	}));
	const ticks = [];

	branchShapes.forEach((shape, idx) => {
		if (shape.type !== "interval" || shape.ongoing) return;
		const item = items[idx];
		const ym = formatYM(item.end);
		if (!ym) return;

		const y = shape.yTop;
		if (
			rowAnchors.some(
				(row) => Math.abs(row.y - y) < (row.ym === ym ? 16 : 14)
			)
		) {
			return;
		}
		if (hasOngoing && Math.abs(metrics.headY - y) < 16) return;

		const existing = ticks.find(
			(t) => t.ym === ym || Math.abs(t.y - y) < 14
		);
		if (existing) {
			existing.entries.push({ id: shape.id, color: shape.color });
		} else {
			ticks.push({
				id: shape.id,
				ym,
				y,
				color: shape.color,
				entries: [{ id: shape.id, color: shape.color }],
			});
		}
	});

	return ticks;
};
