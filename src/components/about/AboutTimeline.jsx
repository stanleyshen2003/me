"use client";

import React, { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowUpRightFromSquare,
	faBookOpen,
	faBriefcase,
	faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";

import "./styles/aboutTimeline.css";

const FILTER_OPTIONS = ["All", "Work", "Education", "Publications"];

const CATEGORY_ICONS = {
	Work: faBriefcase,
	Education: faGraduationCap,
	Publications: faBookOpen,
};

const AboutTimeline = ({ items }) => {
	const [activeFilter, setActiveFilter] = useState("All");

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

	return (
		<section className="timeline-section" aria-label="Experience timeline">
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
							onClick={() => setActiveFilter(filter)}
						>
							<span>{filter}</span>
							<span className="timeline-filter-count">
								{counts[filter] || 0}
							</span>
						</button>
					);
				})}
			</div>

			<ol className="timeline-list">
				{visibleItems.map((item) => {
					const categoryKey = item.category.toLowerCase();
					const icon = CATEGORY_ICONS[item.category] || faBriefcase;

					return (
						<li
							key={item.id}
							className={`timeline-item timeline-cat-${categoryKey}`}
						>
							<div
								className="timeline-marker"
								aria-hidden="true"
							>
								{item.logo ? (
									<img
										src={item.logo}
										alt=""
										loading="lazy"
										decoding="async"
										className="timeline-marker-logo"
									/>
								) : (
									<FontAwesomeIcon
										icon={icon}
										className="timeline-marker-icon"
									/>
								)}
							</div>

							<article className="timeline-card">
								<div className="timeline-card-top">
									<span
										className={`timeline-badge timeline-badge-${categoryKey}`}
									>
										{item.category}
									</span>
									<span className="timeline-period">
										{item.period}
									</span>
								</div>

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

								{item.highlights &&
									item.highlights.length > 0 && (
										<ul className="timeline-highlights">
											{item.highlights.map(
												(point, idx) => (
													<li key={idx}>{point}</li>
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
												icon={faArrowUpRightFromSquare}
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
		</section>
	);
};

export default AboutTimeline;
