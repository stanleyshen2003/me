"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faArrowUpRightFromSquare,
	faXmark,
} from "@fortawesome/free-solid-svg-icons";

import INFO from "../../data/user";

import "./styles/publications.css";

const highlightAuthor = (authorsText) => {
	const target = "Yu-Hong Shen";
	const parts = authorsText.split(target);
	if (parts.length === 1) return authorsText;

	return parts.map((part, idx) => (
		<React.Fragment key={idx}>
			{part}
			{idx < parts.length - 1 && (
				<strong className="publication-author-self">{target}</strong>
			)}
		</React.Fragment>
	));
};

const Publications = () => {
	const [selectedPub, setSelectedPub] = useState(null);
	const triggerRef = useRef(null);
	const modalRef = useRef(null);
	const closeButtonRef = useRef(null);

	const openModal = (pub, event) => {
		triggerRef.current = event.currentTarget;
		setSelectedPub(pub);
	};

	const closeModal = useCallback(() => {
		setSelectedPub(null);
		const trigger = triggerRef.current;
		triggerRef.current = null;
		if (trigger && typeof trigger.focus === "function") {
			requestAnimationFrame(() => trigger.focus());
		}
	}, []);

	useEffect(() => {
		if (!selectedPub) return undefined;

		const previousHtmlOverflow = document.documentElement.style.overflow;
		const previousBodyOverflow = document.body.style.overflow;
		document.documentElement.style.overflow = "hidden";
		document.body.style.overflow = "hidden";

		if (closeButtonRef.current) {
			closeButtonRef.current.focus();
		}

		const handleKeyDown = (event) => {
			if (event.key === "Escape") {
				event.preventDefault();
				closeModal();
				return;
			}

			if (event.key === "Tab" && modalRef.current) {
				const focusable = modalRef.current.querySelectorAll(
					'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
				);
				if (focusable.length === 0) return;

				const first = focusable[0];
				const last = focusable[focusable.length - 1];

				if (event.shiftKey && document.activeElement === first) {
					event.preventDefault();
					last.focus();
				} else if (!event.shiftKey && document.activeElement === last) {
					event.preventDefault();
					first.focus();
				}
			}
		};

		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("keydown", handleKeyDown);
			document.documentElement.style.overflow = previousHtmlOverflow;
			document.body.style.overflow = previousBodyOverflow;
		};
	}, [selectedPub, closeModal]);

	return (
		<section
			className="publications-section"
			aria-labelledby="publications-heading"
		>
			<div className="projects-section-heading-row">
				<h2
					id="publications-heading"
					className="projects-section-heading"
				>
					Publications
				</h2>
				<span className="projects-section-badge">
					{INFO.publications.length} Papers
				</span>
			</div>

			<div className="publications-list">
				{INFO.publications.map((pub) => (
					<div className="publication-row" key={pub.title}>
						<button
							type="button"
							className="publication-card"
							onClick={(event) => openModal(pub, event)}
							aria-haspopup="dialog"
						>
							<span className="publication-meta">
								<span className="publication-venue">
									{pub.venue}
								</span>
								{pub.award && (
									<span className="publication-award">
										{pub.award}
									</span>
								)}
								{pub.year && (
									<span className="publication-year">
										{pub.year}
									</span>
								)}
							</span>

							<span className="publication-title">
								{pub.title}
							</span>
						</button>
					</div>
				))}
			</div>

			{selectedPub &&
				typeof document !== "undefined" &&
				createPortal(
					<div
						className="publication-modal-backdrop"
						onClick={(event) => {
							if (event.target === event.currentTarget) {
								closeModal();
							}
						}}
					>
						<div
							ref={modalRef}
							className="publication-modal"
							role="dialog"
							aria-modal="true"
							aria-labelledby="publication-modal-title"
							tabIndex={-1}
						>
							<button
								ref={closeButtonRef}
								type="button"
								className="publication-modal-close"
								onClick={closeModal}
								aria-label="Close publication details"
							>
								<FontAwesomeIcon icon={faXmark} />
							</button>

							<div className="publication-modal-meta">
								<span className="publication-venue">
									{selectedPub.venue}
								</span>
								{selectedPub.award && (
									<span className="publication-award">
										{selectedPub.award}
									</span>
								)}
								{selectedPub.year && (
									<span className="publication-modal-date">
										{selectedPub.year}
									</span>
								)}
							</div>

							<h3
								id="publication-modal-title"
								className="publication-modal-title"
							>
								{selectedPub.title}
							</h3>

							{selectedPub.authors && (
								<div className="publication-modal-block">
									<div className="publication-modal-label">
										Authors
									</div>
									<p className="publication-modal-authors">
										{highlightAuthor(selectedPub.authors)}
									</p>
								</div>
							)}

							{selectedPub.summary && (
								<div className="publication-modal-block">
									<div className="publication-modal-label">
										Summary
									</div>
									<p className="publication-modal-summary">
										{selectedPub.summary}
									</p>
								</div>
							)}

							{selectedPub.link && (
								<div className="publication-modal-actions">
									<a
										href={selectedPub.link}
										target="_blank"
										rel="noopener noreferrer"
										className="publication-modal-cta"
									>
										<span>
											{selectedPub.linkLabel ||
												"View Paper"}
										</span>
										<FontAwesomeIcon
											icon={faArrowUpRightFromSquare}
											className="publication-link-icon"
										/>
									</a>
								</div>
							)}
						</div>
					</div>,
					document.body
				)}
		</section>
	);
};

export default Publications;
