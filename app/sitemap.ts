/**
 * Sitemap Generation — Build-Time AEO-Ready Sitemap
 *
 * This sitemap generator uses a centralized route manifest to ensure:
 * - All routes are explicitly classified by intent
 * - Exclusion rules are deterministic and documented
 * - Metadata (priority, changeFrequency) is consistent
 * - Build fails if route discovery fails
 * - Diagnostic warnings for structural issues
 *
 * ⚠️ OTTO SEO PLATFORM INTEGRATION:
 * This site uses OTTO for SEO metadata. This sitemap generator does NOT touch:
 * - Meta tags, Open Graph, Twitter Cards (managed by OTTO)
 * - Structured data / Schema.org (managed by OTTO)
 * - Canonical URLs (managed by OTTO)
 *
 * This ONLY generates sitemap.xml with priority and changeFrequency.
 * All SEO markup remains under OTTO's control.
 *
 * Exclusion Rules:
 * 1. Hardcoded paths: /podcast-invite, /pre-podcast-call
 * 2. Post-conversion utility pages (intent='utility' && postConversion=true)
 */

import { getAgentSlugs } from "@/server/agents";
import { getBlogSlugs } from "@/server/blogs";
import { getAuthorSlugs } from "@/server/authors";
import { MetadataRoute } from "next";
import {
  getIndexableRoutes,
  getRoutePriority,
  getRouteChangeFrequency,
  STATIC_ROUTES,
  HARDCODED_EXCLUSIONS,
  PageIntent,
  RouteMetadata,
} from "@/lib/route-manifest";
import { logLinkingDiagnostics } from "@/lib/internal-linking";

const BASE_URL = "https://advantagelabs.ai";

// Build-time static generation with daily revalidation
export const revalidate = 86400; // 24 hours in seconds
export const dynamic = "force-static";

/**
 * Build-Time Diagnostics
 * Logs warnings for structural issues without failing the build
 */
function runDiagnostics(routes: RouteMetadata[]) {
  const pillarPages = routes.filter(r => r.intent === 'pillar');
  const hubPages = routes.filter(r => r.intent === 'hub');
  const supportingPages = routes.filter(r => r.intent === 'supporting');

  // Check for orphaned supporting pages (no related pillars)
  const orphanedSupporting = supportingPages.filter(
    page => !page.relatedPillars || page.relatedPillars.length === 0
  );

  if (orphanedSupporting.length > 0) {
    console.warn(
      `[Sitemap Diagnostic] ⚠️  ${orphanedSupporting.length} supporting page(s) have no related pillars:`,
      orphanedSupporting.map(p => p.path)
    );
  }

  // Check for pillars with no supporting pages
  pillarPages.forEach(pillar => {
    const supportingCount = supportingPages.filter(
      s => s.relatedPillars?.includes(pillar.path)
    ).length;

    if (supportingCount === 0 && pillar.path !== '/') {
      console.warn(
        `[Sitemap Diagnostic] ⚠️  Pillar page has no supporting pages: ${pillar.path}`
      );
    }
  });

  // Check for duplicate paths
  const pathCounts = new Map<string, number>();
  routes.forEach(route => {
    pathCounts.set(route.path, (pathCounts.get(route.path) || 0) + 1);
  });

  const duplicates = Array.from(pathCounts.entries()).filter(([_, count]) => count > 1);
  if (duplicates.length > 0) {
    console.error(
      `[Sitemap Diagnostic] ❌ Duplicate paths detected:`,
      duplicates.map(([path, count]) => `${path} (${count}x)`)
    );
  }

  // Summary
  console.log('[Sitemap Diagnostic] ✅ Route summary:', {
    total: routes.length,
    pillars: pillarPages.length,
    hubs: hubPages.length,
    supporting: supportingPages.length,
    conversion: routes.filter(r => r.intent === 'conversion').length,
    authority: routes.filter(r => r.intent === 'authority').length,
    utility: routes.filter(r => r.intent === 'utility').length,
  });
}

