'use client';
import { Mail, MapPin, Phone } from 'lucide-react';
import { branches } from '../data/branches';
import { useBranch } from '../lib/BranchContext';
import { useLanguage } from '../lib/LanguageContext';
import { telUrl } from '../lib/whatsapp';

export default function Footer() {
	const { t, isRTL } = useLanguage();
	const { select } = useBranch();
	const links = [
		['/#about', 'nav.about'],
		['/#branches', 'nav.branches'],
		['/#timings-maps', 'nav.timings'],
		['/#visit', 'planner.nav'],
		['/blog', 'nav.blog'],
		['/#contact', 'nav.contact'],
	];

	return (
		<footer className="bg-leaf-950 pb-28 pt-16 text-leaf-100 md:pb-10 lg:pt-20">
			<div className="container-site">
				<div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1fr_1fr]">
					<div>
						<div className="flex items-center gap-4">
							<span className="grid h-20 w-20 flex-none place-items-center rounded-2xl bg-white">
								<img src="/logo.png" alt="" width={500} height={500} loading="lazy" className="h-[4.5rem] w-12 object-cover" />
							</span>
							<p className="font-display text-2xl font-semibold leading-tight text-white">{t('tools.brand')}</p>
						</div>
						<p className="mt-6 max-w-[42ch]">{t('footer.description')}</p>
					</div>

					<nav aria-label={t('footer.quickLinks')}>
						<h3 className="font-display text-lg font-semibold text-white">{t('footer.quickLinks')}</h3>
						<ul className="mt-4 space-y-2.5">
							{links.map(([href, label]) => (
								<li key={href}><a href={href} className="underline-offset-4 hover:text-white hover:underline">{t(label)}</a></li>
							))}
						</ul>
					</nav>

					<div>
						<h3 className="font-display text-lg font-semibold text-white">{t('nav.branches')}</h3>
						<ul className="mt-4 space-y-2.5">
							{branches.map((b) => (
								<li key={b.id} className="flex flex-wrap gap-x-3">
									<a href={`/#${b.id}`} onClick={() => select(b.id)} className="underline-offset-4 hover:text-white hover:underline">{t(`cities.${b.id}`)}</a>
									<a href={telUrl(b.phone)} dir="ltr" className="tabular-nums text-leaf-300 hover:text-white">{b.phone}</a>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className="font-display text-lg font-semibold text-white">{t('footer.getInTouch')}</h3>
						<ul className="mt-4 space-y-2.5">
							<li className="flex items-center gap-3"><MapPin className="h-5 w-5 flex-none text-leaf-400" aria-hidden="true" />{isRTL ? 'سندھ، پاکستان' : 'Sindh, Pakistan'}</li>
							<li className="flex items-center gap-3"><Phone className="h-5 w-5 flex-none text-leaf-400" aria-hidden="true" />{t('footer.multipleLocations')}</li>
							<li className="flex items-center gap-3"><Mail className="h-5 w-5 flex-none text-leaf-400" aria-hidden="true" />{t('footer.contactBranches')}</li>
						</ul>
					</div>
				</div>

				<p className="mt-14 border-t border-white/10 pt-6 text-sm">
					© {new Date().getFullYear()} {t('tools.brand')}{isRTL ? '۔' : '.'} {t('footer.allRightsReserved')}
				</p>
			</div>
		</footer>
	);
}
