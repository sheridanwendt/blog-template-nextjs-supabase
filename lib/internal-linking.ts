/**
 * Internal Linking System — Intent-Driven Link Recommendations
 *
 * This module generates contextual internal links based on page intent classification.
 * It uses the route manifest as the single source of truth for linking relationships.
 *
 * ⚠️ OTTO SEO PLATFORM INTEGRATION:
 * This does NOT modify meta tags, structured data, or canonical URLs (OTTO manages those).
 * This ONLY provides link recommendations for content authors and components.
 *
 * Linking Strategy by Intent:
 * - Pillar pages → Link to their supporting pages + conversion pages
 * - Hub pages → Link to pillar pages + all supporting pages in their category
 * - Supporting pages → Link back to their hub/pillar + related supporting pages
 * - Conversion pages → Link to pillar/hub pages that justify the conversion
 * - Authority pages → Link to related pillars + hubs
 * - Utility pages → Minimal linking (footer only)
 *
 * Exclusions:
 * - Never link TO post-conversion pages (postConversion=true)
 * - Never link TO hardcoded exclusions (/podcast-invite, /pre-podcast-call)
 */

import {
  STATIC_ROUTES,
  RouteMetadata,
  PageIntent,
  shouldExcludeFromSitemap,
  HARDCODED_EXCLUSIONS,
} from './route-manifest';

/**
 * Represents a recommended internal link
 */
export interface InternalLink {
  /** Target URL path */
  path: string;

  /** Display text for the link */
  label: string;

  /** Intent of the target page */
  intent: PageIntent;

  /** Priority/weight of this link (higher = more important) */
  weight: number;

  /** Reason this link is recommended (for diagnostics) */
  reason: string;
}

/**
 * Linking context for a specific page
 */
export interface LinkingContext {
  /** The current page's metadata */
  currentPage: RouteMetadata;

  /** Recommended outbound links from this page */
  outboundLinks: InternalLink[];

  /** Pages that should link TO this page (backlinks) */
  inboundLinks: RouteMetadata[];

  /** Whether this page is orphaned (no inbound links) */
  isOrphaned: boolean;
}

/**
 * Get all routes that should be linkable
 * Excludes post-conversion pages and hardcoded exclusions
 */
export function getLinkableRoutes(): RouteMetadata[] {
  return STATIC_ROUTES.filter(route => {
    // Exclude if it should be excluded from sitemap (same logic)
    if (shouldExcludeFromSitemap(route)) {
      return false;
    }

    // Exclude hardcoded paths
    if (HARDCODED_EXCLUSIONS.includes(route.path)) {
      return false;
    }

    return true;
  });
}

/**
 * Generate a human-readable label for a route
 * Uses the description if available, otherwise derives from path
 */
