import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ArticleImage from './ArticleImage';
import type { BlogPost } from '../lib/notion';

interface BlogCardProps {
  post: BlogPost;
  language: 'en' | 'ur';
  /** For the first card: fetch its photo right away. */
  priority?: boolean;
}

export default function BlogCard({ post, language, priority }: BlogCardProps) {
  const availableLanguages = getAvailableLanguages(post);

  const publishDate = new Date(post.publishDate).toLocaleDateString(
    language === 'ur' ? 'ur-PK' : 'en-US',
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC',
    }
  );

  const title = post.title[language] || post.title.en || post.title.ur;
  const description = post.seoDescription[language] || post.content[language]?.substring(0, 120) || '';
  const tags = post.tags[language] || [];
  const slug = post.slug[language] || post.slug.en || post.slug.ur;

  return (
    <article className="reveal group relative flex h-full flex-col overflow-clip rounded-3xl bg-white shadow-card transition-shadow duration-500 hover:shadow-lift">
      {post.featuredImage && (
        <div className="relative aspect-[6/5] overflow-clip bg-leaf-100">
          <ArticleImage
            post={post}
            alt={title}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {availableLanguages.length > 1 && (
            <div dir="ltr" className="absolute end-3 top-3 flex gap-1">
              {availableLanguages.map((lang) => (
                <span
                  key={lang}
                  lang="en"
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${lang === language ? 'bg-leaf-800 text-white' : 'bg-white/90 text-ink'}`}
                >
                  {lang.toUpperCase()}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <p className="flex flex-wrap gap-x-4 text-ink-soft">
          <span suppressHydrationWarning>{publishDate}</span>
          {tags.length > 0 && <span className="font-semibold text-leaf-600">{tags[0]}</span>}
        </p>
        <h2 className="mt-3 line-clamp-2 font-display text-xl font-semibold leading-snug text-leaf-900">
          {/* The link covers the whole card. */}
          <Link href={`/blog/${slug}?lang=${language}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h2>
        <p className="mt-3 line-clamp-3 text-ink-soft">{description}...</p>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-crimson-600">
          {language === 'ur' ? 'مزید پڑھیں' : 'Read More'}
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

// Helper function to get available languages
function getAvailableLanguages(post: BlogPost): ('en' | 'ur')[] {
  const languages: ('en' | 'ur')[] = [];
  
  if (post.title.en && post.content.en) {
    languages.push('en');
  }
  
  if (post.title.ur && post.content.ur) {
    languages.push('ur');
  }
  
  return languages;
}
