'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';

export default function PhotoSlider({ title, photos, alt }: { title: string; photos: string[]; alt: string }) {
	const { t, isRTL } = useLanguage();
	const track = useRef<HTMLUListElement>(null);
	const [state, setState] = useState({ canPrev: false, canNext: false, active: 0 });

	const update = useCallback(() => {
		const el = track.current;
		if (!el) return;
		// scrollLeft is negative in right-to-left layouts.
		const offset = Math.abs(el.scrollLeft);
		const max = el.scrollWidth - el.clientWidth;
		const box = el.getBoundingClientRect();
		const items = [...el.children] as HTMLElement[];
		const first = items.findIndex((item) => {
			const r = item.getBoundingClientRect();
			return isRTL ? r.right <= box.right + 8 : r.left >= box.left - 8;
		});
		setState({
			canPrev: offset > 4,
			canNext: offset < max - 4,
			active: offset >= max - 4 ? items.length - 1 : Math.max(first, 0),
		});
	}, [isRTL]);

	useEffect(() => {
		update();
		const el = track.current;
		if (!el) return;
		const observer = new ResizeObserver(update);
		observer.observe(el);
		return () => observer.disconnect();
	}, [update]);

	const page = (step: 1 | -1) => {
		const el = track.current;
		if (!el) return;
		el.scrollBy({ left: step * el.clientWidth * 0.8 * (isRTL ? -1 : 1), behavior: 'smooth' });
	};

	const goTo = (i: number) => {
		track.current?.children[i]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
	};

	const scrollable = state.canPrev || state.canNext;
	const arrow = 'grid h-11 w-11 place-items-center rounded-full border border-leaf-300 bg-white text-leaf-800 transition hover:border-leaf-600 hover:bg-leaf-50 active:scale-95 disabled:pointer-events-none disabled:opacity-35';

	return (
		<section aria-label={title} className="mt-10">
			<div className="flex items-center justify-between gap-4">
				<h4 className="font-display text-xl font-semibold text-leaf-900">{title}</h4>
				{scrollable && (
					<div className="flex items-center gap-3">
						<span className="text-sm font-medium tabular-nums text-ink-soft" dir="ltr">
							{state.active + 1} / {photos.length}
						</span>
						<button type="button" onClick={() => page(-1)} disabled={!state.canPrev} aria-label={t('tools.prevPhotos')} className={arrow}>
							<ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
						</button>
						<button type="button" onClick={() => page(1)} disabled={!state.canNext} aria-label={t('tools.nextPhotos')} className={arrow}>
							<ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
						</button>
					</div>
				)}
			</div>

			<div className="relative -mx-5 mt-4 sm:mx-0">
				<ul ref={track} onScroll={update} className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:scroll-px-0 sm:px-0">
					{photos.map((src, i) => (
						<li key={src} className="flex-none snap-start">
							<a href={encodeURI(src)} target="_blank" rel="noopener noreferrer" className="group block overflow-clip rounded-2xl">
								<Image
									src={src}
									alt={`${alt} ${i + 1}`}
									width={384}
									height={384}
									className="h-56 w-auto min-w-44 max-w-[80vw] object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105 sm:h-64 sm:min-w-52"
								/>
							</a>
						</li>
					))}
				</ul>
				<span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 start-0 w-16 bg-gradient-to-r from-white to-transparent transition-opacity duration-300 rtl:bg-gradient-to-l ${state.canPrev ? 'opacity-100' : 'opacity-0'}`} />
				<span aria-hidden="true" className={`pointer-events-none absolute inset-y-0 end-0 w-16 bg-gradient-to-l from-white to-transparent transition-opacity duration-300 rtl:bg-gradient-to-r ${state.canNext ? 'opacity-100' : 'opacity-0'}`} />
			</div>

			{scrollable && (
				<div className="mt-5 flex justify-center gap-2">
					{photos.map((src, i) => (
						<button
							key={src}
							type="button"
							onClick={() => goTo(i)}
							aria-label={`${t('tools.goToPhoto')} ${i + 1}`}
							aria-current={i === state.active ? 'true' : undefined}
							className="grid h-6 place-items-center px-0.5"
						>
							<span className={`block h-2 rounded-full transition-all duration-300 ${i === state.active ? 'w-7 bg-leaf-700' : 'w-2 bg-leaf-200 hover:bg-leaf-400'}`} />
						</button>
					))}
				</div>
			)}
		</section>
	);
}
