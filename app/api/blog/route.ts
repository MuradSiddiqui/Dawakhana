import { NextResponse } from 'next/server';
import { getBlogPosts, getPostSummaries, paginate } from '../../../lib/notion';

// Kept close to visitors for five minutes, then refreshed in the background.
const headers = { 'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400' };

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    if (searchParams.get('paginated') === 'true') {
      const page = Math.max(1, parseInt(searchParams.get('page') || '1') || 1);
      return NextResponse.json(paginate(await getPostSummaries(), page), { headers });
    }

    return NextResponse.json(await getBlogPosts());
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return NextResponse.json({ error: 'Failed to fetch blog posts' }, { status: 500 });
  }
}
