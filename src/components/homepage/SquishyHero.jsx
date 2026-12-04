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

// Reactive 奶龍 (Little Dragon) photo expressions for each interaction state
const DRAGON_FACES = {
	rest: withBase("albums/representative/dragon.webp"),
	hovered: withBase("albums/dragon/thumbs/18.webp"),
	held: withBase("albums/dragon/thumbs/19.webp"),
	pulledA: withBase("albums/dragon/thumbs/63.webp"),
	pulledB: withBase("albums/dragon/thumbs/25.webp"),
	pulledC: withBase("albums/dragon/thumbs/52.webp"),
	tappedA: withBase("albums/dragon/thumbs/53.webp"),
	tappedB: withBase("albums/dragon/thumbs/39.webp"),
	dazedA: withBase("albums/dragon/thumbs/38.webp"),
	dazedB: withBase("albums/dragon/thumbs/24.webp"),
	fedUp: withBase("albums/dragon/thumbs/17.webp"),
};

const REST_ALT =
	"Stanley's stress-relief plushie mascot Little Dragon (奶龍)";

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
			faces: DRAGON_FACES,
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
					src={DRAGON_FACES.rest}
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

