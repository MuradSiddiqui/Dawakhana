'use client';
import { useEffect, useRef } from 'react';

const MAX_DROPS = 8;

const VERTEX = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

/* Still water over a star-and-cross pattern. Each drop sends out rings that bend the lines beneath. */
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float scale;
uniform vec3 drops[${MAX_DROPS}];

float star(vec2 p, float w) {
	vec2 q = abs(fract(p) - .5);
	float square = max(q.x, q.y) - .3536;
	float diamond = (q.x + q.y) * .7071 - .3536;
	return 1. - smoothstep(0., w, abs(min(square, diamond)));
}

void main() {
	vec2 at = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / scale;
	vec2 slope = vec2(0.);
	float crest = 0.;
	for (int i = 0; i < ${MAX_DROPS}; i++) {
		float age = drops[i].z;
		if (age < 0.) continue;
		vec2 away = at - drops[i].xy;
		float dist = length(away) + .001;
		float behind = age * 170. - dist;
		float ring = exp(-behind * behind / 5200.) * exp(-age * .62) * smoothstep(0., 60., dist);
		float wave = sin(behind * .085) * ring;
		slope += away / dist * wave;
		crest += wave;
	}
	vec2 bent = (at + slope * 26.) / 104.;
	float lines = star(bent, .014);
	vec3 water = mix(vec3(1.), vec3(.875, .945, .902), smoothstep(-.1, 1.1, at.y * scale / size.y));
	float light = dot(slope, vec2(-.6, -.8));
	vec3 color = water + light * .11;
	color = mix(color, vec3(.33, .65, .47), lines * (.26 + clamp(abs(crest), 0., 1.) * .55));
	gl_FragColor = vec4(color, 1.);
}`;

type Props = { className?: string; /** CSS selector of the element that drops fall from. */ originSelector?: string };

export default function WaterCanvas({ className = '', originSelector }: Props) {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current!;
		const host = canvas.parentElement!;
		const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
		if (!gl) return; // The CSS pattern behind the canvas stays visible.

		const compile = (type: number, source: string) => {
			const shader = gl.createShader(type)!;
			gl.shaderSource(shader, source);
			gl.compileShader(shader);
			return shader;
		};
		const program = gl.createProgram()!;
		gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
		gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
		gl.useProgram(program);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.bindAttribLocation(program, 0, 'p');
		gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);

		const uSize = gl.getUniformLocation(program, 'size');
		const uScale = gl.getUniformLocation(program, 'scale');
		const uDrops = gl.getUniformLocation(program, 'drops');

		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const scale = Math.min(window.devicePixelRatio || 1, 1.5);
		const drops: { x: number; y: number; born: number }[] = [];
		const data = new Float32Array(MAX_DROPS * 3);
		let frame = 0;
		let visible = true;
		let nextAuto = performance.now() + 550; // Lands as the logo finishes falling.
		let lastMove = 0;

		const addDrop = (x: number, y: number) => {
			drops.push({ x, y, born: performance.now() });
			if (drops.length > MAX_DROPS) drops.shift();
		};

		const draw = (time: number) => {
			for (let i = 0; i < MAX_DROPS; i++) {
				const drop = drops[i];
				data.set(drop ? [drop.x, drop.y, Math.max(0, (time - drop.born) / 1000)] : [0, 0, -1], i * 3);
			}
			gl.uniform2f(uSize, canvas.width, canvas.height);
			gl.uniform1f(uScale, scale);
			gl.uniform3fv(uDrops, data);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};

		const loop = (time: number) => {
			if (time > nextAuto) {
				const box = host.getBoundingClientRect();
				const origin = originSelector ? host.querySelector(originSelector)?.getBoundingClientRect() : null;
				if (origin) addDrop(origin.left + origin.width / 2 - box.left, origin.top + origin.height * 0.6 - box.top);
				else addDrop(box.width * (0.15 + Math.random() * 0.7), box.height * (0.2 + Math.random() * 0.6));
				nextAuto = time + 3600;
			}
			draw(time);
			frame = requestAnimationFrame(loop);
		};

		const start = () => {
			cancelAnimationFrame(frame);
			if (still) draw(performance.now());
			else if (visible && !document.hidden) frame = requestAnimationFrame(loop);
		};

		const resize = new ResizeObserver(() => {
			canvas.width = Math.round(host.clientWidth * scale);
			canvas.height = Math.round(host.clientHeight * scale);
			gl.viewport(0, 0, canvas.width, canvas.height);
			draw(performance.now());
		});
		resize.observe(host);

		const watcher = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			start();
		});
		watcher.observe(host);

		const fromPointer = (e: PointerEvent) => {
			const now = performance.now();
			if (still || (e.type === 'pointermove' && (e.pointerType !== 'mouse' || now - lastMove < 420))) return;
			lastMove = now;
			const box = host.getBoundingClientRect();
			addDrop(e.clientX - box.left, e.clientY - box.top);
		};
		host.addEventListener('pointermove', fromPointer);
		host.addEventListener('pointerdown', fromPointer);
		document.addEventListener('visibilitychange', start);

		return () => {
			cancelAnimationFrame(frame);
			resize.disconnect();
			watcher.disconnect();
			host.removeEventListener('pointermove', fromPointer);
			host.removeEventListener('pointerdown', fromPointer);
			document.removeEventListener('visibilitychange', start);
		};
	}, [originSelector]);

	return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
