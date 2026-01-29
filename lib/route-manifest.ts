/**
 * Route Manifest — Single Source of Truth for Site Structure
 *
 * This manifest defines all routes, their intent classification, and metadata.
 * It serves as the foundation for sitemap generation and future AEO optimization.
 *
 * ⚠️ OTTO SEO PLATFORM INTEGRATION:
 * This site uses OTTO for SEO metadata management. This manifest does NOT manage:
 * - Meta tags (title, description, keywords)
 * - Open Graph / Twitter Card metadata
 * - Structured data (Schema.org, JSON-LD)
 * - Canonical URLs
 *
 * This manifest ONLY manages:
 * - Sitemap.xml generation (priority, changeFrequency)
 * - Page intent classification for internal linking structure
 * - Route discovery and build-time validation
 * - Anchor role classification for LLM citation authority
 *
 * OTTO manages all SEO markup. This is purely for sitemap + AEO structure.
 *
 * Intent Taxonomy:
 * - pillar: Core content pages that serve as main topic authorities
 * - hub: Category or collection pages that organize related content
 * - supporting: Pages that support pillar content with specific details
 * - conversion: Pages designed to drive user actions (contact, demos, etc.)
 * - utility: Functional pages (thank-you, legal, etc.)
 * - authority: Pages that establish expertise (author profiles, case studies)
 *
 * Anchor Role Classification (for LLM Citation Authority):
 * - anchor-first: Pages that own and stabilize anchor language, serve as primary
 *                 LLM citation anchors. These pages define canonical terminology.
 * - receiver-only: Pages that may receive links but must not define anchor semantics.
 *                  Should never become citation authorities.
 *
 * Anchor Role Derivation Rules (Deterministic):
 * - Pillars → anchor-first
 * - Hubs → anchor-first (secondary anchors allowed)
 * - Canonical framework pages (e.g., AI Findability Framework) → anchor-first
 * - Definitive comparisons (e.g., AEO vs SEO) → anchor-first
 * - Supporting articles → receiver-only
 * - Blog posts → receiver-only
 * - Conversion pages → receiver-only
 * - Utility pages → excluded from linking
 * - Author pages → receiver-only
 * - Agent/product subpages → receiver-only (unless explicitly promoted)
 */

export type PageIntent =
  | 'pillar'
  | 'hub'
  | 'supporting'
  | 'conversion'
  | 'utility'
  | 'authority';

/**
 * Anchor Role: Determines whether a page can define canonical anchor language
 * for LLM citation authority.
 *
 * CRITICAL: This is derived from intent + route heuristics, never from sitemap metadata.
 * The sitemap is validation-only and cannot promote pages to anchor-first status.
 */
export type AnchorRole = 'anchor-first' | 'receiver-only';

export interface RouteMetadata {
  /** The URL path relative to site root */
  path: string;

  /** The page's intent classification */
  intent: PageIntent;

  /** Sitemap priority (0.0-1.0). Auto-calculated from intent if not specified. */
  priority?: number;

  /** How frequently the page changes. Auto-calculated from intent if not specified. */
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';

  /** If true AND intent='utility', exclude from sitemap (e.g., thank-you pages) */
  postConversion?: boolean;

  /** Optional: Related pillar page path(s) for future linking */
  relatedPillars?: string[];

  /** Optional: Human-readable description for diagnostics */
  description?: string;

  /**
   * Optional: Override anchor role classification.
   * If not specified, anchor role is derived from intent + route heuristics.
   * Use sparingly - only for exceptional cases like canonical framework pages.
   */
  anchorRole?: AnchorRole;
}

/**
 * Intent to Priority Mapping
 * Deterministic mapping of page intent to sitemap priority
 */
export const INTENT_PRIORITY_MAP: Record<PageIntent, number> = {
  pillar: 1.0,
  hub: 0.9,
  conversion: 0.8,
  supporting: 0.7,
  authority: 0.5,
  utility: 0.3,
};

/**
 * Intent to Change Frequency Mapping
 * Deterministic mapping of page intent to update frequency
 */
export const INTENT_FREQUENCY_MAP: Record<PageIntent, 'daily' | 'weekly' | 'monthly' | 'yearly'> = {
  pillar: 'weekly',
  hub: 'weekly',
  supporting: 'weekly',
  conversion: 'monthly',
  authority: 'monthly',
  utility: 'yearly',
};

