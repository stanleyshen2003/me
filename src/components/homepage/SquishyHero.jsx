"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import withBase from "../../shared/utils/asset";

import "./styles/squishyHero.css";

const PORTRAITS = [
	{
		key: "dragon",
		label: "奶龍",
		src: withBase("albums/representative/dragon.webp"),
		alt: "Stanley's stress-relief plushie mascot Little Dragon (奶龍) in the snow",
	},
	{
		key: "stanley",
		label: "Stanley",
		src: withBase("homepage.webp"),
		alt: "Stanley Shen studying",
	},
];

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

const computeCoverTransform = (imgWidth, imgHeight, slot) => {
	const imgAspect = imgWidth / Math.max(1, imgHeight);
	if (imgAspect > 1) {
		slot.scaleX = 1 / imgAspect;
		slot.scaleY = 1;
		slot.offsetX = (1 - slot.scaleX) * 0.5;
		slot.offsetY = 0;
	} else {
		slot.scaleX = 1;
		slot.scaleY = imgAspect;
		slot.offsetX = 0;
		slot.offsetY = (1 - slot.scaleY) * 0.5;
	}
};

const SquishyHero = () => {
	const stageRef = useRef(null);
	const canvasRef = useRef(null);
	const engineRef = useRef(null);

	const [activeKey, setActiveKey] = useState("dragon");
	const [webglActive, setWebglActive] = useState(false);
	const [isDragging, setIsDragging] = useState(false);
	const [hasInteracted, setHasInteracted] = useState(false);

	const activePortrait =
		PORTRAITS.find((p) => p.key === activeKey) ?? PORTRAITS[0];

	useEffect(() => {
		const stageEl = stageRef.current;
		const canvas = canvasRef.current;
		if (!stageEl || !canvas) return undefined;

		const reducedMotionQuery = window.matchMedia?.(
			"(prefers-reduced-motion: reduce)"
		);
		if (reducedMotionQuery?.matches) {
			return undefined;
		}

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
		if (!gl) return undefined;

		const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
		const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
		if (!vs || !fs) return undefined;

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

		const textures = {
			stanley: {
				tex: createPlaceholderTexture(gl),
				scaleX: 1,
				scaleY: 1,
				offsetX: 0,
				offsetY: 0,
				loaded: false,
			},
			dragon: {
				tex: createPlaceholderTexture(gl),
				scaleX: 1,
				scaleY: 1,
				offsetX: 0,
				offsetY: 0,
				loaded: false,
			},
		};

		gl.activeTexture(gl.TEXTURE0);
		gl.bindTexture(gl.TEXTURE_2D, textures.stanley.tex);
		gl.uniform1i(loc.uTexA, 0);

		gl.activeTexture(gl.TEXTURE1);
		gl.bindTexture(gl.TEXTURE_2D, textures.dragon.tex);
		gl.uniform1i(loc.uTexB, 1);

		gl.disable(gl.DEPTH_TEST);
		gl.clearColor(0, 0, 0, 0);

		let destroyed = false;
		let canvasWidthPx = 370;
		let canvasHeightPx = 370;
		let currentDpr = 1;
		let mixCurrent = 1.0;
		let mixTarget = 1.0;

		// Subtle 3D tilt spring (rotX, rotY in deg)
		let tiltX = 0;
		let tiltY = 0;
		let tiltVx = 0;
		let tiltVy = 0;
		let targetTiltX = 0;
		let targetTiltY = 0;

		let rafId = null;
		let lastTime = 0;
		let accumulator = 0;
		let quietFrames = 0;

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
			downTime: 0,
		};

		let touchHoldTimer = 0;
		let touchHoldLocked = false;
		let touchStartClientX = 0;
		let touchStartClientY = 0;

		const clearTouchHold = () => {
			if (touchHoldTimer) {
				window.clearTimeout(touchHoldTimer);
				touchHoldTimer = 0;
			}
			touchHoldLocked = false;
		};

		const clientToClip = (clientX, clientY) => {
			const rect = canvas.getBoundingClientRect();
			const nx = (clientX - rect.left) / Math.max(1, rect.width);
			const ny = (clientY - rect.top) / Math.max(1, rect.height);
			return { x: nx * 2.0 - 1.0, y: 1.0 - ny * 2.0 };
		};

		const renderOnce = () => {
			if (destroyed) return;
			gl.useProgram(program);
			gl.activeTexture(gl.TEXTURE0);
			gl.bindTexture(gl.TEXTURE_2D, textures.stanley.tex);
			gl.activeTexture(gl.TEXTURE1);
			gl.bindTexture(gl.TEXTURE_2D, textures.dragon.tex);
			gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
			gl.bufferSubData(gl.ARRAY_BUFFER, 0, vertexData);
			gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);

			gl.uniform2f(
				loc.uUvScaleA,
				textures.stanley.scaleX,
				textures.stanley.scaleY
			);
			gl.uniform2f(
				loc.uUvOffsetA,
				textures.stanley.offsetX,
				textures.stanley.offsetY
			);
			gl.uniform2f(
				loc.uUvScaleB,
				textures.dragon.scaleX,
				textures.dragon.scaleY
			);
			gl.uniform2f(
				loc.uUvOffsetB,
				textures.dragon.offsetX,
				textures.dragon.offsetY
			);
			gl.uniform1f(loc.uMix, mixCurrent);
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

			// Integrate 3D tilt spring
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
			const mixDiff = mixTarget - mixCurrent;
			if (Math.abs(mixDiff) > 0.0015) {
				mixCurrent += mixDiff * (1.0 - Math.exp(-rawDt * 14.0));
				isCrossfading = true;
			} else {
				mixCurrent = mixTarget;
			}

			accumulator += rawDt;
			let substeps = 0;
			let energy = 0;
			while (accumulator >= FIXED_DT && substeps < MAX_SUBSTEPS) {
				energy = stepPhysicsSubstep(FIXED_DT);
				accumulator -= FIXED_DT;
				substeps++;
			}
			if (substeps === 0) {
				energy = stepPhysicsSubstep(Math.max(rawDt, 1e-4));
			}

			stageEl.style.transform =
				Math.abs(tiltX) > 0.02 || Math.abs(tiltY) > 0.02
					? `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`
					: "";

			updateVertexBuffer();
			renderOnce();

			if (
				!pointer.dragging &&
				!isCrossfading &&
				energy < SLEEP_ENERGY_EPS
			) {
				quietFrames++;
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
			if (rafId === null) {
				lastTime = performance.now();
				accumulator = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		}

		// Load both portraits into WebGL textures
		for (const p of PORTRAITS) {
			const slot = textures[p.key];
			const img = new window.Image();
			img.decoding = "async";
			img.onload = () => {
				if (destroyed) return;
				computeCoverTransform(
					img.naturalWidth || img.width,
					img.naturalHeight || img.height,
					slot
				);
				gl.activeTexture(p.key === "stanley" ? gl.TEXTURE0 : gl.TEXTURE1);
				gl.bindTexture(gl.TEXTURE_2D, slot.tex);
				gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
				gl.texImage2D(
					gl.TEXTURE_2D,
					0,
					gl.RGBA,
					gl.RGBA,
					gl.UNSIGNED_BYTE,
					img
				);
				slot.loaded = true;
				renderOnce();
				if (p.key === "dragon") {
					setWebglActive(true);
				}
			};
			img.src = p.src;
		}

		const onPointerDown = (e) => {
			if (e.pointerType === "mouse" && e.button !== 0) return;
			const pt = clientToClip(e.clientX, e.clientY);
			pointer.activeId = e.pointerId;
			pointer.dragging = true;
			pointer.grabX = pt.x;
			pointer.grabY = pt.y;
			pointer.curX = pt.x;
			pointer.curY = pt.y;
			pointer.prevX = pt.x;
			pointer.prevY = pt.y;
			pointer.movedDist = 0;
			pointer.downTime = performance.now();
			setIsDragging(true);
			setHasInteracted(true);

			if (e.pointerType === "touch") {
				touchStartClientX = e.clientX;
				touchStartClientY = e.clientY;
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
			const pt = clientToClip(e.clientX, e.clientY);
			if (pointer.dragging && e.pointerId === pointer.activeId) {
				const dmx = pt.x - pointer.curX;
				const dmy = pt.y - pointer.curY;
				pointer.movedDist += Math.sqrt(dmx * dmx + dmy * dmy);
				pointer.prevX = pointer.curX;
				pointer.prevY = pointer.curY;
				pointer.curX = pt.x;
				pointer.curY = pt.y;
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
					pointer.hoverActive = true;
				}
			}
		};

		const endDrag = (e, cancelled = false) => {
			clearTouchHold();
			if (!pointer.dragging || e.pointerId !== pointer.activeId) return;
			const elapsed = performance.now() - pointer.downTime;
			const wasClick =
				!cancelled && pointer.movedDist < 0.06 && elapsed < 320;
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

			if (wasClick) {
				// Juicy squish-boop ripple on click/tap
				applyRadialPulse(clickX, clickY, 2.9, 0.34);
			} else {
				wake();
			}
		};

		const onPointerUp = (e) => endDrag(e, false);
		const onPointerCancel = (e) => endDrag(e, true);
		const onPointerLeave = () => {
			pointer.hoverActive = false;
		};

		const onTouchMove = (e) => {
			if (!pointer.dragging || !e.touches.length) return;
			const t = e.touches[0];
			const dx = Math.abs(t.clientX - touchStartClientX);
			const dy = Math.abs(t.clientY - touchStartClientY);
			if (touchHoldLocked || dx > dy * 1.1) {
				e.preventDefault();
			} else if (dy > 14 && !touchHoldLocked) {
				clearTouchHold();
			}
		};

		const onContextLost = (e) => {
			e.preventDefault();
			setWebglActive(false);
		};

		canvas.addEventListener("pointerdown", onPointerDown);
		canvas.addEventListener("pointermove", onPointerMove);
		canvas.addEventListener("pointerup", onPointerUp);
		canvas.addEventListener("pointercancel", onPointerCancel);
		canvas.addEventListener("pointerleave", onPointerLeave);
		canvas.addEventListener("touchmove", onTouchMove, { passive: false });
		canvas.addEventListener("webglcontextlost", onContextLost);

		const resizeObserver =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(() => resizeCanvas())
				: null;
		resizeObserver?.observe(stageEl);
		resizeCanvas();

		engineRef.current = {
			setPortrait: (key) => {
				mixTarget = key === "dragon" ? 1.0 : 0.0;
				applyRadialPulse(0, 0, 2.2, 0.42);
				wake();
			},
			boop: () => applyRadialPulse(0, 0, 2.8, 0.36),
		};

		return () => {
			destroyed = true;
			clearTouchHold();
			if (rafId !== null) window.cancelAnimationFrame(rafId);
			resizeObserver?.disconnect();
			canvas.removeEventListener("pointerdown", onPointerDown);
			canvas.removeEventListener("pointermove", onPointerMove);
			canvas.removeEventListener("pointerup", onPointerUp);
			canvas.removeEventListener("pointercancel", onPointerCancel);
			canvas.removeEventListener("pointerleave", onPointerLeave);
			canvas.removeEventListener("touchmove", onTouchMove);
			canvas.removeEventListener("webglcontextlost", onContextLost);
			engineRef.current = null;
		};
	}, []);

	const handleSwitch = useCallback((key) => {
		setActiveKey(key);
		setHasInteracted(true);
		engineRef.current?.setPortrait(key);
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
					src={activePortrait.src}
					alt={activePortrait.alt}
					className="squishy-fallback-img"
				/>
				<canvas
					ref={canvasRef}
					className="squishy-canvas"
					role="button"
					tabIndex={0}
					aria-label={`${activePortrait.alt}. Click or drag to squish and bounce.`}
					onKeyDown={handleKeyDown}
				/>
			</div>

			<div className="squishy-controls">
				<div
					className="squishy-pill-group"
					role="group"
					aria-label="Switch hero photo"
				>
					{PORTRAITS.map((portrait) => {
						const isActive = activeKey === portrait.key;
						return (
							<button
								key={portrait.key}
								type="button"
								aria-pressed={isActive}
								className={`squishy-pill-btn ${
									isActive ? "active" : ""
								}`}
								onClick={() => handleSwitch(portrait.key)}
							>
								{portrait.label}
							</button>
						);
					})}
				</div>
				<span
					className={`squishy-hint ${
						hasInteracted ? "is-faded" : ""
					}`}
				>
					Click or drag to squish
				</span>
			</div>
		</div>
	);
};

export default SquishyHero;
