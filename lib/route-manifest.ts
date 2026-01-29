/**
 * Route Manifest — Single Source of Truth for Site Structure
 *
 * This manifest defines all routes, their intent classification, and metadata.
 * It serves as the foundation for sitemap generation.
 */

export type PageIntent =
  | 'pillar'
  | 'hub'
  | 'supporting'
  | 'conversion'
  | 'utility'
  | 'authority';

export type AnchorRole = 'anchor-first' | 'receiver-only';

export interface RouteMetadata {
  path: string;
  intent: PageIntent;
  priority?: number;
  changeFrequency?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  postConversion?: boolean;
  relatedPillars?: string[];
  description?: string;
  anchorRole?: AnchorRole;
}

export const INTENT_PRIORITY_MAP: Record<PageIntent, number> = {
  pillar: 1.0,
  hub: 0.9,
  conversion: 0.8,
  supporting: 0.7,
  authority: 0.5,
  utility: 0.3,
};

export const INTENT_FREQUENCY_MAP: Record<PageIntent, 'daily' | 'weekly' | 'monthly' | 'yearly'> = {
  pillar: 'weekly',
  hub: 'weekly',
  supporting: 'weekly',
  conversion: 'monthly',
  authority: 'monthly',
  utility: 'yearly',
};

/**
 * Static Routes Manifest for The Assure Group
 */
export const STATIC_ROUTES: RouteMetadata[] = [
  // Homepage
  {
    path: '/',
    intent: 'pillar',
    priority: 1.0,
    description: 'Homepage - main entry point',
  },

  // Content Hub
  {
    path: '/blog',
    intent: 'hub',
    priority: 0.9,
    changeFrequency: 'daily',
    description: 'Blog hub - content collection',
  },

  // Conversion
  {
    path: '/contact',
    intent: 'conversion',
    description: 'Contact page - primary conversion point',
  },

  // Legal/Utility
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
];

export const HARDCODED_EXCLUSIONS: string[] = [];

export function getRoutePriority(route: RouteMetadata): number {
  return route.priority ?? INTENT_PRIORITY_MAP[route.intent];
}

export function getRouteChangeFrequency(
  route: RouteMetadata
): 'daily' | 'weekly' | 'monthly' | 'yearly' {
  return route.changeFrequency ?? INTENT_FREQUENCY_MAP[route.intent];
}

export function getRouteAnchorRole(route: RouteMetadata): AnchorRole {
  if (route.anchorRole) {
    return route.anchorRole;
  }

  switch (route.intent) {
    case 'pillar':
    case 'hub':
      return 'anchor-first';
    case 'supporting':
    case 'conversion':
    case 'utility':
    case 'authority':
    default:
      return 'receiver-only';
  }
}

export function shouldExcludeFromSitemap(route: RouteMetadata): boolean {
  if (HARDCODED_EXCLUSIONS.includes(route.path)) {
    return true;
  }

  if (route.intent === 'utility' && route.postConversion === true) {
    return true;
  }

  return false;
}

export function getIndexableRoutes(): RouteMetadata[] {
  return STATIC_ROUTES.filter(route => !shouldExcludeFromSitemap(route));
}
