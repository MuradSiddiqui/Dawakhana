'use client';
import { ArrowDown, CalendarDays } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { translations } from '../lib/translations';
import WaterCanvas from './WaterCanvas';
import WeekStrip from './WeekStrip';

const verse = translations.en.hero;

export default function Hero() {
	const { t } = useLanguage();

	return (
		<div className="relative isolate overflow-clip bg-leaf-50">
			<div className="girih absolute inset-0 -z-10 opacity-40" aria-hidden="true" />
			<WaterCanvas className="-z-10" originSelector="[data-drop-origin]" />

			<div className="container-site flex min-h-[calc(100svh-5rem)] flex-col justify-center gap-8 pb-10 pt-6 lg:gap-10">
				<div className="mx-auto flex max-w-5xl flex-col items-center text-center">
					<img
						data-drop-origin
						src="/logo.png"
						alt="Mufeed e aam Dawakhana - Leading Healthcare Clinic in Sindh, Pakistan"
						width={500}
						height={500}
						className="logo-drop h-28 w-28 sm:h-[7.5rem] sm:w-[7.5rem]"
					/>

					<h1 lang="ar" dir="rtl" className="hero-in mt-3 font-quran text-2xl text-crimson-600 sm:text-3xl" style={{ '--d': '350ms', fontFamily: 'var(--font-quran)' } as React.CSSProperties}>
						{verse.title}
					</h1>

					<p lang="ar" dir="rtl" className="mt-5 font-quran text-[min(2.6rem,10vw)] font-bold leading-[1.7] text-leaf-900 sm:text-6xl sm:leading-[1.6] lg:text-7xl lg:leading-[1.55]">
						{verse.subtitle.split(' ').map((word, i) => (
							<span key={i}>
								<span className="word" style={{ '--i': i } as React.CSSProperties}>{word}</span>{' '}
							</span>
						))}
					</p>

					<p lang="ur" dir="rtl" className="hero-in mt-4 text-[min(1.125rem,4.5vw)] text-leaf-800 sm:text-2xl" style={{ '--d': '1100ms' } as React.CSSProperties}>
						{verse.urduTranslation}
					</p>
					<p lang="en" dir="ltr" className="hero-in mt-3 text-lg text-ink-soft sm:text-xl" style={{ '--d': '1250ms' } as React.CSSProperties}>
						{verse.englishTranslation}
					</p>

					<div className="hero-in mt-7 flex flex-wrap items-center justify-center gap-3" style={{ '--d': '1400ms' } as React.CSSProperties}>
						<a href="/#visit" className="btn btn-primary">
							<CalendarDays className="h-5 w-5" aria-hidden="true" />
							{t('planner.nav')}
						</a>
						<a href="/#branches" className="btn btn-line">
							{t('hero.findBranch')}
							<ArrowDown className="h-5 w-5" aria-hidden="true" />
						</a>
						<a href="/#contact" className="btn btn-line">{t('hero.contactUs')}</a>
					</div>
				</div>

				<div className="hero-in" style={{ '--d': '1550ms' } as React.CSSProperties}>
					<WeekStrip />
				</div>
			</div>
		</div>
	);
}
