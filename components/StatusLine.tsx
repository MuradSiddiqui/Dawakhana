'use client';
import { useLanguage } from '../lib/LanguageContext';
import { branchStatus, daysBetween, formatDate, formatMinutes, DAY_KEYS, type Now } from '../lib/schedule';
import type { Branch } from '../data/branches';

/** "Today", "Tomorrow", or a weekday with its date. */
export function useDayLabel() {
	const { t, language } = useLanguage();
	return (now: Now, day: number) => {
		const ahead = daysBetween(now, day);
		if (ahead === 0) return t('status.today');
		if (ahead === 1) return t('status.tomorrow');
		return `${t(`common.${DAY_KEYS[new Date(day).getUTCDay()]}`)}${language === 'ur' ? '، ' : ' '}${formatDate(day, language)}`;
	};
}

/** Live open/closed text for one clinic. */
export default function StatusLine({ branch, now, tone = 'light' }: { branch: Branch; now: Now | null; tone?: 'light' | 'dark' }) {
	const { t, language } = useLanguage();
	const dayLabel = useDayLabel();
	if (!now) return <span className="block h-6" aria-hidden="true" />;

	const status = branchStatus(branch, now);
	const live = tone === 'dark' ? 'text-star-300' : 'text-leaf-600';
	const quiet = tone === 'dark' ? 'text-white/85' : 'text-ink-soft';

	if (status.state === 'open') {
		return (
			<span className={`inline-flex flex-wrap items-center gap-x-2 font-semibold ${live}`}>
				<span className="pulse-dot" aria-hidden="true" />
				{t('status.openNow')}
				<span className={`font-normal ${quiet}`}>
					{t('status.closes')} <bdi dir="ltr">{formatMinutes(status.until)}</bdi>
				</span>
			</span>
		);
	}

	if (status.state === 'later') {
		return (
			<span className={`font-semibold ${live}`}>
				{t('status.opensToday')} <bdi dir="ltr">{formatMinutes(status.from)}</bdi>
			</span>
		);
	}

	return (
		<span className={quiet}>
			{status.next ? (
				<>
					{t('status.nextOpen')}: {dayLabel(now, status.next.day)}{language === 'ur' ? '، ' : ', '}<bdi dir="ltr">{formatMinutes(status.next.session.start)}</bdi>
				</>
			) : (
				t('common.closed')
			)}
		</span>
	);
}
