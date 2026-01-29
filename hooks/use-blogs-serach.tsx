"use client";

import { useInfiniteQuery } from "@tanstack/react-query";

export type BlogSearchItem = {
  uuid: string;
  title: string;
  meta_description: string;
  topic: string;
  slug: string;
  similarity_score: 0.416667;
};

const LIMIT = 10;

export async function fetchBlogsBySearch(
  search: string,
  offset: number
): Promise<BlogSearchItem[]> {
  const params = new URLSearchParams();
  if (search) params.set("search", search);
  params.set("offset", String(offset));
  params.set("limit", String(LIMIT));

  const res = await fetch(`/api/blogs-search?${params.toString()}`, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) throw new Error("Failed to fetch agents");

  return res.json();
}

export function useBlogsSearch(search: string) {
  return useInfiniteQuery<BlogSearchItem[]>({
    queryKey: ["compatible-models", search],

    queryFn: ({ pageParam = 0 }) =>
      fetchBlogsBySearch(search, pageParam as number),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < LIMIT ? undefined : allPages.length * LIMIT,
    initialPageParam: 0,
    staleTime: 1000 * 60 * 2,
    enabled: !!search,
  });
}