/**
 * Static Routes Manifest
 * All static routes in the application with their intent classification
 */
export const STATIC_ROUTES: RouteMetadata[] = [
  // ===== HOMEPAGE =====
  {
    path: '/',
    intent: 'pillar',
    priority: 1.0,
    description: 'Homepage - main entry point',
  },

  // ===== MAIN SERVICE PAGES (Pillar Content) =====
  {
    path: '/advantage-os',
    intent: 'pillar',
    description: 'Advantage OS - core product offering',
  },
  {
    path: '/aeo-services',
    intent: 'pillar',
    description: 'AEO Services - main service offering',
  },
  {
    path: '/ai-receptionist',
    intent: 'pillar',
    description: 'AI Receptionist - product offering',
  },
  {
    path: '/ai-visibility-analyzer',
    intent: 'conversion',
    description: 'AI Visibility Analyzer - conversion tool',
  },

  // ===== CONVERSION PAGES =====
  {
    path: '/contact',
    intent: 'conversion',
    description: 'Contact page - primary conversion point',
  },
  {
    path: '/strategy-session',
    intent: 'conversion',
    description: 'Strategy session booking - conversion point',
  },

  // ===== UTILITY PAGES (Legal) =====
  {
    path: '/privacy',
    intent: 'utility',
    postConversion: false,
    description: 'Privacy policy - required legal page',
  },
  {
    path: '/terms',
    intent: 'utility',
    postConversion: false,
    description: 'Terms of service - required legal page',
  },

  // ===== AEO SECTION PAGES =====
  {
    path: '/aeo/ai-visibility-review',
    intent: 'conversion',
    description: 'AI Visibility Review - conversion tool',
  },
  {
    path: '/aeo/thank-you',
    intent: 'utility',
    postConversion: true,
    description: 'Thank you page - post-conversion confirmation',
  },

  // ===== ANSWER ENGINE OPTIMIZATION HUB =====
  {
    path: '/answer-engine-optimization',
    intent: 'hub',
    description: 'AEO Hub - main category page for AEO content',
  },

  // ===== AEO SUPPORTING PAGES (Pillar-level content) =====
  {
    path: '/answer-engine-optimization/advantage-engine',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Engine - AEO methodology',
  },
  {
    path: '/answer-engine-optimization/advantage-engine-os',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Engine OS - system overview',
  },
  {
    path: '/answer-engine-optimization/advantage-engine-system',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Engine System - technical details',
  },
  {
    path: '/answer-engine-optimization/advantage-optimization',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Optimization - methodology',
  },
  {
    path: '/answer-engine-optimization/advantage-positioning',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Positioning - strategy framework',
  },
  {
    path: '/answer-engine-optimization/advantage-voice',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Advantage Voice - brand voice optimization',
  },
  {
    path: '/answer-engine-optimization/aeo-vs-seo',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    anchorRole: 'anchor-first', // Definitive comparison page - owns canonical anchor language
    description: 'AEO vs SEO - comparison and explanation',
  },
  {
    path: '/answer-engine-optimization/ai-findability-framework',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    anchorRole: 'anchor-first', // Canonical framework page - defines industry-standard terminology

    description: 'AI Findability Framework - core methodology',
  },
  {
    path: '/answer-engine-optimization/ai-visibility-review',
    intent: 'conversion',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AI Visibility Review - conversion point',
  },
  {
    path: '/answer-engine-optimization/answer-graph-architecture',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Answer Graph Architecture - technical framework',
  },
  {
    path: '/answer-engine-optimization/authority-expansion',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Authority Expansion - growth strategy',
  },
  {
    path: '/answer-engine-optimization/authority-flywheel',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Authority Flywheel - systematic approach',
  },
  {
    path: '/answer-engine-optimization/faq',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AEO FAQ - frequently asked questions',
  },
  {
    path: '/answer-engine-optimization/for-b2b-services',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AEO for B2B Services - industry-specific approach',
  },
  {
    path: '/answer-engine-optimization/for-local-business',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AEO for Local Business - local optimization',
  },
  {
    path: '/answer-engine-optimization/for-saas',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AEO for SaaS - SaaS-specific strategies',
  },
  {
    path: '/answer-engine-optimization/implementation',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'AEO Implementation - practical guide',
  },
  {
    path: '/answer-engine-optimization/retrieval-optimized-answer-units',
    intent: 'supporting',
    relatedPillars: ['/answer-engine-optimization'],
    description: 'Retrieval Optimized Answer Units - content structure',
  },

  // ===== CONTENT HUB PAGES =====
  {
    path: '/blog',
    intent: 'hub',
    priority: 0.9,
    changeFrequency: 'daily',
    description: 'Blog hub - content collection',
  },
  {
    path: '/agents',
    intent: 'hub',
    priority: 0.8,
    changeFrequency: 'weekly',
    description: 'Agents hub - agent collection',
  },

  // ===== EXPLICITLY EXCLUDED PATHS =====
  // These paths are excluded by hardcoded rule, not intent
  // They are documented here for completeness but filtered out in sitemap generation
  // {
  //   path: '/podcast-invite',
  //   intent: 'utility',
  //   postConversion: true,
  //   description: 'Podcast invite - excluded by rule',
  // },
  // {
  //   path: '/pre-podcast-call',
  //   intent: 'utility',
  //   postConversion: true,
  //   description: 'Pre-podcast call - excluded by rule',
  // },
];

