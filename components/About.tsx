'use client';
import Image from 'next/image';
import { useLanguage } from '../lib/LanguageContext';

/** The languages named in the founder's history, each in its own script. */
const spoken = [
	{ text: 'English', lang: 'en' },
	{ text: 'العربية', lang: 'ar' },
	{ text: 'فارسی', lang: 'fa' },
	{ text: 'اردو', lang: 'ur' },
	{ text: 'سنڌي', lang: 'sd' },
	{ text: 'بلوچی', lang: 'bal' },
	{ text: 'پنجابی', lang: 'pnb' },
];

function Portrait({ src, name, role, width, height, priority }: { src: string; name: string; role: string; width: number; height: number; priority?: boolean }) {
	return (
		<figure className="reveal mx-auto w-full max-w-[15rem] sm:max-w-sm">
			<div className="relative">
				<div className="arch absolute inset-0 translate-x-3 translate-y-3 bg-leaf-200 rtl:-translate-x-3" aria-hidden="true" />
				<div className="arch relative aspect-[4/5] overflow-clip bg-leaf-100">
					<Image src={src} alt={name} width={width} height={height} priority={priority} sizes="(min-width: 640px) 384px, 240px" className="h-full w-full object-cover object-top" />
				</div>
			</div>
			<figcaption className="mt-6 text-center">
				<p className="font-display text-lg font-semibold text-leaf-900">{name}</p>
				<p className="text-ink-soft">{role}</p>
			</figcaption>
		</figure>
	);
}

export default function About() {
	const { t } = useLanguage();
	const timeline = ['y1', 'y2', 'y3'];

	return (
		<>
			<svg width="0" height="0" className="absolute" aria-hidden="true">
				<clipPath id="arch" clipPathUnits="objectBoundingBox">
					<path d="M0 1V.17C0 .075 .3 .06 .5 0C.7 .06 1 .075 1 .17V1Z" />
				</clipPath>
			</svg>

			<div className="container-site">
				<div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
					<div>
						<h2 className="section-title">{t('about.title')}</h2>
						<p className="ink-words mt-6 font-display text-2xl font-medium leading-snug text-leaf-700 sm:text-3xl">
							{t('about.subtitle').split(' ').map((word, i) => (
								<span key={i}>{word} </span>
							))}
						</p>
						<p className="reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink">{t('about.description')}</p>
						<p className="reveal mt-5 max-w-[62ch] text-lg leading-relaxed text-ink">{t('about.founder.description')}</p>
					</div>
					<Portrait src="/images/founderco.jpeg" name={t('about.founder.name')} role={t('heritage.director')} width={784} height={964} />
				</div>

				<div className="mt-14 grid items-center gap-8 sm:mt-24 sm:gap-12 lg:mt-32 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
					<div className="order-last lg:order-first">
						<Portrait src="/images/founder.jpg" name={t('heritage.founderName')} role={t('heritage.founder')} width={654} height={820} />
					</div>
					<div>
						<h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-leaf-900 sm:text-4xl">{t('about.founder.title')}</h3>
						<p className="reveal mt-6 max-w-[62ch] text-lg leading-relaxed text-ink">{t('about.founder.history')}</p>
						<div className="reveal mt-8">
							<p className="text-ink-soft">{t('heritage.languages')}</p>
							<ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
								{spoken.map((s) => (
									<li key={s.text} lang={s.lang} className="text-xl font-semibold text-leaf-700" style={{ fontFamily: s.lang === 'ur' ? 'var(--font-urdu)' : s.lang === 'en' ? 'var(--font-hanken)' : 'var(--font-quran), serif' }}>
										{s.text}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				<div className="relative mt-14 sm:mt-20 lg:mt-28">
					<div className="draw-line absolute bottom-0 start-[7px] top-2 w-0.5 origin-top bg-leaf-300 md:bottom-auto md:start-0 md:top-[7px] md:h-0.5 md:w-full md:origin-left rtl:md:origin-right" aria-hidden="true" />
					<ol className="grid gap-7 md:grid-cols-3 md:gap-8">
						{timeline.map((key, i) => (
							<li key={key} className="relative ps-10 md:ps-0">
								<span className={`absolute start-0 top-2 h-4 w-4 rotate-45 rounded-[50%_50%_50%_0] rounded-tl-none md:static md:block ${i === 2 ? 'bg-crimson-600' : 'bg-leaf-600'}`} aria-hidden="true" />
								<p className="font-display text-3xl font-semibold text-leaf-900 md:mt-5">{t(`heritage.${key}`)}</p>
								<p className="mt-2 max-w-[34ch] text-lg text-ink-soft">{t(`heritage.${key}Text`)}</p>
							</li>
						))}
					</ol>
				</div>
			</div>
		</>
	);
}
