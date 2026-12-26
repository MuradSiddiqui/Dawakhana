'use client';
import { useEffect, useState } from 'react';
import { CalendarDays, ChevronUp, Phone } from 'lucide-react';
import { contact } from '../data/contact';
import { useLanguage } from '../lib/LanguageContext';
import { telUrl, whatsappChatUrl } from '../lib/whatsapp';

export default function FloatingButtons() {
	const { t } = useLanguage();
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 600);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const whatsappIcon = <img src="/images/whatsaapicon.webp" alt="" width={512} height={513} />;
	const action = 'flex min-h-[3.75rem] flex-col items-center justify-center gap-0.5 rounded-2xl text-sm font-semibold active:bg-leaf-100';

	return (
		<>
			{/* Phones: the three things patients need, always within reach of a thumb. */}
			<nav aria-label={t('contact.title')} className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-leaf-100 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] text-leaf-900 backdrop-blur-md md:hidden [&_a]:!leading-tight">
				<a href={telUrl(contact.mainPhone)} className={action}><Phone className="h-6 w-6 text-leaf-600" aria-hidden="true" />{t('branches.call')}</a>
				<a href={whatsappChatUrl} target="_blank" rel="noopener noreferrer" className={`${action} [&_img]:h-6 [&_img]:w-6`}>{whatsappIcon}WhatsApp</a>
				<a href="/#visit" className={action}><CalendarDays className="h-6 w-6 text-crimson-600" aria-hidden="true" />{t('planner.nav')}</a>
			</nav>

			<div className="fixed bottom-6 end-6 z-40 hidden flex-col items-center gap-3 md:flex">
				<button
					type="button"
					onClick={() => window.scrollTo({ top: 0 })}
					aria-label={t('tools.backToTop')}
					title={t('tools.backToTop')}
					className={`grid h-12 w-12 place-items-center rounded-full bg-white text-leaf-900 shadow-lift transition-[opacity,transform,visibility] duration-300 hover:bg-leaf-100 ${scrolled ? 'visible opacity-100' : 'invisible translate-y-3 opacity-0'}`}
				>
					<ChevronUp className="h-6 w-6" aria-hidden="true" />
				</button>
				<a
					href={whatsappChatUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label={t('tools.whatsapp')}
					title={t('tools.whatsapp')}
					className="block h-14 w-14 transition-transform duration-300 hover:scale-110"
				>
					{whatsappIcon}
				</a>
			</div>
		</>
	);
}
