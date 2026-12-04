"use client";

import React, {
	useCallback,
	useEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import withBase from "../../shared/utils/asset";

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

const PULLED_POOL = ["pulledA", "pulledB", "pulledC"];
const TAPPED_POOL = ["tappedA", "tappedB"];
const DAZED_POOL = ["dazedA", "dazedB"];

const REST_ALT =
	"Stanley's stress-relief plushie mascot Little Dragon (奶龍)";

const SEGMENTS = 40;
const SIDE = SEGMENTS + 1;
const NODE_COUNT = SIDE * SIDE;
const VERTEX_STRIDE = 7;
const FIXED_DT = 1 / 120;
const MAX_FRAME_DT = 1 / 30;
const MAX_SUBSTEPS = 4;

// Soft elastic plushie wave physics (juicy bounce-back on release)
const K_RESTORE = 142.0;
const K_COUPLE = 610.0;
const C_DRAG = 6.2;
const C_VISC = 26.0;

const SIGMA_DRAG = 0.34;
const INV_2SIGMA2_DRAG = 1.0 / (2.0 * SIGMA_DRAG * SIGMA_DRAG);
const K_GRAB = 540.0;
const C_GRAB = 25.0;
const MAX_PULL = 0.44;
const MAX_NODE_DISP = 0.48;

const SIGMA_HOVER = 0.24;
const INV_2SIGMA2_HOVER = 1.0 / (2.0 * SIGMA_HOVER * SIGMA_HOVER);
const HOVER_GAIN = 22.0;

const SLEEP_ENERGY_EPS = 1.2e-6;
const QUIET_FRAMES_TO_SLEEP = 6;
const BORDER_RADIUS_CSS = 28.0;

const VERT_SRC = `
attribute vec2 aPos;
attribute vec2 aUv;
attribute vec3 aRelief;
varying vec2 vUv;
varying vec3 vRelief;
void main() {
	vUv = aUv;
	vRelief = aRelief;
	gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision mediump float;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uUvScaleA;
uniform vec2 uUvOffsetA;
uniform vec2 uUvScaleB;
uniform vec2 uUvOffsetB;
uniform float uMix;
uniform vec2 uResolution;
uniform float uRadius;
varying vec2 vUv;
varying vec3 vRelief;

float roundedRectSDF(vec2 p, vec2 halfSize, float radius) {
	vec2 q = abs(p) - halfSize + vec2(radius);
	return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

void main() {
	vec2 halfSize = uResolution * 0.5;
	vec2 p = gl_FragCoord.xy - halfSize;
	float sd = roundedRectSDF(p, halfSize, uRadius);
	float mask = 1.0 - smoothstep(-0.75, 0.75, sd);
	if (mask <= 0.001) discard;

	vec2 uvA = clamp(vUv * uUvScaleA + uUvOffsetA, 0.001, 0.999);
	vec2 uvB = clamp(vUv * uUvScaleB + uUvOffsetB, 0.001, 0.999);
	vec3 colA = texture2D(uTexA, uvA).rgb;
	vec3 colB = texture2D(uTexB, uvB).rgb;
	vec3 color = mix(colA, colB, uMix);

	vec2 grad = vRelief.xy;
	float strain = vRelief.z;
	vec3 N = normalize(vec3(-grad.x * 0.36, -grad.y * 0.36, 1.0));
	vec3 L = normalize(vec3(-0.42, 0.58, 0.70));
	vec3 V = vec3(0.0, 0.0, 1.0);
	vec3 H = normalize(L + V);

	float diffDelta = dot(N, L) - L.z;
	float reliefActivity = smoothstep(0.015, 0.24, length(grad));
	float spec = pow(max(dot(N, H), 0.0), 22.0) * reliefActivity * 0.16;
	float creaseShadow = clamp(-strain * 0.12, 0.0, 0.11);
	float stretchLift = clamp(strain * 0.05, 0.0, 0.04);

	color = color * (1.0 + diffDelta * 0.34 - creaseShadow + stretchLift) + vec3(spec);
	color = clamp(color, 0.0, 1.0);
	gl_FragColor = vec4(color * mask, mask);
}
`;

const compileShader = (gl, type, source) => {
	const shader = gl.createShader(type);
	if (!shader) return null;
	gl.shaderSource(shader, source);
	gl.compileShader(shader);
	if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
		gl.deleteShader(shader);
		return null;
	}
	return shader;
};

const createPlaceholderTexture = (gl) => {
	const tex = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, tex);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
	gl.texImage2D(
		gl.TEXTURE_2D,
		0,
		gl.RGBA,
		1,
		1,
		0,
		gl.RGBA,
		gl.UNSIGNED_BYTE,
		new Uint8Array([244, 244, 245, 255])
	);
	return tex;
};

