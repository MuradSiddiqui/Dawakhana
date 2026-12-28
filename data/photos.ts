import type { Branch } from './branches';

/** Photos shown in each clinic's panel. The first one is the main photo. */
export const branchPhotos: Record<Branch['id'], string[]> = {
	karachi: [
		'/images/branches/karachi.jpg',
		'/images/branches/karachi-storefront.jpg',
		'/images/branches/karachi-reception.jpg',
		'/images/branches/karachi-consultation-room.jpg',
	],
	hyderabad: ['/images/branches/hyderabad.jpg'],
	mirpurkhas: ['/images/branches/mirpurkhas-sign.jpg', '/images/branches/mirpurkhas 3.jpg'],
	dadu: ['/images/branches/dadu.jpg', '/images/branches/dadu 2.jpg'],
};
