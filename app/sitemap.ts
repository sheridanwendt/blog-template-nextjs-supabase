/**
 * Sitemap Generation for The Assure Group
 */

import { getBlogSlugs } from "@/server/blogs";
import { getAuthorSlugs } from "@/server/authors";
import { MetadataRoute } from "next";
import {
  getIndexableRoutes,
  getRoutePriority,
  getRouteChangeFrequency,
  STATIC_ROUTES,
  RouteMetadata,
} from "@/lib/route-manifest";

const BASE_URL = "https://theassuregroup.com";

export const revalidate = 86400;
export const dynamic = "force-static";

function routeToSitemapEntry(
  route: RouteMetadata,
  lastModified?: Date
): MetadataRoute.Sitemap[0] {
  return {
    url: `${BASE_URL}${route.path}`,
    lastModified: lastModified?.toISOString() || new Date().toISOString(),
    changeFrequency: getRouteChangeFrequency(route),
    priority: getRoutePriority(route),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  console.log('[Sitemap] Starting sitemap generation...');

  const indexableStaticRoutes = getIndexableRoutes();

  if (indexableStaticRoutes.length === 0) {
    throw new Error('[Sitemap] FATAL: No indexable routes found.');
  }

  console.log(`[Sitemap] Discovered ${indexableStaticRoutes.length} static routes`);

  // Fetch dynamic content
  const { data: blogSlugs } = await getBlogSlugs({});
  const { data: authorSlugs } = await getAuthorSlugs({});

  console.log('[Sitemap] Dynamic content:', {
    blogs: blogSlugs?.length || 0,
    authors: authorSlugs?.length || 0,
  });

  // Static routes from manifest
  const staticSitemapEntries: MetadataRoute.Sitemap = indexableStaticRoutes.map(route =>
    routeToSitemapEntry(route)
  );

  // Dynamic blog posts
  const blogRoutes: MetadataRoute.Sitemap = (blogSlugs || []).map(({ slug, updated_at }) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: updated_at ? new Date(updated_at).toISOString() : new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  // Dynamic author pages
  const authorRoutes: MetadataRoute.Sitemap = (authorSlugs || []).map(({ author_slug }) => ({
    url: `${BASE_URL}/author/${author_slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.5,
  }));

  const allRoutes = [
    ...staticSitemapEntries,
    ...blogRoutes,
    ...authorRoutes,
  ];

  if (allRoutes.length === 0) {
    throw new Error('[Sitemap] FATAL: Generated sitemap is empty.');
  }

  console.log(`[Sitemap] Generated ${allRoutes.length} total sitemap entries`);

  return allRoutes;
}
