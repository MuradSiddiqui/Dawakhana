'use client';
import { useEffect, useRef } from 'react';
import { useBranch } from '../lib/BranchContext';
import { useLanguage } from '../lib/LanguageContext';
import { useNow } from '../lib/useNow';
import { branchesOn, DAY_KEYS, formatMinutes, formatSession, nextVisit, WEEK, weeklySessions } from '../lib/schedule';
import { useDayLabel } from './StatusLine';

/** The clinics take turns through the week, so this answers "who is open today?" at a glance. */
export default function WeekStrip() {
	const { t, language } = useLanguage();
	const { select } = useBranch();
	const now = useNow();
	const dayLabel = useDayLabel();
	const strip = useRef<HTMLOListElement>(null);
	const weekday = now?.weekday;

	// On phones the strip scrolls sideways; bring today into view without moving the page.
	useEffect(() => {
		const list = strip.current;
		const today = list?.querySelector<HTMLElement>('[aria-current]');
		if (list && today) list.scrollLeft += today.getBoundingClientRect().left - list.getBoundingClientRect().left - 16;
	}, [weekday]);

	const next = now && nextVisit(now);
	const isOpen = next && next.day === now.day && next.session.start <= now.minutes;

	return (
		<section aria-label={t('status.week')} className="rounded-3xl bg-white/90 p-4 shadow-card ring-1 ring-leaf-100 sm:p-5">
			<div className="flex min-h-[2rem] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-1">
				<p className="flex flex-wrap items-center gap-x-2.5 text-lg font-semibold text-leaf-900" aria-live="polite">
					{next && (
						<>
							<span className={isOpen ? 'pulse-dot text-leaf-500' : 'inline-block h-2.5 w-2.5 rounded-full bg-star-400'} aria-hidden="true" />
							<span>
								{isOpen ? t('status.openNow') : t('status.nextOpen')}: {t(`cities.${next.branch.id}`)}
							</span>
							<span className="font-normal text-ink-soft">
								{isOpen ? (
									<>{t('status.closes')} <bdi dir="ltr">{formatMinutes(next.session.end)}</bdi></>
								) : (
									<>{dayLabel(now, next.day)}{language === 'ur' ? '، ' : ', '}<bdi dir="ltr">{formatMinutes(next.session.start)}</bdi></>
								)}
							</span>
						</>
					)}
				</p>
				{now && (
					<p className="text-sm text-ink-soft">
						{t('status.pakistanTime')} <bdi dir="ltr" className="tabular-nums">{formatMinutes(now.minutes)}</bdi>
					</p>
				)}
			</div>

			<ol ref={strip} className="no-scrollbar -mx-4 mt-3 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 pt-1 lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0">
				{WEEK.map((day) => {
					const branch = branchesOn(day)[0];
					const today = day === weekday;
					const label = t(`common.${DAY_KEYS[day]}`);
					const frame = `flex h-full w-full flex-col rounded-2xl px-4 py-3 text-start transition-colors ${today ? 'bg-leaf-800 text-white' : branch ? 'bg-leaf-50 text-ink hover:bg-leaf-100' : 'bg-transparent text-ink-soft ring-1 ring-inset ring-leaf-100'}`;
					const dayName = (
						<span className={`flex items-center gap-2 text-sm font-semibold ${today ? 'text-star-300' : 'text-ink-soft'}`}>
							{label}
							{today && <span>· {t('status.today')}</span>}
						</span>
					);
					return (
						<li key={day} aria-current={today ? 'date' : undefined} className="w-44 flex-none snap-start lg:w-auto">
							{branch ? (
								<a href={`/#${branch.id}`} onClick={() => select(branch.id)} className={frame}>
									{dayName}
									<span className="font-display text-lg font-semibold">{t(`cities.${branch.id}`)}</span>
									{weeklySessions(branch, day).map((s) => (
										<bdi key={s.start} dir="ltr" className={`block whitespace-nowrap text-sm rtl:text-right ${today ? 'text-white/85' : 'text-ink-soft'}`}>
											{formatSession(s)}
										</bdi>
									))}
								</a>
							) : (
								<div className={frame}>
									{dayName}
									<span className="font-display text-lg font-medium">{t('common.closed')}</span>
								</div>
							)}
						</li>
					);
				})}
			</ol>
		</section>
	);
}