export function getRouteLabel(route: RouteMetadata): string {
  // Use description if available
  if (route.description) {
    // Extract the main part before the dash
    const match = route.description.match(/^([^-]+)/);
    if (match) {
      return match[1].trim();
    }
    return route.description;
  }

  // Fallback: derive from path
  const pathParts = route.path.split('/').filter(Boolean);
  if (pathParts.length === 0) {
    return 'Home';
  }

  const lastPart = pathParts[pathParts.length - 1];
  // Convert kebab-case to Title Case
  return lastPart
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Get recommended outbound links for a page based on its intent
 */
export function getOutboundLinks(route: RouteMetadata): InternalLink[] {
  const links: InternalLink[] = [];
  const linkableRoutes = getLinkableRoutes();

  switch (route.intent) {
    case 'pillar':
      // Pillars link to:
      // 1. Their supporting pages (high priority)
      // 2. Related hubs (medium priority)
      // 3. Conversion pages (medium priority)

      // Find supporting pages related to this pillar
      linkableRoutes
        .filter(r => r.intent === 'supporting' && r.relatedPillars?.includes(route.path))
        .forEach(supportingPage => {
          links.push({
            path: supportingPage.path,
            label: getRouteLabel(supportingPage),
            intent: supportingPage.intent,
            weight: 10,
            reason: 'Supporting page for this pillar',
          });
        });

      // Link to conversion pages
      linkableRoutes
        .filter(r => r.intent === 'conversion')
        .forEach(conversionPage => {
          links.push({
            path: conversionPage.path,
            label: getRouteLabel(conversionPage),
            intent: conversionPage.intent,
            weight: 7,
            reason: 'Conversion opportunity',
          });
        });

      break;

    case 'hub':
      // Hubs link to:
      // 1. All supporting pages in their category (high priority)
      // 2. Related pillars (high priority)
      // 3. Conversion pages (medium priority)

      // For the AEO hub, link to all AEO supporting pages
      if (route.path === '/answer-engine-optimization') {
        linkableRoutes
          .filter(r =>
            r.intent === 'supporting' &&
            r.path.startsWith('/answer-engine-optimization/')
          )
          .forEach(supportingPage => {
            links.push({
              path: supportingPage.path,
              label: getRouteLabel(supportingPage),
              intent: supportingPage.intent,
              weight: 10,
              reason: 'Supporting page in this hub category',
            });
          });
      }

      // Link to related pillars
      linkableRoutes
        .filter(r => r.intent === 'pillar')
        .forEach(pillarPage => {
          links.push({
            path: pillarPage.path,
            label: getRouteLabel(pillarPage),
            intent: pillarPage.intent,
            weight: 9,
            reason: 'Related pillar content',
          });
        });

      // Link to conversion pages
      linkableRoutes
        .filter(r => r.intent === 'conversion')
        .forEach(conversionPage => {
          links.push({
            path: conversionPage.path,
            label: getRouteLabel(conversionPage),
            intent: conversionPage.intent,
            weight: 7,
            reason: 'Conversion opportunity',
          });
        });

      break;

    case 'supporting':
      // Supporting pages link to:
      // 1. Their parent hub/pillar (highest priority)
      // 2. Related supporting pages (medium priority)
      // 3. Conversion pages (low priority)

      // Link back to parent pillar(s)
      if (route.relatedPillars) {
        route.relatedPillars.forEach(pillarPath => {
          const pillar = linkableRoutes.find(r => r.path === pillarPath);
          if (pillar) {
            links.push({
              path: pillar.path,
              label: getRouteLabel(pillar),
              intent: pillar.intent,
              weight: 10,
              reason: 'Parent hub/pillar',
            });
          }
        });
      }

      // Link to sibling supporting pages
      if (route.relatedPillars && route.relatedPillars.length > 0) {
        const siblingPages = linkableRoutes.filter(
          r =>
            r.intent === 'supporting' &&
            r.path !== route.path &&
            r.relatedPillars?.some(p => route.relatedPillars?.includes(p))
        );

        // Limit to 3-5 most relevant siblings
        siblingPages.slice(0, 5).forEach(sibling => {
          links.push({
            path: sibling.path,
            label: getRouteLabel(sibling),
            intent: sibling.intent,
            weight: 6,
            reason: 'Related supporting content',
          });
        });
      }

      // Link to relevant conversion pages
      linkableRoutes
        .filter(r => r.intent === 'conversion')
        .slice(0, 2) // Limit to 2 conversion CTAs
        .forEach(conversionPage => {
          links.push({
            path: conversionPage.path,
            label: getRouteLabel(conversionPage),
            intent: conversionPage.intent,
            weight: 5,
            reason: 'Conversion opportunity',
          });
        });

      break;

    case 'conversion':
      // Conversion pages link to:
      // 1. Pillar pages that justify the conversion (high priority)
      // 2. Hubs with supporting content (medium priority)

      linkableRoutes
        .filter(r => r.intent === 'pillar')
        .forEach(pillar => {
          links.push({
            path: pillar.path,
            label: getRouteLabel(pillar),
            intent: pillar.intent,
            weight: 8,
            reason: 'Core pillar content',
          });
        });

      linkableRoutes
        .filter(r => r.intent === 'hub')
        .forEach(hub => {
          links.push({
            path: hub.path,
            label: getRouteLabel(hub),
            intent: hub.intent,
            weight: 7,
            reason: 'Content hub',
          });
        });

      break;

    case 'authority':
      // Authority pages (blog posts, authors) link to:
      // 1. Related pillars (high priority)
      // 2. Hubs (medium priority)

      linkableRoutes
        .filter(r => r.intent === 'pillar')
        .forEach(pillar => {
          links.push({
            path: pillar.path,
            label: getRouteLabel(pillar),
            intent: pillar.intent,
            weight: 8,
            reason: 'Core pillar content',
          });
        });

      linkableRoutes
        .filter(r => r.intent === 'hub')
        .forEach(hub => {
          links.push({
            path: hub.path,
            label: getRouteLabel(hub),
            intent: hub.intent,
            weight: 7,
            reason: 'Content hub',
          });
        });

      break;

    case 'utility':
      // Utility pages have minimal linking (footer only)
      // Only link to homepage and main pillars
      linkableRoutes
        .filter(r => r.path === '/' || r.intent === 'pillar')
        .slice(0, 3)
        .forEach(page => {
          links.push({
            path: page.path,
            label: getRouteLabel(page),
            intent: page.intent,
            weight: 3,
            reason: 'Main navigation',
          });
        });

      break;
  }

  // Sort by weight (highest first)
  return links.sort((a, b) => b.weight - a.weight);
}

/**
 * Calculate which pages should link TO this page (inbound links)
 */
export function getInboundLinks(route: RouteMetadata): RouteMetadata[] {
  const linkableRoutes = getLinkableRoutes();
  const inboundPages: RouteMetadata[] = [];

  linkableRoutes.forEach(otherRoute => {
    if (otherRoute.path === route.path) {
      return; // Skip self
    }

    const outboundLinks = getOutboundLinks(otherRoute);
    const linksToThisPage = outboundLinks.some(link => link.path === route.path);

    if (linksToThisPage) {
      inboundPages.push(otherRoute);
    }
  });

  return inboundPages;
}

/**
 * Get full linking context for a page
 */
export function getLinkingContext(route: RouteMetadata): LinkingContext {
  const outboundLinks = getOutboundLinks(route);
  const inboundLinks = getInboundLinks(route);

  // A page is orphaned if it has no inbound links AND it's not the homepage
  const isOrphaned = inboundLinks.length === 0 && route.path !== '/';

  return {
    currentPage: route,
    outboundLinks,
    inboundLinks,
    isOrphaned,
  };
}

/**
 * Generate a complete linking map for all pages
 * Useful for build-time diagnostics and auditing
 */
export interface LinkingMap {
  /** Total number of linkable pages */
  totalPages: number;

  /** Number of orphaned pages */
  orphanedPages: RouteMetadata[];

  /** Linking context for each page */
  pageContexts: Map<string, LinkingContext>;

  /** Summary by intent */
  intentSummary: {
    [K in PageIntent]: {
      count: number;
      avgOutbound: number;
      avgInbound: number;
      orphaned: number;
    };
  };
}

/**
 * Build complete linking map for diagnostics
 */
export function buildLinkingMap(): LinkingMap {
  const linkableRoutes = getLinkableRoutes();
  const pageContexts = new Map<string, LinkingContext>();
  const orphanedPages: RouteMetadata[] = [];

  // Build context for each page
  linkableRoutes.forEach(route => {
    const context = getLinkingContext(route);
    pageContexts.set(route.path, context);

    if (context.isOrphaned) {
      orphanedPages.push(route);
    }
  });

  // Calculate summary by intent
  const intentSummary: any = {};
  const intents: PageIntent[] = ['pillar', 'hub', 'supporting', 'conversion', 'authority', 'utility'];

  intents.forEach(intent => {
    const pagesWithIntent = linkableRoutes.filter(r => r.intent === intent);
    const contexts = pagesWithIntent.map(p => pageContexts.get(p.path)!).filter(Boolean);

    const totalOutbound = contexts.reduce((sum, ctx) => sum + ctx.outboundLinks.length, 0);
    const totalInbound = contexts.reduce((sum, ctx) => sum + ctx.inboundLinks.length, 0);
    const orphaned = contexts.filter(ctx => ctx.isOrphaned).length;

    intentSummary[intent] = {
      count: pagesWithIntent.length,
      avgOutbound: pagesWithIntent.length > 0 ? totalOutbound / pagesWithIntent.length : 0,
      avgInbound: pagesWithIntent.length > 0 ? totalInbound / pagesWithIntent.length : 0,
      orphaned,
    };
  });

  return {
    totalPages: linkableRoutes.length,
    orphanedPages,
    pageContexts,
    intentSummary,
  };
}

/**
 * Log linking diagnostics to console (build-time)
 */
export function logLinkingDiagnostics() {
  const linkingMap = buildLinkingMap();

  console.log('\n[Internal Linking] 📊 Linking Diagnostics');
  console.log('='.repeat(60));

  console.log(`\n✅ Total linkable pages: ${linkingMap.totalPages}`);

  // Orphaned pages warning
  if (linkingMap.orphanedPages.length > 0) {
    console.warn(
      `\n⚠️  ${linkingMap.orphanedPages.length} orphaned page(s) (no inbound links):`
    );
    linkingMap.orphanedPages.forEach(page => {
      console.warn(`   - ${page.path} (${page.intent}): ${page.description || 'no description'}`);
    });
  } else {
    console.log('\n✅ No orphaned pages detected');
  }

  // Intent summary
  console.log('\n📈 Linking Summary by Intent:');
  console.log('-'.repeat(60));

  Object.entries(linkingMap.intentSummary).forEach(([intent, stats]: [string, any]) => {
    if (stats.count > 0) {
      console.log(
        `\n${intent.toUpperCase()}:`,
        `\n  Pages: ${stats.count}`,
        `\n  Avg outbound links: ${stats.avgOutbound.toFixed(1)}`,
        `\n  Avg inbound links: ${stats.avgInbound.toFixed(1)}`,
        `\n  Orphaned: ${stats.orphaned}`
      );
    }
  });

  console.log('\n' + '='.repeat(60));
  console.log('[Internal Linking] ✅ Diagnostics complete\n');

  return linkingMap;
}
