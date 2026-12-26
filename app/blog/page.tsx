import { getPostSummaries, paginate } from '../../lib/notion';
import BlogList from './BlogList';

// The page is stored ready-made and refreshed in the background, so visitors never wait for Notion.
// New articles appear within about five minutes. If Notion fails, the last good page stays up.
export const revalidate = 300;

export default async function BlogPage() {
  const { posts, totalPages } = paginate(await getPostSummaries(), 1);
  return <BlogList initialPosts={posts} initialTotalPages={totalPages} />;
}
