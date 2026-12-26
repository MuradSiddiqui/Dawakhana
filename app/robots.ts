import type { MetadataRoute } from 'next';
import { siteUrl } from '../lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: '*',
				allow: '/',
				disallow: ['/api/', '/admin/'],
			},
			{
				userAgent: 'Googlebot',
				allow: '/',
				crawlDelay: 0,
			},
			{
				userAgent: 'Bingbot',
				allow: '/',
				crawlDelay: 0,
			},
		],
		sitemap: `${siteUrl}/sitemap.xml`,
		host: siteUrl,
	};
} 