import {
	computeCoverTransform,
	createPlaceholderTexture,
	createShaderProgram,
	uploadTextureImage,
} from "./squishyShaders";

// Which face each interaction state shows ("rest" covers idle and hover)
const HELD_FACE = "shocked";
const TAPPED_FACE = "daze";
const LET_GO_FACE = "daze";
const FED_UP_FACE = "shocked";

const SEGMENTS = 64;
const SIDE = SEGMENTS + 1;
const NODE_COUNT = SIDE * SIDE;
const EDGE_FADE_CELLS = SEGMENTS / 20;
const VERTEX_STRIDE = 7;
const FIXED_DT = 1 / 120;
const MAX_FRAME_DT = 1 / 30;
const MAX_SUBSTEPS = 4;

// Soft elastic plushie wave physics (juicy bounce-back on release)
const K_RESTORE = 142.0;
const K_COUPLE = 1560.0;
const C_DRAG = 6.2;
const C_VISC = 66.0;

// A pull draws out a narrow point at the grabbed spot and holds the rest still.
// Lengths are in clip units (the picture is 2 wide).
const K_GRAB = 1800.0;
const C_GRAB = 40.0;
const PULL_WIDTH = 0.117;
const PULL_TRAIL = 0.18;
const PULL_LEAD_MIN = 0.108;
const PULL_LEAD_GAIN = 1.2; // above 1, so the skin ahead of the point never folds over
const MAX_PULL = 0.45;
const MAX_NODE_DISP = 0.5;

const SIGMA_HOVER = 0.215;
const INV_2SIGMA2_HOVER = 1.0 / (2.0 * SIGMA_HOVER * SIGMA_HOVER);
const HOVER_GAIN = 22.0;

const SLEEP_ENERGY_EPS = 1.2e-6;
const QUIET_FRAMES_TO_SLEEP = 6;
const MAX_DPR = 3;
// Room around the picture for a pulled point; matches the inset of .squishy-canvas
const CANVAS_MARGIN = 0.16;
const CANVAS_SCALE = 1 + 2 * CANVAS_MARGIN;

const WEBGL_CONTEXT_ATTRS = {
	alpha: true,
	antialias: true,
	depth: false,
	stencil: false,
	premultipliedAlpha: true,
	preserveDrawingBuffer: false,
	powerPreference: "high-performance",
};

// The neck, shirt, and shoulders never move: 1 on the face, fading to 0 along the jaw line
// (u and v run from 0 to 1 across and down the picture)
const JAW_CHIN_V = 0.755;
const JAW_SIDE_RISE = 0.112;
const JAW_HALF_WIDTH = 0.144;
const JAW_FADE = 0.16;

const faceWeight = (u, v) => {
	const side = Math.min(1, Math.abs(u - 0.5) / JAW_HALF_WIDTH);
	const jawV = JAW_CHIN_V - JAW_SIDE_RISE * side * side;
	const t = Math.max(0, Math.min(1, (jawV + 0.02 - v) / JAW_FADE));
	return t * t * (3.0 - 2.0 * t);
};

