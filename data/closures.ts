/**
 * Holiday closures.
 *
 * Add an entry here when the clinics close for Eid or any other holiday.
 * The live "open now" status and the visit planner skip these dates, and a
 * notice bar appears on the site from 10 days before. The weekly timetable
 * itself does not change.
 *
 * Dates are inclusive, in Pakistan time, written as YYYY-MM-DD.
 * Leave `branchIds` out to close every clinic.
 *
 * Example:
 *   { from: '2026-05-26', to: '2026-05-29', reason: { en: 'Eid ul Adha', ur: 'عیدالاضحیٰ' } },
 */
import type { Branch } from './branches';

export type Closure = {
	from: string;
	to: string;
	reason: { en: string; ur: string };
	branchIds?: Branch['id'][];
};

export const closures: Closure[] = [];
