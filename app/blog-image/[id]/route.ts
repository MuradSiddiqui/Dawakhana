import { getFeaturedImageUrl } from '../../../lib/notion';

/**
 * A lasting address for each article photo. Notion's own links change and expire every hour,
 * which would stop the resized copies from being cached.
 */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
	const url = await getFeaturedImageUrl((await params).id);
	if (!url) return new Response('Not found', { status: 404 });

	const image = await fetch(url, { cache: 'no-store' });
	const type = image.headers.get('content-type') ?? '';
	if (!image.ok || !type.startsWith('image/')) return new Response('Image unavailable', { status: 502 });

	return new Response(image.body, {
		headers: { 'Content-Type': type, 'Cache-Control': 'public, max-age=86400, s-maxage=2592000' },
	});
}