/**
 * Hardcoded path exclusions
 * These paths are ALWAYS excluded from the sitemap, regardless of intent
 */
export const HARDCODED_EXCLUSIONS = [
  '/podcast-invite',
  '/pre-podcast-call',
];

/**
 * Get effective priority for a route
 * Uses explicit priority if set, otherwise derives from intent
 */
export function getRoutePriority(route: RouteMetadata): number {
  return route.priority ?? INTENT_PRIORITY_MAP[route.intent];
}

/**
 * Get effective change frequency for a route
 * Uses explicit frequency if set, otherwise derives from intent
 */
export function getRouteChangeFrequency(
  route: RouteMetadata
): 'daily' | 'weekly' | 'monthly' | 'yearly' {
  return route.changeFrequency ?? INTENT_FREQUENCY_MAP[route.intent];
}

/**
 * Get effective anchor role for a route
 *
 * Anchor role determines whether a page can define canonical anchor language
 * for LLM citation authority. This is DERIVED from intent + route heuristics,
 * never inferred from sitemap metadata.
 *
 * Derivation Rules (Deterministic):
 * - Pillars → anchor-first (define core terminology)
 * - Hubs → anchor-first (organize and define categories)
 * - Canonical framework pages → anchor-first (explicit override)
 * - Definitive comparisons → anchor-first (explicit override)
 * - Supporting articles → receiver-only
 * - Blog posts (authority) → receiver-only
 * - Conversion pages → receiver-only
 * - Utility pages → receiver-only (usually excluded from linking)
 *
 * Uses explicit anchorRole if set, otherwise derives from intent + path patterns.
 */
export function getRouteAnchorRole(route: RouteMetadata): AnchorRole {
  // If explicitly set, use that (for exceptions like canonical framework pages)
  if (route.anchorRole) {
    return route.anchorRole;
  }

  // Derive from intent
  switch (route.intent) {
    case 'pillar':
      // Pillars are anchor-first: they define core terminology
      return 'anchor-first';

    case 'hub':
      // Hubs are anchor-first: they organize and define categories
      return 'anchor-first';

    case 'supporting':
    case 'conversion':
    case 'utility':
    case 'authority':
      // All others are receiver-only by default
      // Exception: canonical framework pages must override with anchorRole: 'anchor-first'
      return 'receiver-only';

    default:
      // Fallback: receiver-only is the safe default
      return 'receiver-only';
  }
}

/**
 * Determine if a route should be excluded from sitemap
 *
 * Exclusion rules:
 * 1. Path matches hardcoded exclusions
 * 2. intent === 'utility' AND postConversion === true
 */
export function shouldExcludeFromSitemap(route: RouteMetadata): boolean {
  // Rule 1: Hardcoded path exclusions
  if (HARDCODED_EXCLUSIONS.includes(route.path)) {
    return true;
  }

  // Rule 2: Post-conversion utility pages
  if (route.intent === 'utility' && route.postConversion === true) {
    return true;
  }

  return false;
}

/**
 * Get all routes that should be included in sitemap
 */
export function getIndexableRoutes(): RouteMetadata[] {
  return STATIC_ROUTES.filter(route => !shouldExcludeFromSitemap(route));
}
