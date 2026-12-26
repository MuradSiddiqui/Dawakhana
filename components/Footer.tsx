'use client';
import Image from 'next/image';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { branches } from '../data/branches';
import { contact } from '../data/contact';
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
		<footer className="bg-leaf-950 pb-28 pt-12 md:pt-16 text-leaf-100 md:pb-10 lg:pt-20">
			<div className="container-site">
				<div className="grid gap-9 md:grid-cols-2 md:gap-12 lg:grid-cols-[1.5fr_.8fr_1fr_1fr]">
					<div>
						<div className="flex items-center gap-4">
							<span className="grid h-20 w-20 flex-none place-items-center rounded-2xl bg-white">
								<Image src="/logo.png" alt="" width={80} height={80} className="h-[4.5rem] w-12 object-cover" />
							</span>
							<p className="font-display text-2xl font-semibold leading-tight text-white">{t('tools.brand')}</p>
						</div>
						<p className="mt-6 max-w-[42ch]">{t('footer.description')}</p>
						<div className="mt-5 flex gap-3">
							{([['Facebook', contact.facebookUrl, Facebook], ['Instagram', contact.instagramUrl, Instagram]] as const).map(([name, href, Icon]) => (
								<a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20">
									<Icon className="h-5 w-5" aria-hidden="true" />
								</a>
							))}
						</div>
					</div>

					<nav aria-label={t('footer.quickLinks')}>
						<h3 className="font-display text-lg font-semibold text-white">{t('footer.quickLinks')}</h3>
						<ul className="mt-2 grid grid-cols-2 gap-x-4 md:mt-4 md:block md:space-y-2.5">
							{links.map(([href, label]) => (
								<li key={href}><a href={href} className="block py-2.5 underline-offset-4 md:inline md:py-0 hover:text-white hover:underline">{t(label)}</a></li>
							))}
						</ul>
					</nav>

					<div>
						<h3 className="font-display text-lg font-semibold text-white">{t('nav.branches')}</h3>
						<ul className="mt-2 md:mt-4 md:space-y-2.5">
							{branches.map((b) => (
								<li key={b.id} className="flex justify-between gap-x-3 md:justify-start">
									<a href={`/#${b.id}`} onClick={() => select(b.id)} className="flex-1 py-2.5 underline-offset-4 hover:text-white hover:underline md:flex-none md:py-0">{t(`cities.${b.id}`)}</a>
									<a href={telUrl(b.phone)} dir="ltr" className="py-2.5 tabular-nums text-leaf-300 hover:text-white md:py-0">{b.phone}</a>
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

				<p className="mt-9 border-t md:mt-14 border-white/10 pt-6 text-sm">
					© {new Date().getFullYear()} {t('tools.brand')}{isRTL ? '۔' : '.'} {t('footer.allRightsReserved')}
				</p>
			</div>
		</footer>
	);
}
