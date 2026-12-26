import { branches, type Branch } from '../data/branches';
import { closures, type Closure } from '../data/closures';

/** Everything here works in Pakistan time (UTC+5, no daylight saving), wherever the visitor is. */
const PKT_OFFSET_MS = 5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

const DAY_CODES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
export const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const;

/** Monday-first order, as used in the clinic timetable. */
export const WEEK = [1, 2, 3, 4, 5, 6, 0];

/** Minutes since midnight. */
export type Session = { start: number; end: number };

/** `day` is midnight of the Pakistani calendar date, expressed as a UTC timestamp. */
export type Now = { day: number; weekday: number; minutes: number };

export type Visit = { branch: Branch; day: number; session: Session };

export type Status =
	| { state: 'open'; until: number }
	| { state: 'later'; from: number }
	| { state: 'closed'; next: Visit | null };

export function pakistanNow(ms = Date.now()): Now {
	const shifted = ms + PKT_OFFSET_MS;
	const day = Math.floor(shifted / DAY_MS) * DAY_MS;
	return { day, weekday: new Date(day).getUTCDay(), minutes: Math.floor((shifted - day) / 60000) };
}

const isoDate = (day: number) => new Date(day).toISOString().slice(0, 10);

function toMinutes(text: string): number {
	const match = text.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
	if (!match) return NaN;
	const hour = (Number(match[1]) % 12) + (match[3].toUpperCase() === 'PM' ? 12 : 0);
	return hour * 60 + Number(match[2]);
}

export function formatMinutes(minutes: number): string {
	const hour = Math.floor(minutes / 60);
	return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`;
}

export const formatSession = (s: Session) => `${formatMinutes(s.start)} – ${formatMinutes(s.end)}`;

/** Regular weekly sessions, ignoring holidays. */
export function weeklySessions(branch: Branch, weekday: number): Session[] {
	const hours = branch.hours.find((h) => h.day === DAY_CODES[weekday]);
	if (!hours || hours.open === 'Closed') return [];
	const text = hours.close ? `${hours.open} – ${hours.close}` : hours.open;
	return text
		.split(',')
		.map((range) => {
			const [start, end] = range.split(/[–-]/).map(toMinutes);
			return { start, end };
		})
		.filter((s) => s.end > s.start);
}

export const branchesOn = (weekday: number) => branches.filter((b) => weeklySessions(b, weekday).length > 0);

function closureOn(branch: Branch, day: number): Closure | undefined {
	const date = isoDate(day);
	return closures.find((c) => date >= c.from && date <= c.to && (!c.branchIds || c.branchIds.includes(branch.id)));
}

/** Sessions on a real calendar date, with holidays removed. */
export function sessionsOn(branch: Branch, day: number): Session[] {
	return closureOn(branch, day) ? [] : weeklySessions(branch, new Date(day).getUTCDay());
}

/** Sessions that have not finished yet, soonest first. */
export function upcomingVisits(branch: Branch, now: Now, days = 28): Visit[] {
	const visits: Visit[] = [];
	for (let i = 0; i < days; i++) {
		const day = now.day + i * DAY_MS;
		for (const session of sessionsOn(branch, day)) {
			if (i > 0 || session.end > now.minutes) visits.push({ branch, day, session });
		}
	}
	return visits;
}

export function branchStatus(branch: Branch, now: Now): Status {
	const next = upcomingVisits(branch, now)[0] ?? null;
	if (next && next.day === now.day) {
		return next.session.start <= now.minutes
			? { state: 'open', until: next.session.end }
			: { state: 'later', from: next.session.start };
	}
	return { state: 'closed', next };
}

/** The clinic that is open now, or the one that opens next. */
export function nextVisit(now: Now): Visit | null {
	return (
		branches
			.map((b) => upcomingVisits(b, now)[0])
			.filter(Boolean)
			.sort((a, b) => a.day - b.day || a.session.start - b.session.start)[0] ?? null
	);
}

/** A closure that is running or starts within `days`. */
export function closureNotice(now: Now, days = 10): Closure | undefined {
	const today = isoDate(now.day);
	const horizon = isoDate(now.day + days * DAY_MS);
	return closures.find((c) => c.to >= today && c.from <= horizon);
}

export const daysBetween = (now: Now, day: number) => Math.round((day - now.day) / DAY_MS);

export function formatDate(day: number | string, language: 'en' | 'ur', style: 'short' | 'long' = 'short'): string {
	return new Date(day).toLocaleDateString(language === 'ur' ? 'ur-PK' : 'en-GB', {
		timeZone: 'UTC',
		day: 'numeric',
		month: style === 'long' ? 'long' : 'short',
		...(style === 'long' ? { weekday: 'long', year: 'numeric' } : {}),
	});
}

/** Calendar file for a visit, so the phone can remind the patient. */
export function visitIcs({ branch, day, session }: Visit): string {
	const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
	const at = (minutes: number) => stamp(day + minutes * 60000 - PKT_OFFSET_MS);
	return [
		'BEGIN:VCALENDAR',
		'VERSION:2.0',
		'PRODID:-//Mufeed e aam Dawakhana//Visit//EN',
		'BEGIN:VEVENT',
		`UID:${branch.id}-${at(session.start)}@dawakhanaa.pk`,
		`DTSTAMP:${stamp(Date.now())}`,
		`DTSTART:${at(session.start)}`,
		`DTEND:${at(session.end)}`,
		`SUMMARY:Mufeed e aam Dawakhana - ${branch.city}`,
		`LOCATION:${branch.address.replace(/,/g, '\\,')}`,
		`DESCRIPTION:Phone: ${branch.phone}\\nMap: ${branch.gmapUrl}`,
		'BEGIN:VALARM',
		'ACTION:DISPLAY',
		'DESCRIPTION:Clinic visit',
		'TRIGGER:-PT3H',
		'END:VALARM',
		'END:VEVENT',
		'END:VCALENDAR',
	].join('\r\n');
}
