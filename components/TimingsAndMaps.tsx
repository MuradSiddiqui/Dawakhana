'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { Check, ExternalLink, Facebook, MapPin, Phone, Share2 } from 'lucide-react';
import { branches, type Branch } from '../data/branches';
import { branchPhotos } from '../data/photos';
import { useBranch } from '../lib/BranchContext';
import { useLanguage } from '../lib/LanguageContext';
import { DAY_KEYS, formatSession, WEEK, weeklySessions, type Now } from '../lib/schedule';
import { useNow } from '../lib/useNow';
import { telUrl } from '../lib/whatsapp';
import StatusLine from './StatusLine';

// The bars run from the earliest opening to the latest closing across all clinics.
const all = branches.flatMap((b) => WEEK.flatMap((d) => weeklySessions(b, d)));
const dayStart = Math.min(...all.map((s) => s.start));
const daySpan = Math.max(...all.map((s) => s.end)) - dayStart;

function Hours({ branch, now }: { branch: Branch; now: Now | null }) {
	const { t } = useLanguage();
	return (
		<ul className="mt-4">
			{WEEK.map((day, row) => {
				const sessions = weeklySessions(branch, day);
				const today = day === now?.weekday;
				return (
					<li key={day} aria-current={today ? 'date' : undefined} className={`flex items-center gap-4 rounded-xl px-3 py-1.5 sm:py-2 ${today ? 'bg-leaf-100' : ''}`}>
						<span className={`w-16 flex-none ${sessions.length ? 'font-semibold text-leaf-900' : 'text-ink-soft'}`}>{t(`common.${DAY_KEYS[day]}`)}</span>
						<span className="relative hidden h-2 flex-1 rounded-full bg-leaf-100 sm:block" aria-hidden="true" dir="ltr">
							{sessions.map((s) => (
								<span
									key={s.start}
									className="bar absolute inset-y-0 origin-left rounded-full bg-leaf-500"
									style={{ left: `${((s.start - dayStart) / daySpan) * 100}%`, width: `${((s.end - s.start) / daySpan) * 100}%`, '--i': row } as React.CSSProperties}
								/>
							))}
						</span>
						<span className="ms-auto w-44 flex-none text-end">
							{sessions.length ? (
								sessions.map((s) => (
									<bdi key={s.start} dir="ltr" className="block whitespace-nowrap font-semibold tabular-nums rtl:text-left text-leaf-900">{formatSession(s)}</bdi>
								))
							) : (
								<span className="text-ink-soft">{t('common.closed')}</span>
							)}
						</span>
					</li>
				);
			})}
		</ul>
	);
}

function ShareButton({ branch }: { branch: Branch }) {
	const { t } = useLanguage();
	const [copied, setCopied] = useState(false);

	const share = async () => {
		const data = { title: `${t('tools.brand')} – ${t(`cities.${branch.id}`)}`, text: branch.phone, url: branch.gmapUrl };
		try {
			if (navigator.share) return await navigator.share(data);
			await navigator.clipboard.writeText(`${data.title}\n${data.text}\n${data.url}`);
			setCopied(true);
			setTimeout(() => setCopied(false), 2500);
		} catch {
			// The visitor closed the share sheet.
		}
	};

	return (
		<button type="button" onClick={share} className="btn btn-line">
			{copied ? <Check className="h-5 w-5" aria-hidden="true" /> : <Share2 className="h-5 w-5" aria-hidden="true" />}
			<span aria-live="polite">{copied ? t('tools.copied') : t('tools.share')}</span>
		</button>
	);
}

