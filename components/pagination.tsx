"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export default function BlogPagination({
  currentPage,
  totalPages,
  baseUrl,
}: BlogPaginationProps) {
  const searchParams = useSearchParams();

  if (totalPages <= 1) return null;

  const buildHref = (page: number) => {
    const params = searchParams.toString();
    return params ? `${baseUrl}/${page}?${params}` : `${baseUrl}/${page}`;
  };

  return (
    <div className="flex items-center justify-center gap-4 mt-12">
      {/* Prev */}
      {currentPage > 1 ? (
        <Link
          href={buildHref(currentPage - 1)}
          className="p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-primary/50 hover:shadow-md transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-brand-secondary" />
        </Link>
      ) : (
        <button
          disabled
          className="p-3 opacity-30 cursor-not-allowed border border-gray-200 rounded-lg"
        >
          <ChevronLeft className="w-6 h-6 text-brand-text-secondary" />
        </button>
      )}

      {/* Pages */}
      <div className="flex items-center gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={buildHref(page)}
              className={`w-10 h-10 flex items-center justify-center rounded-lg font-semibold transition-all ${
                isActive
                  ? "bg-brand-primary text-white shadow-lg"
                  : "bg-white text-brand-secondary hover:bg-gray-50 border border-gray-200"
              }`}
            >
              {page}
            </Link>
          );
        })}
      </div>

      {/* Next */}
      {currentPage < totalPages ? (
        <Link
          href={buildHref(currentPage + 1)}
          className="p-3 bg-white rounded-lg border border-gray-200 hover:border-brand-primary/50 hover:shadow-md transition-all"
        >
          <ChevronRight className="w-6 h-6 text-brand-secondary" />
        </Link>
      ) : (
        <button
          disabled
          className="p-3 opacity-30 cursor-not-allowed border border-gray-200 rounded-lg"
        >
          <ChevronRight className="w-6 h-6 text-brand-text-secondary" />
        </button>
      )}
    </div>
  );
}
