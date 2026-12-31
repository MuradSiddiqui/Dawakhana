'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { CalendarDays, X } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { pakistanNow } from '../lib/schedule';
import { translations } from '../lib/translations';

const SHOW_FOR_MS = 14000;
const COLORS = ['#f8cf74', '#f2b233', '#fff4d6', '#dc2430', '#55a679', '#8cc6a4'];

/** The year being welcomed, from 31 December to 7 January in Pakistan time. */
function greetingYear(): number | null {
	const today = new Date(pakistanNow().day);
	const [year, month, date] = [today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()];
	if (month === 11 && date === 31) return year + 1;
	if (month === 0 && date <= 7) return year;
	return null;
}

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; width: number };
type Rocket = { x: number; y: number; vx: number; vy: number; color: string };

function Fireworks() {
	const ref = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = ref.current;
		const ctx = canvas?.getContext('2d');
		if (!canvas || !ctx || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		let w = 0;
		let h = 0;
		const resize = () => {
			const dpr = Math.min(devicePixelRatio || 1, 2);
			w = canvas.clientWidth;
			h = canvas.clientHeight;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		};
		resize();
		const observer = new ResizeObserver(resize);
		observer.observe(canvas);

		const rockets: Rocket[] = [];
		const sparks: Spark[] = [];
		const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

		const launch = () => {
			// Speed is chosen so the rocket bursts in the upper part of the card.
			const rise = h * (0.6 + Math.random() * 0.3);
			rockets.push({ x: w * (0.15 + Math.random() * 0.7), y: h, vx: (Math.random() - 0.5) * 0.8, vy: -Math.sqrt(2 * 0.06 * rise), color: pick() });
		};

		const burst = (r: Rocket) => {
			const count = 55 + Math.floor(Math.random() * 30);
			const power = Math.max(w, 320) / 380;
			for (let i = 0; i < count; i++) {
				const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
				const speed = (1 + Math.random() * 2.4) * power;
				sparks.push({
					x: r.x,
					y: r.y,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					life: 0,
					max: 55 + Math.random() * 35,
					color: Math.random() < 0.2 ? '#fff4d6' : r.color,
					width: 1.2 + Math.random() * 1.2,
				});
			}
		};

		let frame = 0;
		let last = performance.now();
		let nextLaunch = last + 150;
		launch();

		const tick = (time: number) => {
			const k = Math.min((time - last) / 16.67, 3);
			last = time;
			if (time >= nextLaunch) {
				launch();
				if (Math.random() < 0.3) launch();
				nextLaunch = time + 650 + Math.random() * 700;
			}

			// Fade the previous frame instead of clearing it, which leaves soft trails.
			ctx.globalCompositeOperation = 'destination-out';
			ctx.fillStyle = 'rgba(0,0,0,.22)';
			ctx.fillRect(0, 0, w, h);
			ctx.globalCompositeOperation = 'lighter';
			ctx.lineCap = 'round';

			for (let i = rockets.length - 1; i >= 0; i--) {
				const r = rockets[i];
				const [px, py] = [r.x, r.y];
				r.x += r.vx * k;
				r.y += r.vy * k;
				r.vy += 0.06 * k;
				ctx.globalAlpha = 0.9;
				ctx.strokeStyle = '#fff4d6';
				ctx.lineWidth = 2;
				ctx.beginPath();
				ctx.moveTo(px, py);
				ctx.lineTo(r.x, r.y);
				ctx.stroke();
				if (r.vy >= -0.4) {
					burst(r);
					rockets.splice(i, 1);
				}
			}

			for (let i = sparks.length - 1; i >= 0; i--) {
				const s = sparks[i];
				const [px, py] = [s.x, s.y];
				const drag = Math.pow(0.975, k);
				s.vx *= drag;
				s.vy = s.vy * drag + 0.035 * k;
				s.x += s.vx * k;
				s.y += s.vy * k;
				s.life += k;
				const fade = 1 - s.life / s.max;
				if (fade <= 0) {
					sparks.splice(i, 1);
					continue;
				}
				ctx.globalAlpha = fade < 0.35 ? fade * (0.5 + Math.random() * 0.5) : fade;
				ctx.strokeStyle = s.color;
				ctx.lineWidth = s.width;
				ctx.beginPath();
				ctx.moveTo(px, py);
				ctx.lineTo(s.x, s.y);
				ctx.stroke();
			}
			ctx.globalAlpha = 1;
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	}, []);

	return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}