/**
 * Generate sitemap entries from route metadata
 */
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
  console.log('[Sitemap] Starting build-time sitemap generation...');

  // ===== STATIC ROUTES FROM MANIFEST =====
  const indexableStaticRoutes = getIndexableRoutes();

  // Fail-safe: Ensure we have routes
  if (indexableStaticRoutes.length === 0) {
    throw new Error(
      '[Sitemap] FATAL: No indexable routes found in route manifest. Build cannot proceed.'
    );
  }

  console.log(`[Sitemap] ✅ Discovered ${indexableStaticRoutes.length} static routes`);
  console.log(`[Sitemap] 🚫 Excluded ${STATIC_ROUTES.length - indexableStaticRoutes.length} routes by rule`);

  // Run diagnostics on static routes
  runDiagnostics(STATIC_ROUTES);

  // Run internal linking diagnostics
  logLinkingDiagnostics();

  // ===== DYNAMIC ROUTES FROM CONTENT LAYER =====

  // Fetch dynamic content
  const { data: blogSlugs } = await getBlogSlugs({});
  const { data: agentSlugs } = await getAgentSlugs({});
  const { data: authorSlugs } = await getAuthorSlugs({});

  // Warn if dynamic content fetch fails
  if (!blogSlugs || blogSlugs.length === 0) {
    console.warn('[Sitemap] ⚠️  No blog posts found. This may be expected if content is not yet published.');
  }

  if (!agentSlugs || agentSlugs.length === 0) {
    console.warn('[Sitemap] ⚠️  No agents found. This may be expected if content is not yet published.');
  }

  if (!authorSlugs || authorSlugs.length === 0) {
    console.warn('[Sitemap] ⚠️  No authors found. This may be expected if content is not yet published.');
  }

  console.log('[Sitemap] ✅ Dynamic content:', {
    blogs: blogSlugs?.length || 0,
    agents: agentSlugs?.length || 0,
    authors: authorSlugs?.length || 0,
  });

  // ===== GENERATE SITEMAP ENTRIES =====

  // Static routes from manifest
  const staticSitemapEntries: MetadataRoute.Sitemap = indexableStaticRoutes.map(route =>
    routeToSitemapEntry(route)
  );

  // Dynamic blog posts (authority content)
  const blogRoutes: MetadataRoute.Sitemap = (blogSlugs || []).map(({ slug, updated_at }) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: updated_at ? new Date(updated_at).toISOString() : new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7, // Authority content
  }));

  // Dynamic agent pages (authority content)
  const agentRoutes: MetadataRoute.Sitemap = (agentSlugs || []).map(({ slug, updated_at }) => ({
    url: `${BASE_URL}/agents/${slug}`,
    lastModified: updated_at ? new Date(updated_at).toISOString() : new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: 0.7, // Authority content
  }));

  // Dynamic author pages (authority profiles)
  const authorRoutes: MetadataRoute.Sitemap = (authorSlugs || []).map(({ author_slug }) => ({
    url: `${BASE_URL}/author/${author_slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.5, // Authority intent default
  }));

  // ===== COMBINE AND VALIDATE =====

  const allRoutes = [
    ...staticSitemapEntries,
    ...blogRoutes,
    ...agentRoutes,
    ...authorRoutes,
  ];

  // Final validation: ensure we have routes
  if (allRoutes.length === 0) {
    throw new Error(
      '[Sitemap] FATAL: Generated sitemap is empty. Build cannot proceed.'
    );
  }

  // Validate all entries have required fields
  const invalidEntries = allRoutes.filter(
    entry => !entry.url || !entry.lastModified || !entry.changeFrequency || entry.priority === undefined
  );

  if (invalidEntries.length > 0) {
    console.error('[Sitemap] ❌ Invalid sitemap entries detected:', invalidEntries);
    throw new Error(
      `[Sitemap] FATAL: ${invalidEntries.length} sitemap entries are missing required fields`
    );
  }

  console.log(`[Sitemap] ✅ Generated ${allRoutes.length} total sitemap entries`);
  console.log('[Sitemap] 🚀 Sitemap generation complete');

  return allRoutes;
}
