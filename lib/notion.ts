import { Client } from '@notionhq/client';
import { unstable_cache } from 'next/cache';
import { articleImagePath } from './site';

// Initialize Notion client
const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

// Your Notion database ID
const DATABASE_ID = process.env.NOTION_DATABASE_ID || '';

export interface BlogPost {
  id: string;
  title: {
    en: string;
    ur: string;
  };
  content: {
    en: string;
    ur: string;
  };
  featuredImage?: string;
  publishDate: string;
  status: 'Draft' | 'Published';
  seoDescription: {
    en: string;
    ur: string;
  };
  tags: {
    en: string[];
    ur: string[];
  };
  slug: {
    en: string;
    ur: string;
  };
  createdAt: string;
  updatedAt: string;
  language: 'en' | 'ur' | 'both';
}

const hasCredentials = () => {
  if (process.env.NOTION_TOKEN && process.env.NOTION_DATABASE_ID) return true;
  console.warn('Notion credentials not configured');
  return false;
};

// Notion returns at most 100 articles at a time, so keep asking until there are no more.
async function queryPublishedPosts(): Promise<BlogPost[]> {
  if (!hasCredentials()) return [];

  const pages: any[] = [];
  let cursor: string | undefined;
  do {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      start_cursor: cursor,
      filter: { property: 'Status', select: { equals: 'Published' } },
      sorts: [{ property: 'Publish Date', direction: 'descending' }],
    });
    pages.push(...response.results);
    cursor = response.next_cursor ?? undefined;
  } while (cursor);

  return pages.map(transformNotionPage);
}

// Fetch all published blog posts
export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    return await queryPublishedPosts();
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
}

// Only what the article cards show, which is about a tenth of the full articles.
// Errors are passed on, so an empty list is never stored in place of a good one.
export async function getPostSummaries(): Promise<BlogPost[]> {
  return (await queryPublishedPosts()).map((post) => ({
    ...post,
    content: { en: post.content.en.slice(0, 120), ur: post.content.ur.slice(0, 120) },
    featuredImage: post.featuredImage && articleImagePath(post),
  }));
}

export function paginate(posts: BlogPost[], page: number, limit = 6) {
  return {
    posts: posts.slice((page - 1) * limit, page * limit),
    totalPages: Math.ceil(posts.length / limit),
    currentPage: page,
    totalPosts: posts.length,
  };
}

const matchesSlug = (slug: string) => (post: BlogPost) => post.slug.en === slug || post.slug.ur === slug;

// Remembered for five minutes per article, so repeat visits do not wait for Notion.
const findPost = unstable_cache(
  async (slug: string): Promise<BlogPost | null> => {
    const response = await notion.databases.query({
      database_id: DATABASE_ID,
      filter: {
        or: ['Slug (English)', 'Slug (Urdu)'].flatMap((property) =>
          [slug, `/${slug}`].map((equals) => ({ property, rich_text: { equals } }))
        ),
      },
    });
    const found = response.results.map(transformNotionPage).find(matchesSlug(slug));
    // Slugs typed with mixed formatting in Notion can escape the filter above.
    return found ?? (await queryPublishedPosts()).find(matchesSlug(slug)) ?? null;
  },
  ['blog-post'],
  { revalidate: 300 }
);

// Fetch a single blog post by slug
export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (!hasCredentials()) return null;
  try {
    return await findPost(slug);
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
}

// Current link to an article's photo. Only pages of the blog database are served.
export async function getFeaturedImageUrl(id: string): Promise<string | null> {
  if (!DATABASE_ID || !/^[0-9a-f]{8}(-?[0-9a-f]{4}){3}-?[0-9a-f]{12}$/i.test(id)) return null;
  try {
    const page: any = await notion.pages.retrieve({ page_id: id });
    const plain = (value = '') => value.replace(/-/g, '');
    if (plain(page.parent?.database_id) !== plain(DATABASE_ID)) return null;
    return page.properties['Featured Image']?.files?.[0]?.file?.url ?? null;
  } catch (error) {
    console.error('Error fetching blog image:', error);
    return null;
  }
}

// Transform Notion page to our BlogPost interface
function transformNotionPage(page: any): BlogPost {
  const properties = page.properties;
  
  // Extract English content
  const enTitle = properties['Title (English)']?.title?.[0]?.plain_text || '';
  const enContent = properties['Content (English)']?.rich_text?.map((block: any) => block.plain_text).join('') || '';
  const enSeoDescription = properties['SEO Description (English)']?.rich_text?.map((block: any) => block.plain_text).join('') || '';
  const enTags = properties['Tags (English)']?.multi_select?.map((tag: any) => tag.name) || [];
  const enSlug = properties['Slug (English)']?.rich_text?.[0]?.plain_text || '';
  
  // Extract Urdu content
  const urTitle = properties['Title (Urdu)']?.rich_text?.[0]?.plain_text || '';
  const urContent = properties['Content (Urdu)']?.rich_text?.map((block: any) => block.plain_text).join('') || '';
  const urSeoDescription = properties['SEO Description (Urdu)']?.rich_text?.map((block: any) => block.plain_text).join('') || '';
  const urTags = properties['Tags (Urdu)']?.multi_select?.map((tag: any) => tag.name) || [];
  const urSlug = properties['Slug (Urdu)']?.rich_text?.[0]?.plain_text || '';
  
  // Clean slugs
  const cleanEnSlug = enSlug.startsWith('/') ? enSlug.substring(1) : enSlug;
  const cleanUrSlug = urSlug.startsWith('/') ? urSlug.substring(1) : urSlug;
  
  // Determine language availability
  const hasEnglish = enTitle && enContent;
  const hasUrdu = urTitle && urContent;
  let postLanguage: 'en' | 'ur' | 'both' = 'en';
  
  if (hasEnglish && hasUrdu) {
    postLanguage = 'both';
  } else if (hasUrdu) {
    postLanguage = 'ur';
  }

  return {
    id: page.id,
    title: {
      en: enTitle,
      ur: urTitle
    },
    content: {
      en: enContent,
      ur: urContent
    },
    featuredImage: properties['Featured Image']?.files?.[0]?.file?.url || '',
    publishDate: properties['Publish Date']?.date?.start || '',
    status: properties.Status?.select?.name || 'Draft',
    seoDescription: {
      en: enSeoDescription,
      ur: urSeoDescription
    },
    tags: {
      en: enTags,
      ur: urTags
    },
    slug: {
      en: cleanEnSlug,
      ur: cleanUrSlug
    },
    createdAt: page.created_time,
    updatedAt: page.last_edited_time,
    language: postLanguage
  };
}

// Generate slug from title
export function generateSlug(title: string, language: 'en' | 'ur' = 'en'): string {
  if (language === 'ur') {
    // For Urdu, use transliteration or keep as is
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Get available languages for a post
export function getAvailableLanguages(post: BlogPost): ('en' | 'ur')[] {
  const languages: ('en' | 'ur')[] = [];
  
  if (post.title.en && post.content.en) {
    languages.push('en');
  }
  
  if (post.title.ur && post.content.ur) {
    languages.push('ur');
  }
  
  return languages;
}