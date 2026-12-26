'use client';

import { useState, useEffect } from 'react';
import BlogCard from '../../components/BlogCard';
import Pagination from '../../components/Pagination';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import FloatingButtons from '../../components/FloatingButtons';
import WaterCanvas from '../../components/WaterCanvas';
import { useLanguage } from '../../lib/LanguageContext';
import type { BlogPost } from '../../lib/notion';
import { BookOpen } from 'lucide-react';

interface BlogListProps {
  /** First page of articles, already in the HTML. */
  initialPosts: BlogPost[];
  initialTotalPages: number;
}

export default function BlogList({ initialPosts, initialTotalPages }: BlogListProps) {
  // Each article holds both languages, so switching language needs no new request.
  const { language } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [pages, setPages] = useState<Record<number, BlogPost[]>>({ 1: initialPosts });
  const [error, setError] = useState<string | null>(null);

  const posts = pages[currentPage] ?? [];
  const loading = !pages[currentPage] && !error;

  // Load the chosen page, then the one after it, so "next" opens at once.
  useEffect(() => {
    const wanted = [currentPage, currentPage + 1].find((page) => page <= totalPages && !pages[page]);
    if (!wanted) return;

    let cancelled = false;
    async function fetchPage(page: number) {
      try {
        const response = await fetch(`/api/blog?page=${page}&paginated=true`);
        if (!response.ok) throw new Error('Failed to fetch posts');
        const data = await response.json();
        if (cancelled) return;
        setPages((known) => ({ ...known, [page]: data.posts }));
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error('Error fetching posts:', err);
        if (!cancelled && page === currentPage) setError('Failed to load posts');
      }
    }
    fetchPage(wanted);
    return () => { cancelled = true; };
  }, [currentPage, totalPages, pages]);

  const handlePageChange = (page: number) => {
    setError(null);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main id="main" className="min-h-screen bg-leaf-50">
        <div className="relative isolate overflow-clip">
          <WaterCanvas className="-z-10" />
          <div className="container-site py-10 text-center sm:py-24">
            <h1 className="hero-in mx-auto max-w-4xl font-display text-4xl font-semibold leading-tight tracking-tight text-leaf-900 sm:text-5xl lg:text-6xl">
              {language === 'ur' ? 'جڑی بوٹیوں کا بلاگ' : 'Herbal Medicine Blog'}
            </h1>
            <p className="hero-in mx-auto mt-4 max-w-[62ch] sm:mt-6 text-lg text-ink-soft sm:text-xl" style={{ '--d': '150ms' } as React.CSSProperties}>
              {language === 'ur' 
                ? 'روایتی طب کی قدیم حکمت، قدرتی شفا، اور جڑی بوٹیوں کے علاج کو دریافت کریں۔ ماہرین کی بصیرت آپ کو صحت مند، قدرتی طرز زندگی اپنانے میں مدد کرے گی۔'
                : 'Discover the ancient wisdom of traditional medicine, natural healing, and herbal remedies. Expert insights to help you embrace a healthier, more natural lifestyle.'
              }
            </p>
          </div>
        </div>

        <div className="container-site py-10 sm:py-16 lg:py-20">
          {loading ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse overflow-clip rounded-3xl bg-white shadow-card">
                  <div className="aspect-[6/5] bg-leaf-100"></div>
                  <div className="space-y-4 p-7">
                    <div className="h-4 w-1/3 rounded-full bg-leaf-100"></div>
                    <div className="h-6 w-5/6 rounded-full bg-leaf-100"></div>
                    <div className="h-4 rounded-full bg-leaf-100"></div>
                    <div className="h-4 w-2/3 rounded-full bg-leaf-100"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="py-12 text-center">
              <h2 className="font-display text-3xl font-semibold text-leaf-900">
                {language === 'ur' ? 'خرابی' : 'Error Loading Posts'}
              </h2>
              <p className="mt-3 text-lg text-ink-soft">
                {language === 'ur' ? 'بلاگ پوسٹس لوڈ کرنے میں خرابی ہوئی ہے۔' : error}
              </p>
              <button onClick={() => window.location.reload()} className="btn btn-primary mt-8">
                {language === 'ur' ? 'دوبارہ کوشش کریں' : 'Try Again'}
              </button>
            </div>
          ) : posts.length === 0 ? (
            <div className="py-12 text-center">
              <BookOpen className="mx-auto h-14 w-14 text-leaf-500" strokeWidth={1.5} aria-hidden="true" />
              <h2 className="mt-6 font-display text-3xl font-semibold text-leaf-900">
                {language === 'ur' ? 'جلد آرہا ہے' : 'Coming Soon'}
              </h2>
              <p className="mx-auto mt-3 max-w-[48ch] text-lg text-ink-soft">
                {language === 'ur' 
                  ? 'ہم آپ کے لیے کچھ حیرت انگیز جڑی بوٹیوں کے مواد تیار کر رہے ہیں! ماہرین کی بصیرت اور قدرتی شفا کی تجاویز کے لیے ہمارے ساتھ رہیں۔'
                  : 'We\'re preparing some amazing herbal medicine content for you! Stay tuned for expert insights and natural healing tips.'
                }
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-leaf-900 sm:text-4xl">
                {language === 'ur' ? 'تازہ ترین مضامین' : 'Latest Articles'}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post, i) => (
                  <BlogCard key={post.id} post={post} language={language} priority={currentPage === 1 && i === 0} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="mt-10 sm:mt-16">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    language={language}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
