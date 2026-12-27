export const VERT_SRC = `
attribute vec2 aPos;
attribute vec2 aUv;
attribute vec3 aRelief;
uniform float uCanvasScale;
varying vec2 vUv;
varying vec3 vRelief;
void main() {
	vUv = aUv;
	vRelief = aRelief;
	gl_Position = vec4(aPos / uCanvasScale, 0.0, 1.0);
}
`;

export const FRAG_SRC = `
precision mediump float;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uUvScaleA;
uniform vec2 uUvOffsetA;
uniform vec2 uUvScaleB;
uniform vec2 uUvOffsetB;
uniform float uMix;
varying vec2 vUv;
varying vec3 vRelief;

void main() {
	vec2 uvA = clamp(vUv * uUvScaleA + uUvOffsetA, 0.001, 0.999);
	vec2 uvB = clamp(vUv * uUvScaleB + uUvOffsetB, 0.001, 0.999);
	// Textures are premultiplied, so transparent edges mix without a halo.
	// The negative bias keeps mipmapped detail crisp.
	vec4 texel = mix(texture2D(uTexA, uvA, -0.75), texture2D(uTexB, uvB, -0.75), uMix);
	vec3 color = texel.rgb;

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

	color = color * (1.0 + diffDelta * 0.34 - creaseShadow + stretchLift) + vec3(spec * texel.a);
	color = clamp(color, 0.0, texel.a);
	gl_FragColor = vec4(color, texel.a);
}
`;

export const compileShader = (gl, type, source) => {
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

export const createShaderProgram = (
	gl,
	vertSrc = VERT_SRC,
	fragSrc = FRAG_SRC
) => {
	const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
	const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
	if (!vs || !fs) {
		if (vs) gl.deleteShader(vs);
		if (fs) gl.deleteShader(fs);
		return null;
	}

	const program = gl.createProgram();
	if (!program) {
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		return null;
	}

	gl.attachShader(program, vs);
	gl.attachShader(program, fs);
	gl.linkProgram(program);
	gl.deleteShader(vs);
	gl.deleteShader(fs);

	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		gl.deleteProgram(program);
		return null;
	}
	return program;
};

export const createPlaceholderTexture = (gl) => {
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
		new Uint8Array([0, 0, 0, 0])
	);
	return tex;
};

const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0;

export const uploadTextureImage = (gl, tex, img) => {
	gl.activeTexture(gl.TEXTURE0);
	gl.bindTexture(gl.TEXTURE_2D, tex);
	gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
	// WebGL 1 allows mipmaps for power-of-two images only
	if (isPowerOfTwo(img.naturalWidth) && isPowerOfTwo(img.naturalHeight)) {
		gl.generateMipmap(gl.TEXTURE_2D);
		gl.texParameteri(
			gl.TEXTURE_2D,
			gl.TEXTURE_MIN_FILTER,
			gl.LINEAR_MIPMAP_LINEAR
		);
	}
};

export const computeCoverTransform = (imgWidth, imgHeight) => {
	const imgAspect = imgWidth / Math.max(1, imgHeight);
	if (imgAspect > 1) {
		const scaleX = 1 / imgAspect;
		return { scaleX, scaleY: 1, offsetX: (1 - scaleX) * 0.5, offsetY: 0 };
	}
	const scaleY = imgAspect;
	return { scaleX: 1, scaleY, offsetX: 0, offsetY: (1 - scaleY) * 0.5 };
};