export default function NewYearGreeting() {
	const { t, language } = useLanguage();
	const [year, setYear] = useState<number | null>(null);
	const [closing, setClosing] = useState(false);
	const closeButton = useRef<HTMLButtonElement>(null);
	const opener = useRef<Element | null>(null);

	useEffect(() => {
		// Add ?greeting to the address to preview it on any day.
		const preview = new URLSearchParams(location.search).has('greeting');
		const shown = greetingYear() ?? (preview ? new Date().getFullYear() + 1 : null);
		if (!shown) return;
		const key = `new-year-greeting-${shown}`;
		if (!preview && localStorage.getItem(key)) return;
		localStorage.setItem(key, '1');
		opener.current = document.activeElement;
		setYear(shown);
	}, []);

	const close = useCallback(() => {
		setClosing(true);
		setTimeout(() => {
			setYear(null);
			(opener.current as HTMLElement | null)?.focus?.();
		}, 250);
	}, []);

	useEffect(() => {
		if (!year) return;
		closeButton.current?.focus();
		document.body.style.overflow = 'hidden';
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
		addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = '';
			removeEventListener('keydown', onKey);
		};
	}, [year, close]);

	if (!year) return null;

	const other = language === 'ur' ? translations.en.greeting.title : translations.ur.greeting.title;

	return (
		<div
			onClick={close}
			className={`fixed inset-0 z-[100] grid place-items-center bg-ink/75 p-4 backdrop-blur-sm transition-opacity duration-300 ${closing ? 'opacity-0' : 'opacity-100'}`}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="greeting-title"
				onClick={(e) => e.stopPropagation()}
				className={`greeting-in group relative flex max-h-[calc(100dvh-2rem)] w-full max-w-md flex-col overflow-hidden rounded-[2rem] bg-[#06140e] text-white shadow-lift ring-1 ring-white/10 transition duration-300 ${closing ? 'scale-95 opacity-0' : ''}`}
			>
				<div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,#0f472c_0%,transparent_60%),radial-gradient(90%_45%_at_50%_100%,rgb(242_178_51/.22)_0%,transparent_70%)]" />
				<Fireworks />

				<button
					ref={closeButton}
					type="button"
					onClick={close}
					aria-label={t('greeting.close')}
					className="absolute end-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-star-300"
				>
					<X className="h-5 w-5" aria-hidden="true" />
				</button>

				<div className="no-scrollbar relative flex min-h-0 flex-col items-center overflow-y-auto px-7 pb-9 pt-36 text-center sm:px-10 sm:pt-40 [@media(max-height:700px)]:pt-20">
					<p className={`text-2xl text-star-300 ${language === 'ur' ? '' : 'font-urdu'}`} lang={language === 'ur' ? 'en' : 'ur'}>
						{other}
					</p>
					<p
						dir="ltr"
						className="mt-1 bg-gradient-to-b from-[#fff8e6] via-star-300 to-star-500 bg-clip-text font-display text-8xl font-semibold leading-none tracking-tight text-transparent [filter:drop-shadow(0_0_28px_rgb(242_178_51/.45))] sm:text-9xl"
					>
						{year}
					</p>
					<h2 id="greeting-title" className={`mt-3 text-3xl font-semibold ${language === 'ur' ? 'font-urdu leading-relaxed' : 'font-display tracking-tight'}`}>
						{t('greeting.title')}
					</h2>
					<p className="mt-4 max-w-sm text-lg leading-relaxed text-white/75">{t('greeting.message')}</p>

					<div className="mt-7 flex items-center gap-3">
						<Image src="/logo.png" alt="" width={64} height={64} className="h-12 w-8 flex-none object-cover" />
						<p className="text-start text-sm leading-snug text-white/70">
							<span className="block font-semibold text-white">{t('tools.brand')}</span>
							{t('greeting.from')}
						</p>
					</div>

					<a href="#visit" onClick={close} className="btn mt-7 w-full bg-star-400 text-ink hover:bg-star-300 sm:w-auto">
						<CalendarDays className="h-5 w-5" aria-hidden="true" />
						{t('planner.nav')}
					</a>
				</div>

				<span
					aria-hidden="true"
					onAnimationEnd={close}
					style={{ animationDuration: `${SHOW_FOR_MS}ms` }}
					className="greeting-timer absolute inset-x-0 bottom-0 h-1 origin-left bg-star-400/80 group-hover:[animation-play-state:paused] rtl:origin-right"
				/>
			</div>
		</div>
	);
}