function BranchPanel({ branch, active, now }: { branch: Branch; active: boolean; now: Now | null }) {
	const { t } = useLanguage();
	const city = t(`cities.${branch.id}`);

	return (
		<div role="tabpanel" id={`panel-${branch.id}`} aria-labelledby={branch.id} hidden={!active} className="panel-in mt-6 rounded-[2rem] bg-white p-5 shadow-card sm:p-8 lg:p-10">
			<div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
				<div>
					<h3 className="font-display text-3xl font-semibold tracking-tight text-leaf-900">{city}</h3>
					<p className="mt-1 text-lg text-ink-soft">{t(`addresses.${branch.id}`)}</p>
					<p className="mt-1 text-lg"><StatusLine branch={branch} now={now} /></p>
				</div>
				<div className="grid w-full grid-cols-2 gap-2.5 [&>*]:px-4 sm:flex sm:[&>*]:px-6 sm:w-auto sm:flex-wrap">
					<a href={telUrl(branch.phone)} className="btn btn-dark col-span-2" aria-label={`Call ${branch.city}`}>
						<Phone className="h-5 w-5" aria-hidden="true" />
						{t('branches.call')} <bdi dir="ltr">{branch.phone}</bdi>
					</a>
					<a href={branch.gmapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line col-span-2">
						<MapPin className="h-5 w-5" aria-hidden="true" />
						{t('branches.directions')}
					</a>
					{branch.facebookUrl && (
						<a href={branch.facebookUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
							<Facebook className="h-5 w-5" aria-hidden="true" />
							Facebook
						</a>
					)}
					<ShareButton branch={branch} />
				</div>
			</div>

			<div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
				<div>
					<h4 className="font-display text-xl font-semibold text-leaf-900">{t('branches.openingHours')}</h4>
					<Hours branch={branch} now={now} />
				</div>
				<div className="relative min-h-[19rem] sm:min-h-[22rem] overflow-clip rounded-2xl bg-leaf-100">
					<iframe
						// The Mirpurkhas entry has leftover iframe attributes after the address.
						src={branch.gmapEmbedUrl.split('"')[0]}
						title={`${branch.city} Clinic Location`}
						loading="lazy"
						allowFullScreen
						className="absolute inset-0 h-full w-full border-0"
					/>
					<div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl bg-white p-3 shadow-card">
						<div className="min-w-0">
							<p className="font-semibold text-leaf-900">{city} {t('tools.clinicLabel')}</p>
							<p className="text-sm text-ink-soft">{t('tools.preciseLocation')}</p>
						</div>
						<a href={branch.gmapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-dark flex-none px-4">
							<ExternalLink className="h-4 w-4" aria-hidden="true" />
							{t('tools.openMap')}
						</a>
					</div>
				</div>
			</div>

			<h4 className="mt-10 font-display text-xl font-semibold text-leaf-900">{t('tools.photos')}</h4>
			<ul className="no-scrollbar -mx-5 mt-4 flex snap-x scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:px-0">
				{branchPhotos[branch.id].map((src) => (
					<li key={src} className="flex-none snap-start">
						<a href={encodeURI(src)} target="_blank" rel="noopener noreferrer" className="group block overflow-clip rounded-2xl">
							<Image src={src} alt={`Mufeed e aam Dawakhana ${branch.city}`} width={384} height={384} className="h-56 w-auto max-w-[80vw] object-cover transition-transform duration-500 group-hover:scale-105 sm:h-64" />
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}

export default function TimingsAndMaps() {
	const { t, isRTL } = useLanguage();
	const { selected, select } = useBranch();
	const now = useNow();
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const index = branches.indexOf(selected);

	const onKeyDown = (e: React.KeyboardEvent) => {
		const step = { ArrowRight: isRTL ? -1 : 1, ArrowLeft: isRTL ? 1 : -1 }[e.key];
		if (!step) return;
		e.preventDefault();
		const next = (index + step + branches.length) % branches.length;
		select(branches[next].id);
		tabs.current[next]?.focus();
	};

	return (
		<div className="container-site">
			<h2 className="section-title">{t('timings.title')}</h2>
			<p className="mt-3 text-lg text-ink-soft">{t('timings.subtitle')}</p>

			<div role="tablist" aria-label={t('timings.title')} onKeyDown={onKeyDown} className="relative mt-8 grid grid-cols-2 gap-1 rounded-3xl bg-leaf-100 p-1.5 sm:grid-cols-4">
				<span
					aria-hidden="true"
					className="absolute inset-y-1.5 start-1.5 hidden w-[calc((100%-.75rem-.75rem)/4)] rounded-[1.15rem] bg-white shadow-sm transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] sm:block"
					style={{ transform: `translateX(calc(${isRTL ? -index : index} * (100% + .25rem)))` }}
				/>
				{branches.map((branch, i) => (
					<button
						key={branch.id}
						ref={(el) => { tabs.current[i] = el; }}
						id={branch.id}
						type="button"
						role="tab"
						aria-selected={branch === selected}
						aria-controls={`panel-${branch.id}`}
						tabIndex={branch === selected ? 0 : -1}
						onClick={() => select(branch.id)}
						className={`relative min-h-[3.25rem] scroll-mt-5 rounded-[1.15rem] px-3 font-display text-lg font-medium transition-colors ${branch === selected ? 'bg-white text-leaf-900 sm:bg-transparent' : 'text-ink-soft hover:text-leaf-900'}`}
					>
						{t(`cities.${branch.id}`)}
					</button>
				))}
			</div>

			{branches.map((branch) => (
				<BranchPanel key={branch.id} branch={branch} active={branch === selected} now={now} />
			))}
		</div>
	);
}
