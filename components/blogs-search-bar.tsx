"use client";

import { useState, ChangeEvent, useRef, useEffect } from "react";
import { useDebounce } from "@/hooks/use-debounce";
import { useBlogsSearch } from "@/hooks/use-blogs-serach";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, SearchIcon } from "lucide-react";
import { ResultMatchHighlighter } from "./result-match-highlighter";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function BlogsSearch() {
  const [search, setSearch] = useState("");
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const [showDropdown, setShowDropdown] = useState(false);

  const debouncedSearch = useDebounce(search, 400);

  const dropdownRef = useRef<HTMLUListElement>(null);

  const wrapperRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    error,
  } = useBlogsSearch(debouncedSearch);

  const fetchedblogs = data?.pages.flat() ?? [];
  const blogs = fetchedblogs;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  useEffect(() => {
    if (highlightedIndex >= 0 && dropdownRef.current) {
      const container = dropdownRef.current;
      const activeItem = container.children[highlightedIndex] as HTMLElement;

      if (activeItem) {
        const itemTop = activeItem.offsetTop;
        const itemBottom = itemTop + activeItem.clientHeight;
        const containerTop = container.scrollTop;
        const containerBottom = containerTop + container.clientHeight;

        if (itemTop < containerTop) {
          container.scrollTop = itemTop;
        } else if (itemBottom > containerBottom) {
          container.scrollTop = itemBottom - container.clientHeight;
        }
      }
    }
  }, [highlightedIndex]);

  const handleScroll = (e: React.UIEvent<HTMLUListElement>) => {
    const el = e.currentTarget;
    if (
      el.scrollTop + el.clientHeight >= el.scrollHeight - 10 &&
      hasNextPage &&
      !isFetchingNextPage
    ) {
      fetchNextPage();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!blogs.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.min(prev + 1, blogs.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightedIndex >= 0 && highlightedIndex < blogs.length) {
        const selectedBlog = blogs[highlightedIndex];
        setSearch("");
        setHighlightedIndex(-1);
        setShowDropdown(false);
        router.push(`/blog/${selectedBlog.slug}`);
      }
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full mx-auto">
      {/* Searchbar */}
      <div className="relative group">
        {isLoading ? (
          <Loader2 className="animate-spin absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-text-secondary group-focus-within:text-brand-primary transition-colors duration-300" />
        ) : (
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-text-secondary group-focus-within:text-brand-primary transition-colors duration-300" />
        )}
        <Input
          placeholder="Search blogs..."
          value={search}
          onFocus={() => setShowDropdown(true)}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            setSearch(e.target.value);
            setHighlightedIndex(-1);
            setShowDropdown(true);
          }}
          onKeyDown={handleKeyDown}
          className="bg-white text-brand-secondary placeholder:text-brand-text-secondary pl-12 h-12 rounded-xl border border-gray-300 focus-visible:ring-2 focus-visible:ring-brand-primary/20 focus-visible:border-brand-primary shadow-sm transition-all duration-300"
        />
      </div>

      {/* Dropdown */}
      {search && showDropdown && (
        <div className="absolute z-50 mt-3 w-full h-80 border border-gray-200 rounded-xl bg-white shadow-xl py-3 px-2 space-y-2 transition-all duration-200 scroll-smooth">
          <ul
            ref={dropdownRef}
            className="w-full max-h-80 h-full overflow-y-auto space-y-2 transition-all duration-200 scroll-smooth"
            onScroll={handleScroll}
          >
            {isLoading && (
              <div className="space-y-3 p-3">
                <Skeleton className="h-5 w-full bg-gray-100 rounded-md" />
                <Skeleton className="h-5 w-3/4 bg-gray-100 rounded-md" />
              </div>
            )}

            {error && (
              <li className="text-red-600 text-sm p-3 bg-red-50 rounded-md border border-red-200">
                {error.message}
              </li>
            )}

            {!isLoading && blogs.length === 0 && (
              <li className="flex items-center justify-center p-4 text-sm text-brand-text-secondary">
                <span>
                  No Blog found for{" "}
                  <span className="font-semibold text-brand-primary">
                    {search}
                  </span>
                </span>
              </li>
            )}

            {blogs.map((blog, idx) => (
              <li
                key={blog.uuid}
                className={`cursor-pointer text-brand-secondary rounded-lg transition-all duration-150 border flex flex-col gap-1 ${
                  highlightedIndex === idx
                    ? "bg-brand-primary/10 border-brand-primary/30"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => {
                  setSearch("");
                  setHighlightedIndex(-1);
                  setShowDropdown(false);
                }}
                onMouseEnter={() => setHighlightedIndex(idx)}
              >
                <Link
                  href={`/blog/${blog.slug}`}
                  className="w-full h-full block px-4 py-3"
                >
                  <div className="font-medium">
                    <ResultMatchHighlighter
                      text={`${blog.title ?? ""}`}
                      match={search}
                    />
                  </div>
                  {blog.meta_description && (
                    <span className="text-xs text-brand-text-secondary line-clamp-1">
                      {blog.meta_description}
                    </span>
                  )}
                </Link>
              </li>
            ))}

            {isFetchingNextPage && (
              <div className="space-y-2 p-2 pt-4 border-t border-gray-200">
                <Skeleton className="h-4 w-full bg-gray-100" />
                <Skeleton className="h-4 w-3/4 bg-gray-100" />
              </div>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
