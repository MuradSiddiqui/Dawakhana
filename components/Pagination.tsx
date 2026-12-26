import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  language: 'en' | 'ur';
}

export default function Pagination({ currentPage, totalPages, onPageChange, language }: PaginationProps) {
  const isRTL = language === 'ur';
  
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const delta = 1; // Number of pages to show on each side of current page
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (currentPage + delta < totalPages - 1) {
      rangeWithDots.push('...', totalPages);
    } else {
      rangeWithDots.push(totalPages);
    }

    return rangeWithDots;
  };

  const visiblePages = getVisiblePages();

  const step = 'inline-flex h-12 items-center gap-2 rounded-full px-3 font-semibold text-leaf-800 transition-colors hover:bg-leaf-100 disabled:pointer-events-none disabled:opacity-40';

  return (
    <nav aria-label={isRTL ? 'صفحات' : 'Pages'} className="flex flex-wrap items-center justify-center gap-0.5 sm:gap-1">
      <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} className={step}>
        <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">{isRTL ? 'پچھلا' : 'Previous'}</span>
      </button>

      {visiblePages.map((page, index) =>
        page === '...' ? (
          <MoreHorizontal key={index} className="h-5 w-5 text-ink-soft" aria-hidden="true" />
        ) : (
          <button
            key={index}
            onClick={() => onPageChange(page as number)}
            aria-current={currentPage === page ? 'page' : undefined}
            className="h-12 w-11 rounded-full sm:w-12 font-semibold text-leaf-800 transition-colors hover:bg-leaf-100 aria-[current]:bg-leaf-800 aria-[current]:text-white"
          >
            {page}
          </button>
        )
      )}

      <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} className={step}>
        <span className="sr-only sm:not-sr-only">{isRTL ? 'اگلا' : 'Next'}</span>
        <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
    </nav>
  );
}
