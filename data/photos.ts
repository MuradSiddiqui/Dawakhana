import type { Branch } from './branches';

/** Photos shown in each clinic's panel. The first one is the main photo. */
export const branchPhotos: Record<Branch['id'], string[]> = {
	karachi: ['/images/branches/karachi 4.jpg', '/images/branches/karachi 3.jpg', '/images/branches/karachi.jpg'],
	hyderabad: ['/images/branches/hyderabad.jpg'],
	mirpurkhas: ['/images/branches/mirpurkhas-sign.jpg', '/images/branches/mirpurkhas 3.jpg'],
	dadu: ['/images/branches/dadu.jpg', '/images/branches/dadu 2.jpg'],
};
