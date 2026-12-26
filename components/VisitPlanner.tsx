'use client';
import { useState } from 'react';
import Image from 'next/image';
import { CalendarPlus, MessageCircle } from 'lucide-react';
import { branches } from '../data/branches';
import { useBranch } from '../lib/BranchContext';
import { useLanguage } from '../lib/LanguageContext';
import { DAY_KEYS, formatDate, formatSession, upcomingVisits, visitIcs, type Visit } from '../lib/schedule';
import { useNow } from '../lib/useNow';
import { telUrl, whatsappUrl } from '../lib/whatsapp';

const visitKey = (v: Visit) => `${v.branch.id}-${v.day}-${v.session.start}`;

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
	return (
		<fieldset className="mt-8 first:mt-0">
			<legend className="flex items-center gap-3 font-display text-xl font-semibold text-white">
				<span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-star-400 text-base text-leaf-950" style={{ lineHeight: 1 }}>{number}</span>
				{title}
			</legend>
			<div className="mt-4">{children}</div>
		</fieldset>
	);
}

export default function VisitPlanner() {
	const { t, language } = useLanguage();
	const { selected, select } = useBranch();
	const now = useNow();
	const [choice, setChoice] = useState('');
	const [name, setName] = useState('');
	const [note, setNote] = useState('');

	const visits = now ? upcomingVisits(selected, now).slice(0, 6) : [];
	const visit = visits.find((v) => visitKey(v) === choice) ?? visits[0];
	const city = t(`cities.${selected.id}`);

	const message = () =>
		[
			t('planner.greeting'),
			'',
			`*${t('planner.clinic')}:* ${city}`,
			`*${t('planner.day')}:* ${formatDate(visit.day, language, 'long')}`,
			`*${t('planner.time')}:* ${formatSession(visit.session)}`,
			`*${t('planner.patient')}:* ${name.trim()}`,
			...(note.trim() ? [`*${t('contact.message')}:* ${note.trim()}`] : []),
		].join('\n');

	const send = (e: React.FormEvent) => {
		e.preventDefault();
		if (visit) window.open(whatsappUrl(message()), '_blank', 'noopener');
	};

	const saveToCalendar = () => {
		const url = URL.createObjectURL(new Blob([visitIcs(visit)], { type: 'text/calendar' }));
		const link = Object.assign(document.createElement('a'), { href: url, download: `dawakhana-${selected.id}.ics` });
		link.click();
		setTimeout(() => URL.revokeObjectURL(url), 1000);
	};

	const chip = 'cursor-pointer rounded-2xl border border-white/25 px-4 py-3 text-white transition-colors hover:border-white/60 has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-leaf-900 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-star-400';

	const rows = [
		[t('planner.clinic'), city],
		[t('planner.day'), visit ? formatDate(visit.day, language, 'long') : '–'],
		[t('planner.time'), visit ? <bdi key="time" dir="ltr">{formatSession(visit.session)}</bdi> : '–'],
		[t('planner.patient'), name.trim() || '–'],
	];

	return (
		<div className="bg-leaf-900 py-14 text-white sm:py-20 lg:py-28">
			<form onSubmit={send} className="container-site">
				<h2 className="section-title !text-white">{t('planner.title')}</h2>
				<p className="mt-4 max-w-[58ch] text-lg text-leaf-100">{t('planner.intro')}</p>

				<div className="mt-8 grid items-start gap-10 sm:mt-12 sm:gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
					<div className="min-w-0">
						<Step number={1} title={t('planner.stepClinic')}>
							<div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
								{branches.map((b) => (
									<label key={b.id} className={`${chip} text-center font-semibold`}>
										<input type="radio" name="visit-branch" className="sr-only" checked={b === selected} onChange={() => select(b.id)} />
										{t(`cities.${b.id}`)}
									</label>
								))}
							</div>
						</Step>

						<Step number={2} title={t('planner.stepDay')}>
							{now && !visits.length && <p className="text-lg text-leaf-100">{t('planner.noDates')}</p>}
							<div className="grid min-h-[12rem] grid-cols-2 content-start gap-3 md:grid-cols-3">
								{visits.map((v) => (
									<label key={visitKey(v)} className={`${chip} panel-in`}>
										<input type="radio" name="visit-day" className="sr-only" checked={v === visit} onChange={() => setChoice(visitKey(v))} />
										<span className="block font-display text-lg font-semibold">
											{t(`common.${DAY_KEYS[new Date(v.day).getUTCDay()]}`)} {formatDate(v.day, language)}
										</span>
										<bdi dir="ltr" className="block text-sm opacity-85 rtl:text-right">{formatSession(v.session)}</bdi>
									</label>
								))}
							</div>
						</Step>

						<Step number={3} title={t('planner.stepName')}>
							<div className="grid gap-4">
								<input className="field" aria-label={t('planner.stepName')} autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t('planner.namePlaceholder')} />
								<label className="block">
									<span className="mb-2 block text-leaf-100">{t('planner.note')}</span>
									<textarea className="field resize-none" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('planner.notePlaceholder')} />
								</label>
							</div>
						</Step>
					</div>

					<div className="lg:sticky lg:top-28">
						<div className="slip rounded-t-3xl bg-white px-6 pb-10 pt-6 text-ink sm:px-8">
							<div className="flex items-center gap-4 border-b border-dashed border-leaf-300 pb-5">
								<Image src="/logo.png" alt="" width={80} height={80} className="h-20 w-12 object-cover" />
								<div>
									<p className="font-display text-xl font-semibold text-leaf-900">{t('planner.slip')}</p>
									<p className="text-ink-soft">{t('tools.brand')}</p>
								</div>
							</div>
							<dl className="divide-y divide-leaf-100" aria-live="polite">
								{rows.map(([label, value], i) => (
									<div key={i} className="flex items-baseline justify-between gap-6 py-3">
										<dt className="flex-none text-ink-soft">{label}</dt>
										<dd className="min-w-0 break-words text-end font-semibold text-leaf-900">{value}</dd>
									</div>
								))}
								<div className="flex items-baseline justify-between gap-6 py-3">
									<dt className="text-ink-soft">{t('planner.phone')}</dt>
									<dd className="font-semibold"><a href={telUrl(selected.phone)} dir="ltr" className="-my-2.5 inline-block py-2.5 text-leaf-700 underline underline-offset-4">{selected.phone}</a></dd>
								</div>
							</dl>
							<div className="mt-5 grid gap-3">
								<button type="submit" disabled={!visit} className="btn btn-primary disabled:opacity-50">
									<MessageCircle className="h-5 w-5" aria-hidden="true" />
									{t('planner.send')}
								</button>
								<button type="button" disabled={!visit} onClick={saveToCalendar} className="btn btn-line disabled:opacity-50">
									<CalendarPlus className="h-5 w-5" aria-hidden="true" />
									{t('planner.calendar')}
								</button>
							</div>
							<p className="mt-5 text-ink-soft">{t('planner.confirm')}</p>
						</div>
					</div>
				</div>
			</form>
		</div>
	);
}
