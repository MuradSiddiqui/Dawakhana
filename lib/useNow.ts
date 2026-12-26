'use client';
import { useEffect, useState } from 'react';
import { pakistanNow, type Now } from './schedule';

/** Pakistan time, refreshed every 30 seconds. Null until mounted, because pages are prerendered. */
export function useNow(): Now | null {
	const [now, setNow] = useState<Now | null>(null);
	useEffect(() => {
		const tick = () => setNow(pakistanNow());
		tick();
		const timer = setInterval(tick, 30000);
		return () => clearInterval(timer);
	}, []);
	return now;
}
