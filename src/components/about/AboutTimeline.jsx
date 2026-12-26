"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowUpRightFromSquare,
	faBookOpen,
	faBriefcase,
	faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";

import {
	BRANCH_COLORS,
	buildGraphLayout,
	computeBranchShapes,
	computeEndTicks,
	computeMainLineBounds,
	formatDuration,
	formatYM,
	getAnchorYM,
} from "./timelineLayout";
import "./styles/aboutTimeline.css";

const FILTER_OPTIONS = ["All", "Work", "Education", "Publications"];

const CATEGORY_ICONS = {
	Work: faBriefcase,
	Education: faGraduationCap,
	Publications: faBookOpen,
};

const useIsomorphicLayoutEffect =
	typeof window !== "undefined" ? useLayoutEffect : useEffect;

const AboutTimeline = ({ items }) => {
	const [activeFilter, setActiveFilter] = useState("All");
	const [hoveredId, setHoveredId] = useState(null);
	const [isCompact, setIsCompact] = useState(false);
	const [metrics, setMetrics] = useState({
		height: 0,
		headY: 14,
		rows: [],
	});

	const bodyRef = useRef(null);
	const headRef = useRef(null);
	const rowRefs = useRef([]);

	const counts = useMemo(() => {
		const map = { All: items.length };
		for (const item of items) {
			map[item.category] = (map[item.category] || 0) + 1;
		}
		return map;
	}, [items]);

	const visibleItems = useMemo(
		() =>
			activeFilter === "All"
				? items
				: items.filter((item) => item.category === activeFilter),
		[items, activeFilter]
	);

	const { spans, maxLane, hasOngoing, hasTopExtension } = useMemo(
		() => buildGraphLayout(visibleItems),
		[visibleItems]
	);

	const ongoingItems = useMemo(
		() => visibleItems.filter((item) => item.ongoing),
		[visibleItems]
	);

	// Track responsive rail geometry
	useEffect(() => {
		if (typeof window === "undefined") return undefined;
		const mq = window.matchMedia("(max-width: 640px)");
		const update = () => setIsCompact(mq.matches);
		update();
		mq.addEventListener("change", update);
		return () => mq.removeEventListener("change", update);
	}, []);

	// Measure actual rendered row positions so SVG branches align to exact pixels
	useIsomorphicLayoutEffect(() => {
		const bodyEl = bodyRef.current;
		if (!bodyEl) return undefined;

		const measure = () => {
			const bodyRect = bodyEl.getBoundingClientRect();
			const headEl = headRef.current;
			let headY = 14;
			if (headEl) {
				const hRect = headEl.getBoundingClientRect();
				headY = hRect.top - bodyRect.top + hRect.height / 2;
			}

			const rows = visibleItems.map((_, idx) => {
				const el = rowRefs.current[idx];
				if (!el) return null;
				const cardEl = el.querySelector(".timeline-card");
				const targetRect = (cardEl || el).getBoundingClientRect();
				const top = targetRect.top - bodyRect.top;
				const bottom = targetRect.bottom - bodyRect.top;
				return {
					top,
					bottom,
					nodeY: top + 26,
				};
			});

			setMetrics({
				height: Math.ceil(bodyRect.height),
				headY,
				rows,
			});
		};

		measure();

		let observer;
		if (typeof ResizeObserver !== "undefined") {
			observer = new ResizeObserver(measure);
			observer.observe(bodyEl);
			visibleItems.forEach((_, idx) => {
				const el = rowRefs.current[idx];
				if (el) observer.observe(el);
			});
		}

		window.addEventListener("resize", measure);
		return () => {
			window.removeEventListener("resize", measure);
			if (observer) observer.disconnect();
		};
	}, [visibleItems, hasOngoing, hasTopExtension, isCompact]);

	// Lane X coordinates inside the SVG rail
	const laneStep = isCompact ? 13 : 18;
	const xMain = isCompact ? 10 : 12;
	const railWidth = xMain + maxLane * laneStep + (isCompact ? 14 : 18);

	const hasValidMetrics =
		visibleItems.length > 0 &&
		metrics.height > 0 &&
		metrics.rows.length === visibleItems.length &&
		metrics.rows.every(Boolean);

	const branchShapes = useMemo(
		() =>
			hasValidMetrics
				? computeBranchShapes({
						items: visibleItems,
						spans,
						metrics,
						xMain,
						laneStep,
						activeFilter,
					})
				: [],
		[
			hasValidMetrics,
			visibleItems,
			spans,
			metrics,
			xMain,
			laneStep,
			activeFilter,
		]
	);

	const { mainLineTop, mainLineBottom } = useMemo(
		() =>
			hasValidMetrics
				? computeMainLineBounds({ hasOngoing, metrics, branchShapes })
				: { mainLineTop: 0, mainLineBottom: 0 },
		[hasValidMetrics, hasOngoing, metrics, branchShapes]
	);

	const endTicks = useMemo(
		() =>
			hasValidMetrics
				? computeEndTicks({
						items: visibleItems,
						branchShapes,
						metrics,
						hasOngoing,
					})
				: [],
		[hasValidMetrics, visibleItems, branchShapes, metrics, hasOngoing]
	);

	return (
		<section
			className="timeline-section"
			aria-label="Experience and publication git-branch timeline"
		>
			<div className="timeline-toolbar">
				<div
					className="timeline-filters"
					role="group"
					aria-label="Filter timeline by category"
				>
					{FILTER_OPTIONS.map((filter) => {
						const isSelected = activeFilter === filter;
						return (
							<button
								key={filter}
								type="button"
								aria-pressed={isSelected}
								className={`timeline-filter-btn ${
									isSelected ? "selected" : ""
								}`}
								onClick={() => {
									setHoveredId(null);
									setActiveFilter(filter);
								}}
							>
								<span>{filter}</span>
								<span className="timeline-filter-count">
									{counts[filter] || 0}
								</span>
							</button>
						);
					})}
				</div>

				<div className="timeline-legend" aria-label="Branch legend">
					<span className="timeline-legend-item">
						<span
							className="timeline-legend-line timeline-legend-edu"
							aria-hidden="true"
						/>
						<span>Education</span>
					</span>
					<span className="timeline-legend-item">
						<span
							className="timeline-legend-line timeline-legend-work"
							aria-hidden="true"
						/>
						<span>Work</span>
					</span>
					<span className="timeline-legend-item">
						<span
							className="timeline-legend-dot timeline-legend-pub"
							aria-hidden="true"
						/>
						<span>Publication</span>
					</span>
				</div>
			</div>

			<div
				className="timeline-graph-body"
				ref={bodyRef}
				style={{ "--git-rail-width": `${railWidth}px` }}
			>
				{/* Continuous SVG Git Branch Graph overlaid precisely on the rail column */}
				{hasValidMetrics && (
					<svg
						className="timeline-git-svg"
						width={railWidth}
						height={metrics.height}
						viewBox={`0 0 ${railWidth} ${metrics.height}`}
						aria-hidden="true"
					>
						{/* Subtle horizontal connector ticks from commit nodes to cards */}
						{branchShapes.map((shape) => {
							const isHovered = hoveredId === shape.id;
							const isDimmed = hoveredId && !isHovered;
							return (
								<line
									key={`conn-${shape.id}`}
									x1={shape.cx}
									y1={shape.cy}
									x2={railWidth}
									y2={shape.cy}
									stroke={shape.color}
									strokeWidth={isHovered ? 2 : 1.25}
									strokeDasharray={
										shape.type === "point" ? "none" : "2 2"
									}
									opacity={
										isHovered ? 0.85 : isDimmed ? 0.14 : 0.35
									}
								/>
							);
						})}

						{/* Main vertical chronological trunk */}
						<line
							x1={xMain}
							y1={mainLineTop}
							x2={xMain}
							y2={mainLineBottom}
							stroke={BRANCH_COLORS.Main}
							strokeWidth="2"
							strokeLinecap="round"
						/>

						{/* White casing + colored Bézier branch paths for intervals */}
						{branchShapes
							.filter((s) => s.type === "interval")
							.map((shape) => {
								const isHovered = hoveredId === shape.id;
								const isDimmed = hoveredId && !isHovered;
								return (
									<g
										key={`branch-${shape.id}`}
										className="git-branch-group"
										opacity={isDimmed ? 0.25 : 1}
									>
										<path
											d={shape.d}
											fill="none"
											stroke="var(--page-bg)"
											strokeWidth={isHovered ? 7 : 5.5}
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
										<path
											d={shape.d}
											fill="none"
											stroke={shape.color}
											strokeWidth={isHovered ? 3.5 : 2.5}
											strokeLinecap="round"
											strokeLinejoin="round"
										/>
										{!shape.ongoing && (
											<circle
												cx={xMain}
												cy={shape.yTop}
												r={isHovered ? 3.75 : 2.75}
												fill="var(--page-bg)"
												stroke={shape.color}
												strokeWidth="2"
											/>
										)}
									</g>
								);
							})}

						{/* Ongoing HEAD caps at the top of active branches */}
						{hasOngoing && (
							<circle
								cx={xMain}
								cy={metrics.headY}
								r="3"
								fill="#94a3b8"
								stroke="var(--page-bg)"
								strokeWidth="1.5"
							/>
						)}
						{branchShapes
							.filter((s) => s.type === "interval" && s.ongoing)
							.map((shape) => {
								const isHovered = hoveredId === shape.id;
								const isDimmed = hoveredId && !isHovered;
								return (
									<g
										key={`head-${shape.id}`}
										opacity={isDimmed ? 0.3 : 1}
									>
										<circle
											cx={shape.branchX}
											cy={shape.yTop}
											r="7.5"
											fill={shape.color}
											opacity="0.18"
											className="git-head-pulse"
										/>
										<circle
											cx={shape.branchX}
											cy={shape.yTop}
											r="4.25"
											fill="var(--page-bg)"
											stroke={shape.color}
											strokeWidth="2.5"
										/>
									</g>
								);
							})}

						{/* Exact commit dots centered on their branch / main trunk */}
						{branchShapes.map((shape) => {
							const isHovered = hoveredId === shape.id;
							const isDimmed = hoveredId && !isHovered;
							const isPub = shape.type === "point";
							const radius = isPub
								? isHovered
									? 6.25
									: 5.25
								: isHovered
									? 5.75
									: 4.75;

							return (
								<g
									key={`node-${shape.id}`}
									opacity={isDimmed ? 0.3 : 1}
								>
									{isPub && (
										<circle
											cx={shape.cx}
											cy={shape.cy}
											r={isHovered ? 10 : 8.5}
											fill={shape.color}
											opacity={isHovered ? 0.24 : 0.14}
										/>
									)}
									<circle
										cx={shape.cx}
										cy={shape.cy}
										r={radius}
										fill={shape.color}
										stroke="var(--page-bg)"
										strokeWidth="2.25"
									/>
								</g>
							);
						})}
					</svg>
				)}

				{/* Ending-point YYYY.MM ticks aligned on the left column with finished branch merges */}
				{hasValidMetrics && endTicks.length > 0 && (
					<div className="timeline-end-ticks" aria-hidden="true">
						{endTicks.map((tick) => {
							const hoveredEntry = hoveredId
								? tick.entries.find((e) => e.id === hoveredId)
								: null;
							const isHovered = Boolean(hoveredEntry);
							const isDimmed = Boolean(hoveredId) && !isHovered;
							return (
								<span
									key={`end-tick-${tick.id}`}
									className={`timeline-end-tick${
										isHovered ? " is-hovered" : ""
									}${isDimmed ? " is-dimmed" : ""}`}
									style={{
										top: `${tick.y}px`,
										color: isHovered
											? hoveredEntry.color
											: undefined,
									}}
								>
									{tick.ym}
								</span>
							);
						})}
					</div>
				)}

				{/* HEAD / Present row when any active branch is ongoing */}
				{hasOngoing && (
					<div className="timeline-head-row" ref={headRef}>
						<div className="timeline-date-col timeline-head-date">
							<span className="timeline-head-label">Present</span>
						</div>
						<div
							className="timeline-rail-spacer"
							aria-hidden="true"
						/>
						<div className="timeline-head-tags">
							<span className="timeline-git-ref timeline-git-ref-head">
								HEAD
							</span>
							{ongoingItems.map((item) => (
								<span
									key={item.id}
									className={`timeline-git-ref timeline-git-ref-${item.category.toLowerCase()}`}
								>
									{item.shortLabel || item.title}
								</span>
							))}
						</div>
					</div>
				)}

				<ol
					className={`timeline-list${
						hasTopExtension ? " has-top-extension" : ""
					}`}
				>
					{visibleItems.map((item, idx) => {
						const categoryKey = item.category.toLowerCase();
						const icon = CATEGORY_ICONS[item.category] || faBriefcase;
						const isPoint = item.type === "point";
						const anchorYM = formatYM(getAnchorYM(item));
						const durationLabel =
							item.type === "interval"
								? formatDuration(
										item.start,
										item.end,
										item.ongoing
									)
								: "";
						const isHovered = hoveredId === item.id;

						return (
							<li
								key={item.id}
								ref={(el) => {
									rowRefs.current[idx] = el;
								}}
								className={`timeline-item timeline-cat-${categoryKey} ${
									isPoint
										? "timeline-kind-point"
										: "timeline-kind-interval"
								} ${isHovered ? "is-hovered" : ""}`}
								onMouseEnter={() => setHoveredId(item.id)}
								onMouseLeave={() => setHoveredId(null)}
								onFocus={() => setHoveredId(item.id)}
								onBlur={(e) => {
									if (
										!e.currentTarget.contains(
											e.relatedTarget
										)
									) {
										setHoveredId(null);
									}
								}}
							>
								<div className="timeline-date-col">
									<time
										className={`timeline-ym-anchor timeline-ym-${categoryKey}`}
										dateTime={getAnchorYM(item)}
									>
										{anchorYM}
									</time>
								</div>

								<div
									className="timeline-rail-spacer"
									aria-hidden="true"
								/>

								<article className="timeline-card">
									<div className="timeline-card-top">
										<div className="timeline-card-badges">
											<span
												className={`timeline-badge timeline-badge-${categoryKey}`}
											>
												{item.category}
											</span>
											{durationLabel && (
												<span
													className={`timeline-duration ${
														item.ongoing
															? "timeline-duration-ongoing"
															: ""
													}`}
												>
													{durationLabel}
												</span>
											)}
										</div>

										<span className="timeline-period">
											{isPoint ? (
												<strong>{item.period}</strong>
											) : (
												item.period
											)}
										</span>
									</div>

									<div className="timeline-card-header">
										<div
											className={`timeline-card-avatar timeline-avatar-${categoryKey}`}
											aria-hidden="true"
										>
											{item.logo ? (
												<img
													src={item.logo}
													alt=""
													loading="lazy"
													decoding="async"
													className="timeline-card-logo"
												/>
											) : (
												<FontAwesomeIcon
													icon={icon}
													className="timeline-card-icon"
												/>
											)}
										</div>

										<div className="timeline-card-heading">
											<h2 className="timeline-title">
												{item.link ? (
													<a
														href={item.link}
														target="_blank"
														rel="noopener noreferrer"
													>
														{item.title}
													</a>
												) : (
													item.title
												)}
											</h2>

											<div className="timeline-subtitle">
												{item.subtitle}
											</div>
										</div>
									</div>

									{item.highlights &&
										item.highlights.length > 0 && (
											<ul className="timeline-highlights">
												{item.highlights.map(
													(point, pointIdx) => (
														<li key={pointIdx}>
															{point}
														</li>
													)
												)}
											</ul>
										)}

									{item.link && (
										<div className="timeline-link-row">
											<a
												href={item.link}
												target="_blank"
												rel="noopener noreferrer"
												className="timeline-ext-link"
											>
												<span>
													{item.linkLabel || "View"}
												</span>
												<FontAwesomeIcon
													icon={
														faArrowUpRightFromSquare
													}
													className="timeline-ext-icon"
												/>
											</a>
										</div>
									)}
								</article>
							</li>
						);
					})}
				</ol>
			</div>
		</section>
	);
};

export default AboutTimeline;