const createMeshBuffers = () => {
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
		const edgeV = Math.min(j, SEGMENTS - j) / EDGE_FADE_CELLS;
		const wV = edgeV >= 1.0 ? 1.0 : edgeV * edgeV * (3.0 - 2.0 * edgeV);
		for (let i = 0; i < SIDE; i++) {
			const u = i / SEGMENTS;
			const rx = u * 2.0 - 1.0;
			const edgeU = Math.min(i, SEGMENTS - i) / EDGE_FADE_CELLS;
			const wU = edgeU >= 1.0 ? 1.0 : edgeU * edgeU * (3.0 - 2.0 * edgeU);

			restX[idx] = rx;
			restY[idx] = ry;
			edgeWeight[idx] =
				i === 0 || i === SEGMENTS || j === 0 || j === SEGMENTS
					? 0.0
					: wU * wV * faceWeight(u, v);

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

	return {
		indexCount,
		restX,
		restY,
		edgeWeight,
		dispX,
		dispY,
		velX,
		velY,
		accX,
		accY,
		heightField,
		strainField,
		vertexData,
		indices,
	};
};

export const createSquishyEngine = ({
	stageEl,
	canvas,
	faces,
	onReadyChange,
	onDraggingChange,
	onInteract,
}) => {
	const gl =
		canvas.getContext("webgl", WEBGL_CONTEXT_ATTRS) ||
		canvas.getContext("experimental-webgl", WEBGL_CONTEXT_ATTRS);
	if (!gl || gl.isContextLost()) return null;

	const program = createShaderProgram(gl);
	if (!program) return null;

	const mesh = createMeshBuffers();
	const {
		indexCount,
		restX,
		restY,
		edgeWeight,
		dispX,
		dispY,
		velX,
		velY,
		accX,
		accY,
		heightField,
		strainField,
		vertexData,
		indices,
	} = mesh;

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
		uCanvasScale: gl.getUniformLocation(program, "uCanvasScale"),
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
	gl.vertexAttribPointer(loc.aRelief, 3, gl.FLOAT, false, strideBytes, 16);

	gl.uniform1i(loc.uTexA, 0);
	gl.uniform1i(loc.uTexB, 1);
	gl.uniform1f(loc.uCanvasScale, CANVAS_SCALE);
	gl.disable(gl.DEPTH_TEST);
	gl.enable(gl.BLEND);
	gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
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
	let wantedKey = "rest"; // toKey stays at "rest" while this face is loading
	let mixProgress = 1.0; // 0 = fromKey, 1 = toKey
	let fadeSpeed = 16.0;

	let destroyed = false;
	let glDisposed = false;
	let canvasWidthPx = 370;
	let canvasHeightPx = 370;
	let currentDpr = 1;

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

	const stopLoopsAndTimers = () => {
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
		wantedKey = nextKey;
		const targetEntry = faceTextures.get(nextKey);
		const resolvedKey =
			targetEntry && targetEntry.loaded ? nextKey : "rest";
		if (resolvedKey === toKey) return;
		if (resolvedKey === fromKey) {
			// Reverse a running fade from where it is
			fromKey = toKey;
			mixProgress = 1.0 - mixProgress;
		} else {
			fromKey = mixProgress >= 0.5 ? toKey : fromKey;
			mixProgress = 0.0;
		}
		toKey = resolvedKey;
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
				switchFace("rest", 9.0);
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
		const rect = stageEl.getBoundingClientRect();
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

		gl.clear(gl.COLOR_BUFFER_BIT);
		gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_SHORT, 0);
	};

	const resizeCanvas = () => {
		const rect = stageEl.getBoundingClientRect();
		const cssW = Math.max(1, Math.round(rect.width || 370));
		const cssH = Math.max(1, Math.round(rect.height || 370));
		currentDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
		canvasWidthPx = Math.round(cssW * CANVAS_SCALE * currentDpr);
		canvasHeightPx = Math.round(cssH * CANVAS_SCALE * currentDpr);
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
		let dirX = 1;
		let dirY = 0;
		let invLead = 0;

		if (dragging) {
			const rawDx = pointer.curX - pointer.grabX;
			const rawDy = pointer.curY - pointer.grabY;
			const rawLen = Math.sqrt(rawDx * rawDx + rawDy * rawDy);
			if (rawLen > 1e-6) {
				const effLen = MAX_PULL * Math.tanh(rawLen / MAX_PULL);
				const scale = effLen / rawLen;
				pullX = rawDx * scale;
				pullY = rawDy * scale;
				dirX = rawDx / rawLen;
				dirY = rawDy / rawLen;
				invLead = 1.0 / (PULL_LEAD_MIN + effLen * PULL_LEAD_GAIN);
			}
		}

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
				if (edgeWeight[n] === 0) continue;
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
					const rx = restX[n] - pointer.grabX;
					const ry = restY[n] - pointer.grabY;
					const along = rx * dirX + ry * dirY;
					const across = (ry * dirX - rx * dirY) / PULL_WIDTH;
					const reach =
						along > 0 ? along * invLead : along / PULL_TRAIL;
					const w =
						Math.exp(-Math.sqrt(reach * reach + across * across)) *
						ew;
					fx += K_GRAB * (pullX * w - dx) - C_GRAB * vx;
					fy += K_GRAB * (pullY * w - dy) - C_GRAB * vy;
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

		let energy = 0;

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
					(heightField[rowUp + i] - heightField[rowDn + i]) * inv2h;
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
			uploadTextureImage(gl, tex, img);
			entry.loaded = true;
			if (key === "rest") {
				onReadyChange?.(true);
				renderOnce();
				initRenderRafId = window.requestAnimationFrame(() => {
					initRenderRafId = null;
					if (!destroyed && !gl.isContextLost()) {
						renderOnce();
					}
				});
			} else if (key === wantedKey) {
				switchFace(key, 22.0);
			}
		};
		img.src = src;
	};

	let reactionsLoaded = false;
	const ensureReactionsLoaded = () => {
		if (destroyed || reactionsLoaded) return;
		reactionsLoaded = true;
		for (const [key, src] of Object.entries(faces)) {
			if (key !== "rest") loadFace(key, src);
		}
	};

	loadFace("rest", faces.rest);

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

		onDraggingChange?.(true);
		onInteract?.();
		switchFace(HELD_FACE, 22.0);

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
			stageEl.setPointerCapture(e.pointerId);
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
		onDraggingChange?.(false);

		try {
			if (stageEl.hasPointerCapture(e.pointerId)) {
				stageEl.releasePointerCapture(e.pointerId);
			}
		} catch {
			// ignore
		}

		if (cancelled) {
			switchFace("rest", 10.0);
			wake();
			return;
		}

		const streak = bumpStreak();

		if (wasClick) {
			applyRadialPulse(clickX, clickY, 2.9, 0.34);
			if (streak >= 4 && streak % 4 === 0) {
				holdReaction(FED_UP_FACE, 2000, 18.0);
			} else {
				holdReaction(TAPPED_FACE, 1050, 22.0);
			}
		} else if (wasBigPull) {
			if (streak >= 4 && streak % 4 === 0) {
				holdReaction(FED_UP_FACE, 2200, 16.0);
			} else {
				holdReaction(LET_GO_FACE, 1450, 14.0);
			}
			wake();
		} else {
			switchFace("rest", 12.0);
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
		stopLoopsAndTimers();
		pointer.dragging = false;
		pointer.activeId = null;
		pointer.hoverActive = false;
		onDraggingChange?.(false);
		onReadyChange?.(false);
	};

	stageEl.addEventListener("pointerenter", onPointerEnter);
	stageEl.addEventListener("pointerdown", onPointerDown);
	stageEl.addEventListener("pointermove", onPointerMove);
	stageEl.addEventListener("pointerup", onPointerUp);
	stageEl.addEventListener("pointercancel", onPointerCancel);
	stageEl.addEventListener("pointerleave", onPointerLeave);
	stageEl.addEventListener("touchstart", onTouchStart, { passive: true });
	stageEl.addEventListener("touchmove", onTouchMove, { passive: false });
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

	const boop = ({ fromClick = false } = {}) => {
		if (destroyed) return;
		if (fromClick && performance.now() < suppressClickUntil) {
			suppressClickUntil = 0;
			return;
		}
		onInteract?.();
		ensureReactionsLoaded();
		applyRadialPulse(0, 0, 2.8, 0.36);
		holdReaction(TAPPED_FACE, 1050, 22.0);
	};

	const destroy = () => {
		destroyed = true;
		stopLoopsAndTimers();
		resizeObserver?.disconnect();
		stageEl.removeEventListener("pointerenter", onPointerEnter);
		stageEl.removeEventListener("pointerdown", onPointerDown);
		stageEl.removeEventListener("pointermove", onPointerMove);
		stageEl.removeEventListener("pointerup", onPointerUp);
		stageEl.removeEventListener("pointercancel", onPointerCancel);
		stageEl.removeEventListener("pointerleave", onPointerLeave);
		stageEl.removeEventListener("touchstart", onTouchStart);
		stageEl.removeEventListener("touchmove", onTouchMove);
		canvas.removeEventListener("focus", onFocus);
		canvas.removeEventListener("webglcontextlost", onContextLost);
		if (!glDisposed && !gl.isContextLost()) {
			glDisposed = true;
			faceTextures.forEach((entry) => {
				if (entry.tex) gl.deleteTexture(entry.tex);
			});
			if (fallbackTex.tex) gl.deleteTexture(fallbackTex.tex);
			if (vertexBuffer) gl.deleteBuffer(vertexBuffer);
			if (indexBuffer) gl.deleteBuffer(indexBuffer);
			if (program) gl.deleteProgram(program);
		}
		faceTextures.clear();
		onDraggingChange?.(false);
		onReadyChange?.(false);
	};

	return { boop, destroy };
};
