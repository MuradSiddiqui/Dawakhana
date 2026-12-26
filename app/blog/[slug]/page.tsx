'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Share2 } from 'lucide-react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import FloatingButtons from '../../../components/FloatingButtons';
import { useLanguage } from '../../../lib/LanguageContext';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [slug, setSlug] = useState<string>('');
  const { language: siteLanguage, setLanguage } = useLanguage();

  useEffect(() => {
    async function getSlug() {
      const resolvedParams = await params;
      setSlug(resolvedParams.slug);

      // A link with ?lang=ur opens the site in Urdu.
      const langParam = new URLSearchParams(window.location.search).get('lang');
      if (langParam === 'en' || langParam === 'ur') {
        setLanguage(langParam);
      }
    }
    getSlug();
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    async function fetchPost() {
      try {
        setLoading(true);
        setError(null);
        // The response holds both languages, so switching language needs no new request.
        const response = await fetch(`/api/blog/${slug}`, {
          cache: 'force-cache', // Use browser cache
          next: { revalidate: 600 } // Revalidate every 10 minutes
        });
        if (!response.ok) {
          if (response.status === 404) {
            setError('Post not found');
          } else {
            throw new Error('Failed to fetch post');
          }
          return;
        }
        setPost(await response.json());
      } catch (err) {
        setError('Failed to load post');
        console.error('Error fetching post:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [slug]);

  // Show the site language, or the only language this post was written in.
  const availableLanguages = post ? getAvailableLanguages(post) : [];
  const language = availableLanguages.length === 1 ? availableLanguages[0] : siteLanguage;
  const isRTL = language === 'ur';

  if (loading) {
    return (
      <Shell>
        <div className="mx-auto max-w-3xl animate-pulse space-y-6" aria-busy="true">
          <div className="h-12 rounded-2xl bg-leaf-100"></div>
          <div className="h-12 w-2/3 rounded-2xl bg-leaf-100"></div>
          <div className="aspect-[2/1] rounded-3xl bg-leaf-100"></div>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-5 rounded-full bg-leaf-100 even:w-5/6"></div>
          ))}
        </div>
      </Shell>
    );
  }

  if (error || !post) {
    return (
      <Shell>
        <div lang={language} dir={isRTL ? 'rtl' : 'ltr'} className="mx-auto max-w-lg py-12 text-center">
          <BookOpen className="mx-auto h-14 w-14 text-leaf-500" strokeWidth={1.5} aria-hidden="true" />
          <h1 className="mt-6 font-display text-3xl font-semibold text-leaf-900">
            {language === 'ur' ? 'مضمون نہیں ملا' : 'Article Not Found'}
          </h1>
          <p className="mt-3 text-lg text-ink-soft">
            {language === 'ur' 
              ? 'آپ جو بلاگ پوسٹ تلاش کر رہے ہیں وہ موجود نہیں ہے یا منتقل ہو گئی ہے۔'
              : 'The blog post you\'re looking for doesn\'t exist or may have been moved.'
            }
          </p>
          <Link href="/blog" className="btn btn-primary mt-8">
            <ArrowLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            {language === 'ur' ? 'بلاگ پر واپس' : 'Back to Blog'}
          </Link>
        </div>
      </Shell>
    );
  }

  const title = post.title?.[language] || post.title?.en || post.title?.ur || '';
  const content = post.content?.[language] || post.content?.en || post.content?.ur || '';
  const tags = post.tags?.[language] || [];

  const publishDate = new Date(post.publishDate).toLocaleDateString(
    language === 'ur' ? 'ur-PK' : 'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${title}\n${window.location.href}`)}`;

  return (
    <Shell>
      <div className="read-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-crimson-600 rtl:origin-right" aria-hidden="true" />
      <article lang={language} dir={isRTL ? 'rtl' : 'ltr'} className="mx-auto max-w-3xl">
        <Link href="/blog" className="group inline-flex items-center gap-2 font-semibold text-leaf-700 hover:text-leaf-900">
          <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" aria-hidden="true" />
          {language === 'ur' ? 'بلاگ پر واپس' : 'Back to Blog'}
        </Link>

        <h1 className="hero-in mt-8 font-display text-3xl font-semibold leading-tight tracking-tight text-leaf-900 sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-ink-soft">
          <span>{publishDate}</span>
          {tags.map((tag: string) => (
            <span key={tag} className="font-semibold text-leaf-600">{tag}</span>
          ))}
        </div>

        {post.featuredImage && (
          <Image
            src={post.featuredImage}
            alt={title}
            width={1000}
            height={500}
            className="hero-in mt-8 h-auto w-full rounded-3xl"
            priority
          />
        )}

        <div className="article-body mt-10 text-ink">{content}</div>

        <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-10">
          <Share2 className="h-5 w-5" aria-hidden="true" />
          {language === 'ur' ? 'واٹس ایپ پر شیئر کریں' : 'Share on WhatsApp'}
        </a>

        <div className="mt-16 rounded-[2rem] bg-leaf-50 p-8 text-center sm:p-10">
          <Image src="/logo.png" alt="Mufeed e aam Dawakhana Logo" width={96} height={96} className="mx-auto h-24 w-24" />
          <h2 className="mt-3 font-display text-2xl font-semibold text-leaf-900">
            {language === 'ur' ? 'مفید عام دواخانہ کے بارے میں' : 'About Mufeed e aam Dawakhana'}
          </h2>
          <p className="mx-auto mt-3 max-w-[56ch] text-ink-soft">
            {language === 'ur' 
              ? 'ہم اپنی کمیونٹی کو روایتی جڑی بوٹیوں کی دوائی اور قدرتی شفا کے حل فراہم کرنے کے لیے پرعزم ہیں۔ ہمارے تجربہ کار پریکٹیشنرز قدیم حکمت کو جدید تفہیم کے ساتھ ملا کر بہترین دیکھ بھال فراہم کرتے ہیں۔'
              : 'We are committed to providing traditional herbal medicine and natural healing solutions to our community. Our experienced practitioners combine ancient wisdom with modern understanding to offer the best care.'
            }
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/#contact" className="btn btn-primary">{language === 'ur' ? 'رابطہ کریں' : 'Contact Us'}</Link>
            <Link href="/blog" className="btn btn-line">{language === 'ur' ? 'مزید مضامین پڑھیں' : 'Read More Articles'}</Link>
          </div>
        </div>
      </article>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="container-site min-h-[70vh] py-12 sm:py-16">{children}</main>
      <Footer />
      <FloatingButtons />
    </>
  );
}

// Helper function to get available languages
function getAvailableLanguages(post: any): ('en' | 'ur')[] {
  const languages: ('en' | 'ur')[] = [];
  
  if (post.title?.en && post.content?.en) {
    languages.push('en');
  }
  
  if (post.title?.ur && post.content?.ur) {
    languages.push('ur');
  }
  
  return languages;
}