const computeCoverTransform = (imgWidth, imgHeight) => {
	const imgAspect = imgWidth / Math.max(1, imgHeight);
	if (imgAspect > 1) {
		const scaleX = 1 / imgAspect;
		return { scaleX, scaleY: 1, offsetX: (1 - scaleX) * 0.5, offsetY: 0 };
	}
	const scaleY = imgAspect;
	return { scaleX: 1, scaleY, offsetX: 0, offsetY: (1 - scaleY) * 0.5 };
};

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

		const attrs = {
			alpha: true,
			antialias: true,
			depth: false,
			stencil: false,
			premultipliedAlpha: true,
			preserveDrawingBuffer: false,
			powerPreference: "high-performance",
		};
		const gl =
			canvas.getContext("webgl", attrs) ||
			canvas.getContext("experimental-webgl", attrs);
		if (!gl || gl.isContextLost()) return undefined;

		const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
		const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
		if (!vs || !fs) {
			if (vs) gl.deleteShader(vs);
			if (fs) gl.deleteShader(fs);
			return undefined;
		}

		const program = gl.createProgram();
		gl.attachShader(program, vs);
		gl.attachShader(program, fs);
		gl.linkProgram(program);
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			return undefined;
		}

		const indexCount = SEGMENTS * SEGMENTS * 6;
		const restX = new Float32Array(NODE_COUNT);
		const restY = new Float32Array(NODE_COUNT);
		const edgeWeight = new Float32Array(NODE_COUNT);
		const dispX = new Float32Array(NODE_COUNT);
		const dispY = new Float32Array(NODE_COUNT);
		const velX = new Float32Array(NODE_COUNT);
		const velY = new Float32Array(NODE_COUNT);
		const accX = new Float32Array(NODE_COUNT);
		const accY = new Float32Array(NODE_COUNT);
		const heightField = new Float32Array(NODE_COUNT);
		const strainField = new Float32Array(NODE_COUNT);
		const vertexData = new Float32Array(NODE_COUNT * VERTEX_STRIDE);
		const indices = new Uint16Array(indexCount);

		let idx = 0;
		for (let j = 0; j < SIDE; j++) {
			const v = j / SEGMENTS;
			const ry = 1.0 - v * 2.0;
			const edgeV = Math.min(j, SEGMENTS - j) / 4.0;
			const wV = edgeV >= 1.0 ? 1.0 : edgeV * edgeV * (3.0 - 2.0 * edgeV);
			for (let i = 0; i < SIDE; i++) {
				const u = i / SEGMENTS;
				const rx = u * 2.0 - 1.0;
				const edgeU = Math.min(i, SEGMENTS - i) / 4.0;
				const wU =
					edgeU >= 1.0 ? 1.0 : edgeU * edgeU * (3.0 - 2.0 * edgeU);

				restX[idx] = rx;
				restY[idx] = ry;
				edgeWeight[idx] =
					i === 0 || i === SEGMENTS || j === 0 || j === SEGMENTS
						? 0.0
						: wU * wV;

				const base = idx * VERTEX_STRIDE;
				vertexData[base] = rx;
				vertexData[base + 1] = ry;
				vertexData[base + 2] = u;
				vertexData[base + 3] = v;
				idx++;
			}
		}

		let ptr = 0;
		for (let row = 0; row < SEGMENTS; row++) {
			for (let col = 0; col < SEGMENTS; col++) {
				const a = row * SIDE + col;
				const b = a + 1;
				const c = a + SIDE;
				const d = c + 1;
				if (((row + col) & 1) === 0) {
					indices[ptr++] = a;
					indices[ptr++] = c;
					indices[ptr++] = b;
					indices[ptr++] = b;
					indices[ptr++] = c;
					indices[ptr++] = d;
				} else {
					indices[ptr++] = a;
					indices[ptr++] = c;
					indices[ptr++] = d;
					indices[ptr++] = a;
					indices[ptr++] = d;
					indices[ptr++] = b;
				}
			}
		}

		gl.useProgram(program);
		const loc = {
			aPos: gl.getAttribLocation(program, "aPos"),
			aUv: gl.getAttribLocation(program, "aUv"),
			aRelief: gl.getAttribLocation(program, "aRelief"),
			uTexA: gl.getUniformLocation(program, "uTexA"),
			uTexB: gl.getUniformLocation(program, "uTexB"),
			uUvScaleA: gl.getUniformLocation(program, "uUvScaleA"),
			uUvOffsetA: gl.getUniformLocation(program, "uUvOffsetA"),
			uUvScaleB: gl.getUniformLocation(program, "uUvScaleB"),
			uUvOffsetB: gl.getUniformLocation(program, "uUvOffsetB"),
			uMix: gl.getUniformLocation(program, "uMix"),
			uResolution: gl.getUniformLocation(program, "uResolution"),
			uRadius: gl.getUniformLocation(program, "uRadius"),
		};

		const vertexBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, vertexData, gl.DYNAMIC_DRAW);

		const indexBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

		const strideBytes = VERTEX_STRIDE * 4;
		gl.enableVertexAttribArray(loc.aPos);
		gl.vertexAttribPointer(loc.aPos, 2, gl.FLOAT, false, strideBytes, 0);
		gl.enableVertexAttribArray(loc.aUv);
		gl.vertexAttribPointer(loc.aUv, 2, gl.FLOAT, false, strideBytes, 8);
		gl.enableVertexAttribArray(loc.aRelief);
		gl.vertexAttribPointer(
			loc.aRelief,
			3,
			gl.FLOAT,
			false,
			strideBytes,
			16
		);

		gl.uniform1i(loc.uTexA, 0);
		gl.uniform1i(loc.uTexB, 1);
		gl.disable(gl.DEPTH_TEST);
		gl.clearColor(0, 0, 0, 0);

		// Multi-face texture cache for instant zero-jank GPU crossfades
		const faceTextures = new Map();
		const fallbackTex = {
			tex: createPlaceholderTexture(gl),
			scaleX: 1,
			scaleY: 1,
			offsetX: 0,
			offsetY: 0,
			loaded: false,
		};

		let fromKey = "rest";
		let toKey = "rest";
		let mixProgress = 1.0; // 0 = fromKey, 1 = toKey
		let fadeSpeed = 16.0;

		let destroyed = false;
		let canvasWidthPx = 370;
		let canvasHeightPx = 370;
		let currentDpr = 1;

		let tiltX = 0;
		let tiltY = 0;
		let tiltVx = 0;
		let tiltVy = 0;
		let targetTiltX = 0;
		let targetTiltY = 0;

		let rafId = null;
		let initRenderRafId = null;
		let lastTime = 0;
		let accumulator = 0;
		let lastEnergy = Infinity;
		let quietFrames = 0;
		let suppressClickUntil = 0;

		// Reaction state machine counters & timers
		let reactionTimer = 0;
		let streakResetTimer = 0;
		let interactionStreak = 0;
		let pulledCursor = 0;
		let tappedCursor = 0;
		let dazedCursor = 0;
		let triggeredPulledInDrag = false;
		let activeReactionLocked = false;

		const pointer = {
			activeId: null,
			dragging: false,
			grabX: 0,
			grabY: 0,
			curX: 0,
			curY: 0,
			prevX: 0,
			prevY: 0,
			hoverActive: false,
			hoverImpulseX: 0,
			hoverImpulseY: 0,
			movedDist: 0,
			maxStretch: 0,
			downTime: 0,
		};

		let touchHoldTimer = 0;
		let touchHoldLocked = false;
		let touchStartClientX = 0;
		let touchStartClientY = 0;
		let activeTouchId = null;

		const clearTouchHold = () => {
			if (touchHoldTimer) {
				window.clearTimeout(touchHoldTimer);
				touchHoldTimer = 0;
			}
			touchHoldLocked = false;
		};

		const clearReactionTimer = () => {
			if (reactionTimer) {
				window.clearTimeout(reactionTimer);
				reactionTimer = 0;
			}
			activeReactionLocked = false;
		};

		const getFaceSlot = (key) => {
			const entry = faceTextures.get(key);
			if (entry && entry.loaded) return entry;
			const restEntry = faceTextures.get("rest");
			if (restEntry && restEntry.loaded) return restEntry;
			return fallbackTex;
		};

		const switchFace = (nextKey, speed = 16.0) => {
			if (destroyed) return;
			const targetEntry = faceTextures.get(nextKey);
			const resolvedKey =
				targetEntry && targetEntry.loaded ? nextKey : "rest";
			if (resolvedKey === toKey && mixProgress >= 0.99) return;
			fromKey = mixProgress >= 0.5 ? toKey : fromKey;
			toKey = resolvedKey;
			mixProgress = 0.0;
			fadeSpeed = speed;
			wake();
		};

		const holdReaction = (faceKey, durationMs, speed = 18.0) => {
			clearReactionTimer();
			activeReactionLocked = true;
			switchFace(faceKey, speed);
			reactionTimer = window.setTimeout(() => {
				reactionTimer = 0;
				activeReactionLocked = false;
				if (!pointer.dragging) {
					switchFace(pointer.hoverActive ? "hovered" : "rest", 9.0);
				}
			}, durationMs);
		};

		const bumpStreak = () => {
			interactionStreak += 1;
			if (streakResetTimer) window.clearTimeout(streakResetTimer);
			streakResetTimer = window.setTimeout(() => {
				interactionStreak = 0;
				streakResetTimer = 0;
			}, 4800);
			return interactionStreak;
		};

		const clientToClip = (clientX, clientY) => {
			const rect = canvas.getBoundingClientRect();
			const nx = (clientX - rect.left) / Math.max(1, rect.width);
			const ny = (clientY - rect.top) / Math.max(1, rect.height);
			return { x: nx * 2.0 - 1.0, y: 1.0 - ny * 2.0 };
		};

		const renderOnce = () => {
			if (destroyed) return;
			const slotA = getFaceSlot(fromKey);
			const slotB = getFaceSlot(toKey);

			gl.useProgram(program);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, slotA.tex);
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, slotB.tex);
			gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertexData);
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

			gl.uniform2f(loc.uUvScaleA, slotA.scaleX, slotA.scaleY);
			gl.uniform2f(loc.uUvOffsetA, slotA.offsetX, slotA.offsetY);
			gl.uniform2f(loc.uUvScaleB, slotB.scaleX, slotB.scaleY);
			gl.uniform2f(loc.uUvOffsetB, slotB.offsetX, slotB.offsetY);
			gl.uniform1f(loc.uMix, mixProgress);
			gl.uniform2f(loc.uResolution, canvasWidthPx, canvasHeightPx);
			gl.uniform1f(loc.uRadius, BORDER_RADIUS_CSS * currentDpr);

			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
		};

		const resizeCanvas = () => {
			const rect = stageEl.getBoundingClientRect();
			const cssW = Math.max(1, Math.round(rect.width || 370));
			const cssH = Math.max(1, Math.round(rect.height || 370));
			currentDpr = Math.min(window.devicePixelRatio || 1, 2);
			canvasWidthPx = Math.round(cssW * currentDpr);
			canvasHeightPx = Math.round(cssH * currentDpr);
			if (
				canvas.width !== canvasWidthPx ||
				canvas.height !== canvasHeightPx
			) {
				canvas.width = canvasWidthPx;
				canvas.height = canvasHeightPx;
			}
			gl.viewport(0, 0, canvasWidthPx, canvasHeightPx);
			renderOnce();
		};

		const applyRadialPulse = (cx, cy, strength, sigma) => {
			const inv2s2 = 1.0 / (2.0 * sigma * sigma);
			for (let j = 1; j < SEGMENTS; j++) {
				const rowOff = j * SIDE;
				for (let i = 1; i < SEGMENTS; i++) {
					const n = rowOff + i;
					const dx = restX[n] - cx;
					const dy = restY[n] - cy;
					const d2 = dx * dx + dy * dy;
					const w = Math.exp(-d2 * inv2s2) * edgeWeight[n];
					if (w > 1e-4) {
						const len = Math.sqrt(d2) + 0.08;
						velX[n] += (dx / len) * strength * w;
						velY[n] += (dy / len) * strength * w;
					}
				}
			}
			wake();
		};

		const stepPhysicsSubstep = (dt) => {
			const dragging = pointer.dragging;
			let pullX = 0;
			let pullY = 0;
			let anchorX = 0;
			let anchorY = 0;

			if (dragging) {
				const rawDx = pointer.curX - pointer.grabX;
				const rawDy = pointer.curY - pointer.grabY;
				const rawLen = Math.sqrt(rawDx * rawDx + rawDy * rawDy);
				if (rawLen > 1e-6) {
					const effLen = MAX_PULL * Math.tanh(rawLen / MAX_PULL);
					const scale = effLen / rawLen;
					pullX = rawDx * scale;
					pullY = rawDy * scale;
				}
				anchorX = pointer.grabX + pullX * 0.45;
				anchorY = pointer.grabY + pullY * 0.45;
				targetTiltY = pullX * 14.0;
				targetTiltX = -pullY * 14.0;
			} else {
				targetTiltX = 0;
				targetTiltY = 0;
			}

			const tiltK = 160.0;
			const tiltC = 14.0;
			tiltVx += ((targetTiltX - tiltX) * tiltK - tiltVx * tiltC) * dt;
			tiltVy += ((targetTiltY - tiltY) * tiltK - tiltVy * tiltC) * dt;
			tiltX += tiltVx * dt;
			tiltY += tiltVy * dt;

			const hasHover =
				!dragging &&
				pointer.hoverActive &&
				pointer.hoverImpulseX * pointer.hoverImpulseX +
					pointer.hoverImpulseY * pointer.hoverImpulseY >
					1e-7;

			const invWeightSum = 1.0 / 5.4;
			for (let j = 1; j < SEGMENTS; j++) {
				const row = j * SIDE;
				const rowUp = row - SIDE;
				const rowDn = row + SIDE;
				for (let i = 1; i < SEGMENTS; i++) {
					const n = row + i;
					const dx = dispX[n];
					const dy = dispY[n];
					const vx = velX[n];
					const vy = velY[n];

					const avgDx =
						(dispX[n - 1] +
							dispX[n + 1] +
							dispX[rowUp + i] +
							dispX[rowDn + i] +
							0.35 *
								(dispX[rowUp + i - 1] +
									dispX[rowUp + i + 1] +
									dispX[rowDn + i - 1] +
									dispX[rowDn + i + 1])) *
						invWeightSum;
					const avgDy =
						(dispY[n - 1] +
							dispY[n + 1] +
							dispY[rowUp + i] +
							dispY[rowDn + i] +
							0.35 *
								(dispY[rowUp + i - 1] +
									dispY[rowUp + i + 1] +
									dispY[rowDn + i - 1] +
									dispY[rowDn + i + 1])) *
						invWeightSum;
					const avgVx =
						(velX[n - 1] +
							velX[n + 1] +
							velX[rowUp + i] +
							velX[rowDn + i] +
							0.35 *
								(velX[rowUp + i - 1] +
									velX[rowUp + i + 1] +
									velX[rowDn + i - 1] +
									velX[rowDn + i + 1])) *
						invWeightSum;
					const avgVy =
						(velY[n - 1] +
							velY[n + 1] +
							velY[rowUp + i] +
							velY[rowDn + i] +
							0.35 *
								(velY[rowUp + i - 1] +
									velY[rowUp + i + 1] +
									velY[rowDn + i - 1] +
									velY[rowDn + i + 1])) *
						invWeightSum;

					let fx =
						-K_RESTORE * dx +
						K_COUPLE * (avgDx - dx) -
						C_DRAG * vx +
						C_VISC * (avgVx - vx);
					let fy =
						-K_RESTORE * dy +
						K_COUPLE * (avgDy - dy) -
						C_DRAG * vy +
						C_VISC * (avgVy - vy);

					const ew = edgeWeight[n];
					if (dragging) {
						const rx = restX[n] - anchorX;
						const ry = restY[n] - anchorY;
						const w =
							Math.exp(-(rx * rx + ry * ry) * INV_2SIGMA2_DRAG) *
							ew;
						if (w > 1e-4) {
							fx += w * (K_GRAB * (pullX - dx) - C_GRAB * vx);
							fy += w * (K_GRAB * (pullY - dy) - C_GRAB * vy);
						}
					} else if (hasHover) {
						const hrx = restX[n] - pointer.curX;
						const hry = restY[n] - pointer.curY;
						const hw =
							Math.exp(
								-(hrx * hrx + hry * hry) * INV_2SIGMA2_HOVER
							) * ew;
						if (hw > 1e-4) {
							fx += hw * pointer.hoverImpulseX;
							fy += hw * pointer.hoverImpulseY;
						}
					}

					accX[n] = fx;
					accY[n] = fy;
				}
			}

			pointer.hoverImpulseX *= 0.65;
			pointer.hoverImpulseY *= 0.65;

			let energy =
				(tiltX * tiltX + tiltY * tiltY) * 1e-4 +
				(tiltVx * tiltVx + tiltVy * tiltVy) * 1e-6;

			for (let j = 1; j < SEGMENTS; j++) {
				const row = j * SIDE;
				for (let i = 1; i < SEGMENTS; i++) {
					const n = row + i;
					let nvx = velX[n] + accX[n] * dt;
					let nvy = velY[n] + accY[n] * dt;
					let ndx = dispX[n] + nvx * dt;
					let ndy = dispY[n] + nvy * dt;

					let mag2 = ndx * ndx + ndy * ndy;
					if (mag2 > MAX_NODE_DISP * MAX_NODE_DISP) {
						const clampScale = MAX_NODE_DISP / Math.sqrt(mag2);
						ndx *= clampScale;
						ndy *= clampScale;
						nvx *= 0.7;
						nvy *= 0.7;
						mag2 = MAX_NODE_DISP * MAX_NODE_DISP;
					}

					velX[n] = nvx;
					velY[n] = nvy;
					dispX[n] = ndx;
					dispY[n] = ndy;
					energy += mag2 + 0.06 * (nvx * nvx + nvy * nvy);
				}
			}

			return energy;
		};

		const updateVertexBuffer = () => {
			const inv2h = SEGMENTS * 0.25;
			for (let j = 1; j < SEGMENTS; j++) {
				const row = j * SIDE;
				const rowUp = row - SIDE;
				const rowDn = row + SIDE;
				for (let i = 1; i < SEGMENTS; i++) {
					const n = row + i;
					const duxDx = (dispX[n + 1] - dispX[n - 1]) * inv2h;
					const duyDy = (dispY[rowUp + i] - dispY[rowDn + i]) * inv2h;
					const div = duxDx + duyDy;
					strainField[n] = div;
					const dispMag = Math.sqrt(
						dispX[n] * dispX[n] + dispY[n] * dispY[n]
					);
					heightField[n] = -0.3 * div + 0.52 * dispMag;
				}
			}

			for (let j = 1; j < SEGMENTS; j++) {
				const row = j * SIDE;
				const rowUp = row - SIDE;
				const rowDn = row + SIDE;
				for (let i = 1; i < SEGMENTS; i++) {
					const n = row + i;
					const base = n * VERTEX_STRIDE;
					vertexData[base] = restX[n] + dispX[n];
					vertexData[base + 1] = restY[n] + dispY[n];
					vertexData[base + 4] =
						(heightField[n + 1] - heightField[n - 1]) * inv2h;
					vertexData[base + 5] =
						(heightField[rowUp + i] - heightField[rowDn + i]) *
						inv2h;
					vertexData[base + 6] = strainField[n];
				}
			}
		};

		const tick = (now) => {
			rafId = null;
			if (destroyed || document.hidden) return;

			let rawDt = (now - lastTime) * 0.001;
			lastTime = now;
			if (rawDt < 0) rawDt = 0;
			if (rawDt > MAX_FRAME_DT) rawDt = MAX_FRAME_DT;

			let isCrossfading = false;
			let crossfadeChanged = false;
			if (mixProgress < 0.998) {
				mixProgress = Math.min(
					1.0,
					mixProgress +
						(1.0 - mixProgress) * (1.0 - Math.exp(-rawDt * fadeSpeed))
				);
				isCrossfading = true;
				crossfadeChanged = true;
			} else if (mixProgress < 1.0 || fromKey !== toKey) {
				mixProgress = 1.0;
				fromKey = toKey;
				crossfadeChanged = true;
			}

			accumulator += rawDt;
			let substeps = 0;
			while (accumulator >= FIXED_DT && substeps < MAX_SUBSTEPS) {
				lastEnergy = stepPhysicsSubstep(FIXED_DT);
				accumulator -= FIXED_DT;
				substeps++;
			}
			if (substeps === MAX_SUBSTEPS && accumulator > FIXED_DT) {
				accumulator = 0;
			}

			if (substeps > 0) {
				stageEl.style.transform =
					Math.abs(tiltX) > 0.02 || Math.abs(tiltY) > 0.02
						? `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
						: "";
				updateVertexBuffer();
			}
			if (substeps > 0 || crossfadeChanged) {
				renderOnce();
			}

			if (
				!pointer.dragging &&
				!isCrossfading &&
				lastEnergy < SLEEP_ENERGY_EPS
			) {
				if (substeps > 0) {
					quietFrames++;
				}
				if (quietFrames >= QUIET_FRAMES_TO_SLEEP) {
					stageEl.style.transform = "";
					return;
				}
			} else {
				quietFrames = 0;
			}

			rafId = window.requestAnimationFrame(tick);
		};

		function wake() {
			if (destroyed) return;
			quietFrames = 0;
			lastEnergy = Infinity;
			if (rafId === null) {
				lastTime = performance.now();
				accumulator = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		}

		// Load resting face first; defer reaction faces until first interaction/focus
		const loadFace = (key, src) => {
			if (destroyed) return;
			const tex = createPlaceholderTexture(gl);
			const entry = {
				tex,
				scaleX: 1,
				scaleY: 1,
				offsetX: 0,
				offsetY: 0,
				loaded: false,
			};
			faceTextures.set(key, entry);

			const img = new window.Image();
			img.decoding = "async";
			img.onload = () => {
				if (destroyed || gl.isContextLost()) return;
				const cover = computeCoverTransform(
					img.naturalWidth || img.width,
					img.naturalHeight || img.height
				);
				entry.scaleX = cover.scaleX;
				entry.scaleY = cover.scaleY;
				entry.offsetX = cover.offsetX;
				entry.offsetY = cover.offsetY;
				gl.activeTexture(gl.TEXTURE0);
				gl.bindTexture(gl.TEXTURE_2D, tex);
				gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
				gl.texImage2D(
					gl.TEXTURE_2D,
					0,
					gl.RGBA,
					gl.RGBA,
					gl.UNSIGNED_BYTE,
					img
				);
				entry.loaded = true;
				if (key === "rest") {
					setWebglActive(true);
					renderOnce();
					initRenderRafId = window.requestAnimationFrame(() => {
						initRenderRafId = null;
						if (!destroyed && !gl.isContextLost()) {
							renderOnce();
						}
					});
				} else if (
					key === "hovered" &&
					pointer.hoverActive &&
					!pointer.dragging &&
					!activeReactionLocked &&
					toKey === "rest"
				) {
					switchFace("hovered", 12.0);
				}
			};
			img.src = src;
		};

		let reactionsLoaded = false;
		const ensureReactionsLoaded = () => {
			if (destroyed || reactionsLoaded) return;
			reactionsLoaded = true;
			for (const [key, src] of Object.entries(DRAGON_FACES)) {
				if (key !== "rest") loadFace(key, src);
			}
		};

		loadFace("rest", DRAGON_FACES.rest);

		const onPointerEnter = () => {
			ensureReactionsLoaded();
		};

		const onFocus = () => {
			ensureReactionsLoaded();
		};

		const onPointerDown = (e) => {
			if (destroyed) return;
			if (e.pointerType === "mouse" && e.button !== 0) return;
			if (pointer.dragging) return;
			ensureReactionsLoaded();
			const pt = clientToClip(e.clientX, e.clientY);
			clearReactionTimer();

			pointer.activeId = e.pointerId;
			pointer.dragging = true;
			pointer.grabX = pt.x;
			pointer.grabY = pt.y;
			pointer.curX = pt.x;
			pointer.curY = pt.y;
			pointer.prevX = pt.x;
			pointer.prevY = pt.y;
			pointer.movedDist = 0;
			pointer.maxStretch = 0;
			pointer.downTime = performance.now();
			triggeredPulledInDrag = false;

			setIsDragging(true);
			setHasInteracted(true);
			switchFace("held", 22.0);

			if (e.pointerType === "touch") {
				touchStartClientX = e.clientX;
				touchStartClientY = e.clientY;
				activeTouchId = null;
				clearTouchHold();
				touchHoldTimer = window.setTimeout(() => {
					touchHoldLocked = true;
				}, 140);
			}

			try {
				canvas.setPointerCapture(e.pointerId);
			} catch {
				// ignore
			}
			wake();
		};

		const onPointerMove = (e) => {
			if (destroyed) return;
			const pt = clientToClip(e.clientX, e.clientY);
			if (pointer.dragging && e.pointerId === pointer.activeId) {
				const dmx = pt.x - pointer.curX;
				const dmy = pt.y - pointer.curY;
				pointer.movedDist += Math.sqrt(dmx * dmx + dmy * dmy);
				pointer.prevX = pointer.curX;
				pointer.prevY = pointer.curY;
				pointer.curX = pt.x;
				pointer.curY = pt.y;

				const stretch = Math.hypot(
					pt.x - pointer.grabX,
					pt.y - pointer.grabY
				);
				if (stretch > pointer.maxStretch) pointer.maxStretch = stretch;

				// Switch to dramatic pulled 奶龍 once stretched past threshold
				if (!triggeredPulledInDrag && stretch > 0.22) {
					triggeredPulledInDrag = true;
					const pulledKey =
						PULLED_POOL[pulledCursor % PULLED_POOL.length];
					pulledCursor += 1;
					switchFace(pulledKey, 18.0);
				}

				wake();
			} else if (e.pointerType !== "touch") {
				const hdx = pt.x - pointer.curX;
				const hdy = pt.y - pointer.curY;
				pointer.curX = pt.x;
				pointer.curY = pt.y;
				if (pointer.hoverActive) {
					pointer.hoverImpulseX = Math.max(
						-2.6,
						Math.min(2.6, hdx * HOVER_GAIN)
					);
					pointer.hoverImpulseY = Math.max(
						-2.6,
						Math.min(2.6, hdy * HOVER_GAIN)
					);
					if (Math.abs(hdx) + Math.abs(hdy) > 1e-4) {
						wake();
					}
				} else {
					ensureReactionsLoaded();
					pointer.hoverActive = true;
					if (!activeReactionLocked) {
						switchFace("hovered", 12.0);
					}
				}
			}
		};

		const endDrag = (e, cancelled = false) => {
			if (destroyed || !pointer.dragging || e.pointerId !== pointer.activeId) {
				return;
			}
			clearTouchHold();
			activeTouchId = null;
			suppressClickUntil = performance.now() + 400;
			const elapsed = performance.now() - pointer.downTime;
			const wasClick =
				!cancelled && pointer.movedDist < 0.06 && elapsed < 320;
			const wasBigPull = !cancelled && pointer.maxStretch > 0.22;
			const clickX = pointer.curX;
			const clickY = pointer.curY;

			pointer.dragging = false;
			pointer.activeId = null;
			setIsDragging(false);

			try {
				if (canvas.hasPointerCapture(e.pointerId)) {
					canvas.releasePointerCapture(e.pointerId);
				}
			} catch {
				// ignore
			}

			if (cancelled) {
				switchFace(pointer.hoverActive ? "hovered" : "rest", 10.0);
				wake();
				return;
			}

			const streak = bumpStreak();

			if (wasClick) {
				applyRadialPulse(clickX, clickY, 2.9, 0.34);
				if (streak >= 4 && streak % 4 === 0) {
					holdReaction("fedUp", 2000, 18.0);
				} else {
					const tapKey =
						TAPPED_POOL[tappedCursor % TAPPED_POOL.length];
					tappedCursor += 1;
					holdReaction(tapKey, 1050, 22.0);
				}
			} else if (wasBigPull) {
				if (streak >= 4 && streak % 4 === 0) {
					holdReaction("fedUp", 2200, 16.0);
				} else {
					const dazedKey =
						DAZED_POOL[dazedCursor % DAZED_POOL.length];
					dazedCursor += 1;
					holdReaction(dazedKey, 1450, 14.0);
				}
				wake();
			} else {
				switchFace(pointer.hoverActive ? "hovered" : "rest", 12.0);
				wake();
			}
		};

		const onPointerUp = (e) => endDrag(e, false);
		const onPointerCancel = (e) => endDrag(e, true);
		const onPointerLeave = () => {
			if (destroyed) return;
			pointer.hoverActive = false;
			if (!pointer.dragging && !activeReactionLocked) {
				switchFace("rest", 9.0);
			}
		};

		const onTouchStart = (e) => {
			if (destroyed || !pointer.dragging || activeTouchId !== null) {
				return;
			}
			const first = e.changedTouches?.[0];
			if (first) {
				activeTouchId = first.identifier;
			}
		};

		const onTouchMove = (e) => {
			if (
				destroyed ||
				!pointer.dragging ||
				pointer.activeId === null ||
				!e.touches.length
			) {
				return;
			}
			if (e.pointerId !== undefined && e.pointerId !== pointer.activeId) {
				return;
			}
			const touches = Array.from(e.touches);
			const activeTouch =
				activeTouchId !== null
					? touches.find((touch) => touch.identifier === activeTouchId)
					: touches[0];
			if (!activeTouch) return;

			const dx = Math.abs(activeTouch.clientX - touchStartClientX);
			const dy = Math.abs(activeTouch.clientY - touchStartClientY);
			if (touchHoldLocked || dx > dy * 1.1) {
				e.preventDefault();
			} else if (dy > 14 && !touchHoldLocked) {
				const isActiveTouchMoving =
					activeTouchId === null ||
					Array.from(e.changedTouches || []).some(
						(touch) => touch.identifier === activeTouchId
					);
				if (isActiveTouchMoving) {
					clearTouchHold();
				}
			}
		};

		const onContextLost = (e) => {
			e.preventDefault();
			destroyed = true;
			clearTouchHold();
			activeTouchId = null;
			clearReactionTimer();
			if (streakResetTimer) {
				window.clearTimeout(streakResetTimer);
				streakResetTimer = 0;
			}
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
			if (initRenderRafId !== null) {
				window.cancelAnimationFrame(initRenderRafId);
				initRenderRafId = null;
			}
			pointer.dragging = false;
			pointer.activeId = null;
			pointer.hoverActive = false;
			stageEl.style.transform = "";
			engineRef.current = null;
			setIsDragging(false);
			setWebglActive(false);
		};

		canvas.addEventListener("pointerenter", onPointerEnter);
		canvas.addEventListener("pointerdown", onPointerDown);
		canvas.addEventListener("pointermove", onPointerMove);
		canvas.addEventListener("pointerup", onPointerUp);
		canvas.addEventListener("pointercancel", onPointerCancel);
		canvas.addEventListener("pointerleave", onPointerLeave);
		canvas.addEventListener("touchstart", onTouchStart, { passive: true });
		canvas.addEventListener("touchmove", onTouchMove, { passive: false });
		canvas.addEventListener("focus", onFocus);
		canvas.addEventListener("webglcontextlost", onContextLost);

		const resizeObserver =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(() => {
						if (!destroyed) resizeCanvas();
					})
				: null;
		resizeObserver?.observe(stageEl);
		resizeCanvas();

		const boop = () => {
			if (destroyed) return;
			ensureReactionsLoaded();
			applyRadialPulse(0, 0, 2.8, 0.36);
			const tapKey = TAPPED_POOL[tappedCursor % TAPPED_POOL.length];
			tappedCursor += 1;
			holdReaction(tapKey, 1050, 22.0);
		};

		engineRef.current = {
			boop,
			handleClick: () => {
				if (destroyed) return;
				if (performance.now() < suppressClickUntil) {
					suppressClickUntil = 0;
					return;
				}
				setHasInteracted(true);
				boop();
			},
		};

		return () => {
			destroyed = true;
			clearTouchHold();
			activeTouchId = null;
			clearReactionTimer();
			if (streakResetTimer) {
				window.clearTimeout(streakResetTimer);
				streakResetTimer = 0;
			}
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
			if (initRenderRafId !== null) {
				window.cancelAnimationFrame(initRenderRafId);
				initRenderRafId = null;
			}
			resizeObserver?.disconnect();
			canvas.removeEventListener("pointerenter", onPointerEnter);
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", onPointerUp);
			canvas.removeEventListener("pointercancel", onPointerCancel);
			canvas.removeEventListener("pointerleave", onPointerLeave);
			canvas.removeEventListener("touchstart", onTouchStart);
			canvas.removeEventListener("touchmove", onTouchMove);
			canvas.removeEventListener("focus", onFocus);
			canvas.removeEventListener("webglcontextlost", onContextLost);
			if (!gl.isContextLost()) {
				faceTextures.forEach((entry) => {
					if (entry.tex) gl.deleteTexture(entry.tex);
				});
				if (fallbackTex.tex) gl.deleteTexture(fallbackTex.tex);
				if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
				if (indexBuffer) gl.deleteBuffer(indexBuffer);
				if (program) gl.deleteProgram(program);
			}
			faceTextures.clear();
			stageEl.style.transform = "";
			engineRef.current = null;
			setIsDragging(false);
			setWebglActive(false);
		};
	}, [prefersReducedMotion]);

	const handleClick = useCallback(() => {
		engineRef.current?.handleClick();
	}, []);

	const handleKeyDown = useCallback((e) => {
		if (e.key === " " || e.key === "Enter") {
			e.preventDefault();
			setHasInteracted(true);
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
			</div>

			{webglActive && (
				<div className="squishy-controls">
					<span
						className={`squishy-hint ${
							hasInteracted ? "is-faded" : ""
						}`}
					>
						Click or drag to squish
					</span>
				</div>
			)}
		</div>
	);
};

export default SquishyHero;

