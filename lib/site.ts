import type { BlogPost } from './notion';

/** The address visitors end up on: dawakhanaa.pk redirects to www. */
export const siteUrl = 'https://www.dawakhanaa.pk';

/** Changes when the article is edited, so a replaced photo shows up at once. */
export function articleImagePath(post: Pick<BlogPost, 'id' | 'updatedAt'>): string {
	return `/blog-image/${post.id}?v=${Date.parse(post.updatedAt) || 0}`;
}

/** The one address search engines should list for an article in a language. */
export function articlePath(post: Pick<BlogPost, 'slug'>, language: 'en' | 'ur'): string {
	const { en, ur } = post.slug;
	return language === 'ur'
		? `/blog/${encodeURIComponent(ur || en)}?lang=ur`
		: `/blog/${encodeURIComponent(en || ur)}`;
}
