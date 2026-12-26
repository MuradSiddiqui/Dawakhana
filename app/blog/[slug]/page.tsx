import type { Metadata } from 'next';
import { cache } from 'react';
import { getAvailableLanguages, getBlogPost } from '../../../lib/notion';
import { articleImagePath, articlePath } from '../../../lib/site';
import BlogArticle from './BlogArticle';

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string | string[] }>;
}

// Shared by the metadata and the page, so each visit asks Notion once.
const loadPost = cache((slug: string) => getBlogPost(decodeURIComponent(slug)));

const requestedLanguage = (lang?: string | string[]) => (lang === 'en' || lang === 'ur' ? lang : undefined);

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const post = await loadPost((await params).slug);
  // Do not name another page as the main version when the article cannot be loaded.
  if (!post) return { alternates: {} };

  const available = getAvailableLanguages(post);
  const requested = requestedLanguage((await searchParams).lang) ?? 'en';
  const language = available.includes(requested) ? requested : available[0] ?? 'en';

  const title = post.title[language];
  const description = post.seoDescription[language] || post.content[language].replace(/\s+/g, ' ').slice(0, 155);
  const url = articlePath(post, language);
  // The resized copy: chat apps skip previews of very large photos.
  const image = post.featuredImage ? `/_next/image?url=${encodeURIComponent(articleImagePath(post))}&w=1080&q=75` : '/logo.png';

  return {
    title,
    description,
    keywords: post.tags[language],
    alternates: {
      canonical: url,
      languages: Object.fromEntries(available.map((lang) => [lang, articlePath(post, lang)])),
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url,
      siteName: 'Mufeed e aam Dawakhana',
      locale: language === 'ur' ? 'ur_PK' : 'en_PK',
      publishedTime: post.publishDate || undefined,
      modifiedTime: post.updatedAt,
      images: [{ url: image, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function BlogPostPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const post = await loadPost(slug);
  return <BlogArticle slug={slug} initialPost={post} urlLanguage={requestedLanguage((await searchParams).lang)} />;
}
