'use client';
import { CalendarOff } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext';
import { closureNotice, formatDate } from '../lib/schedule';
import { useNow } from '../lib/useNow';

/** Holiday bar, driven by data/closures.ts. */
export default function ClosureNotice() {
	const { t, language } = useLanguage();
	const now = useNow();
	const closure = now && closureNotice(now);
	if (!closure) return null;

	const cities = closure.branchIds?.map((id) => t(`cities.${id}`)).join(language === 'ur' ? '، ' : ', ');
	return (
		<div role="status" className="bg-star-300 text-ink">
			<p className="container-site flex items-center justify-center gap-2.5 py-2 text-center font-medium">
				<CalendarOff className="h-5 w-5 flex-none" aria-hidden="true" />
				<span>
					{t('status.closureNotice')} {closure.reason[language]}
					{cities && ` (${cities})`}: {formatDate(closure.from, language)}
					{closure.to !== closure.from && ` ${t('status.to')} ${formatDate(closure.to, language)}`}
				</span>
			</p>
		</div>
	);
}
