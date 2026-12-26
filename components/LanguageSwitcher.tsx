'use client';
import { useLanguage } from '../lib/LanguageContext';
import { languages, type Language } from '../lib/languages';

/** Two languages, so both stay visible instead of hiding in a dropdown. */
export default function LanguageSwitcher() {
	const { language, setLanguage, t } = useLanguage();

	return (
		<div role="group" aria-label={t('tools.language')} dir="ltr" className="inline-flex rounded-full bg-leaf-100 p-1">
			{(Object.keys(languages) as Language[]).map((code) => (
				<button
					key={code}
					type="button"
					lang={code}
					aria-pressed={language === code}
					onClick={() => setLanguage(code)}
					className={`h-9 rounded-full px-3.5 text-sm font-semibold transition-colors ${language === code ? 'bg-white text-leaf-900 shadow-sm' : 'text-ink-soft hover:text-leaf-900'}`}
					style={{ lineHeight: 1 }}
				>
					{languages[code].name}
				</button>
			))}
		</div>
	);
}
