'use client';
import Image from 'next/image';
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

			<div className="container-site flex min-h-[calc(100svh-5rem)] flex-col justify-center gap-5 pb-8 pt-3 sm:gap-8 sm:pb-10 sm:pt-6 lg:gap-10">
				<div className="mx-auto flex max-w-5xl flex-col items-center text-center">
					<Image
						priority
						data-drop-origin
						src="/logo.png"
						alt="Mufeed e aam Dawakhana - Leading Healthcare Clinic in Sindh, Pakistan"
						width={128}
						height={128}
						className="logo-drop h-20 w-20 sm:h-[7.5rem] sm:w-[7.5rem]"
					/>

					<h1 lang="ar" dir="rtl" className="hero-in mt-1 font-quran sm:mt-3 text-2xl text-crimson-600 sm:text-3xl" style={{ '--d': '350ms', fontFamily: 'var(--font-quran)' } as React.CSSProperties}>
						{verse.title}
					</h1>

					<p lang="ar" dir="rtl" className="mt-2 font-quran text-[min(2.6rem,10vw)] font-bold leading-[1.7] text-leaf-900 sm:mt-5 sm:text-6xl sm:leading-[1.6] lg:text-7xl lg:leading-[1.55]">
						{verse.subtitle.split(' ').map((word, i) => (
							<span key={i}>
								<span className="word" style={{ '--i': i } as React.CSSProperties}>{word}</span>{' '}
							</span>
						))}
					</p>

					<p lang="ur" dir="rtl" className="hero-in mt-2 text-[min(1.125rem,4.5vw)] text-leaf-800 sm:mt-4 sm:text-2xl" style={{ '--d': '1100ms' } as React.CSSProperties}>
						{verse.urduTranslation}
					</p>
					<p lang="en" dir="ltr" className="hero-in mt-1 text-lg text-ink-soft sm:mt-3 sm:text-xl" style={{ '--d': '1250ms' } as React.CSSProperties}>
						{verse.englishTranslation}
					</p>

					<div className="hero-in mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3" style={{ '--d': '1400ms' } as React.CSSProperties}>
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
