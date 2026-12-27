"use client";

import React, {
	useCallback,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import withBase from "../../shared/utils/asset";
import { createSquishyEngine } from "./squishyEngine";

import "./styles/squishyHero.css";

// Stanley's expressions; squishyEngine.js picks one for each interaction state
const FACES = {
	rest: withBase("face/smile.webp"),
	neutral: withBase("face/neutral.webp"),
	grin: withBase("face/grin.webp"),
};

const REST_ALT = "Portrait of Stanley Shen";

const subscribeReducedMotion = (callback) => {
	const reducedMotionQuery = window.matchMedia?.(
		"(prefers-reduced-motion: reduce)"
	);
	if (!reducedMotionQuery) return () => {};
	if (reducedMotionQuery.addEventListener) {
		reducedMotionQuery.addEventListener("change", callback);
		return () =>
			reducedMotionQuery.removeEventListener("change", callback);
	}
	reducedMotionQuery.addListener?.(callback);
	return () => reducedMotionQuery.removeListener?.(callback);
};

const getReducedMotionSnapshot = () =>
	Boolean(
		window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
	);

const getReducedMotionServerSnapshot = () => false;

const SquishyHero = () => {
	const stageRef = useRef(null);
	const canvasRef = useRef(null);
	const engineRef = useRef(null);

	const prefersReducedMotion = useSyncExternalStore(
		subscribeReducedMotion,
		getReducedMotionSnapshot,
		getReducedMotionServerSnapshot
	);

	const [webglActive, setWebglActive] = useState(false);
	const [isDragging, setIsDragging] = useState(false);
	const [hasInteracted, setHasInteracted] = useState(false);

	useEffect(() => {
		const stageEl = stageRef.current;
		const canvas = canvasRef.current;
		if (!stageEl || !canvas || prefersReducedMotion) return undefined;

		const engine = createSquishyEngine({
			stageEl,
			canvas,
			faces: FACES,
			onReadyChange: setWebglActive,
			onDraggingChange: setIsDragging,
			onInteract: () => setHasInteracted(true),
		});
		if (!engine) return undefined;

		engineRef.current = engine;
		return () => {
			engine.destroy();
			engineRef.current = null;
		};
	}, [prefersReducedMotion]);

	const handleClick = useCallback(() => {
		engineRef.current?.boop({ fromClick: true });
	}, []);

	const handleKeyDown = useCallback((e) => {
		if (e.key === " " || e.key === "Enter") {
			e.preventDefault();
			engineRef.current?.boop();
		}
	}, []);

	return (
		<div className="squishy-hero">
			<div
				ref={stageRef}
				className={[
					"squishy-stage",
					webglActive ? "webgl-active is-interactive" : "",
					isDragging ? "is-dragging" : "",
				]
					.filter(Boolean)
					.join(" ")}
			>
				<img
					src={FACES.rest}
					alt={REST_ALT}
					aria-hidden={webglActive || undefined}
					className="squishy-fallback-img"
				/>
				<canvas
					ref={canvasRef}
					className="squishy-canvas"
					hidden={!webglActive}
					role={webglActive ? "button" : undefined}
					tabIndex={webglActive ? 0 : -1}
					aria-hidden={!webglActive || undefined}
					aria-label={
						webglActive
							? `${REST_ALT}. Click or drag to squish and bounce.`
							: undefined
					}
					onClick={handleClick}
					onKeyDown={handleKeyDown}
				/>
				{webglActive && (
					<div className="squishy-controls" aria-hidden="true">
						<span
							className={`squishy-hint ${
								hasInteracted ? "is-faded" : ""
							}`}
						>
							Play my face?
						</span>
					</div>
				)}
			</div>
		</div>
	);
};

export default SquishyHero;

