'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ALargeSmall, CalendarDays, Menu, X } from 'lucide-react';
import LanguageSwitcher, { LanguageButton } from './LanguageSwitcher';
import ClosureNotice from './ClosureNotice';
import { useLanguage } from '../lib/LanguageContext';

const links = [
	{ id: 'about', href: '/#about', label: 'nav.about' },
	{ id: 'branches', href: '/#branches', label: 'nav.branches' },
	{ id: 'timings-maps', href: '/#timings-maps', label: 'nav.timings' },
	{ id: 'blog', href: '/blog', label: 'nav.blog' },
	{ id: 'contact', href: '/#contact', label: 'nav.contact' },
];

function TextSizeButton() {
	const { t } = useLanguage();
	const [large, setLarge] = useState(false);

	useEffect(() => {
		if (localStorage.getItem('textSize') === 'large') setLarge(true);
	}, []);

	useEffect(() => {
		if (large) document.documentElement.dataset.text = 'large';
		else delete document.documentElement.dataset.text;
	}, [large]);

	return (
		<button
			type="button"
			aria-pressed={large}
			aria-label={t('tools.largerText')}
			title={t('tools.largerText')}
			onClick={() => {
				localStorage.setItem('textSize', large ? 'normal' : 'large');
				setLarge(!large);
			}}
			className={`grid h-11 w-11 place-items-center rounded-full transition-colors ${large ? 'bg-leaf-800 text-white' : 'text-leaf-800 hover:bg-leaf-100'}`}
		>
			<ALargeSmall className="h-6 w-6" aria-hidden="true" />
		</button>
	);
}

export default function Header() {
	const { t } = useLanguage();
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [active, setActive] = useState('');
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 8);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	// Mark the section being read.
	useEffect(() => {
		if (pathname !== '/') {
			setActive(pathname.startsWith('/blog') ? 'blog' : '');
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
			{ rootMargin: '-40% 0px -55% 0px' },
		);
		document.querySelectorAll('main > section[id]').forEach((s) => observer.observe(s));
		return () => observer.disconnect();
	}, [pathname]);

	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
		document.body.style.overflow = 'hidden';
		window.addEventListener('keydown', onKey);
		return () => {
			document.body.style.overflow = '';
			window.removeEventListener('keydown', onKey);
		};
	}, [open]);

	return (
		<>
			<a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3">
				{t('tools.skip')}
			</a>
			<ClosureNotice />
			<header className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled || open ? 'bg-white/95 shadow-card backdrop-blur-md' : 'bg-white'}`}>
				<div className="container-site flex h-20 items-center justify-between gap-3 sm:gap-4">
					<a href="/" className="flex min-w-0 items-center gap-2.5">
						<Image src="/logo.png" alt="" width={64} height={64} priority className="h-16 w-10 flex-none object-cover" />
						<span className="font-display text-base font-semibold leading-tight text-leaf-900 sm:text-lg">{t('tools.brand')}</span>
					</a>

					<nav aria-label={t('tools.menu')} className="hidden items-center gap-1 xl:flex">
						{links.map((link) => (
							<a
								key={link.id}
								href={link.href}
								aria-current={active === link.id ? 'true' : undefined}
								className="group relative whitespace-nowrap px-3 py-2 font-medium text-ink-soft transition-colors hover:text-leaf-900 aria-[current]:text-leaf-900"
							>
								{t(link.label)}
								<span className="absolute inset-x-3 bottom-0 h-0.5 origin-center scale-x-0 rounded-full bg-crimson-600 transition-transform duration-300 group-aria-[current]:scale-x-100" />
							</a>
						))}
					</nav>

					<div className="flex flex-none items-center gap-1.5 sm:gap-3">
						<span className="hidden sm:block"><TextSizeButton /></span>
						<span className="hidden sm:block"><LanguageSwitcher /></span>
						<span className="sm:hidden"><LanguageButton /></span>
						<a href="/#visit" className="btn btn-dark hidden whitespace-nowrap md:inline-flex">
							<CalendarDays className="h-5 w-5" aria-hidden="true" />
							{t('planner.nav')}
						</a>
						<button
							type="button"
							aria-expanded={open}
							aria-controls="mobile-menu"
							aria-label={open ? t('tools.close') : t('tools.menu')}
							onClick={() => setOpen(!open)}
							className="grid h-12 w-12 place-items-center rounded-full bg-leaf-100 text-leaf-900 xl:hidden"
						>
							{open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
						</button>
					</div>
				</div>

				{open && (
					<div id="mobile-menu" className="panel-in absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto bg-white xl:hidden">
						<nav aria-label={t('tools.menu')} className="container-site flex flex-col py-4">
							{links.map((link) => (
								<a key={link.id} href={link.href} onClick={() => setOpen(false)} className="border-b border-leaf-100 py-4 font-display text-2xl font-medium text-leaf-900">
									{t(link.label)}
								</a>
							))}
							<a href="/#visit" onClick={() => setOpen(false)} className="btn btn-primary mt-6">
								<CalendarDays className="h-5 w-5" aria-hidden="true" />
								{t('planner.nav')}
							</a>
							<div className="mt-6 flex items-center justify-between sm:hidden">
								<LanguageSwitcher />
								<TextSizeButton />
							</div>
						</nav>
					</div>
				)}
			</header>
		</>
	);
}
