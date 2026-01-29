/**
 * Internal Links Component — Renders Contextual Internal Links
 *
 * This component renders recommended internal links based on the current page's intent.
 * It uses the internal linking system to generate contextual, AEO-optimized links.
 *
 * Usage:
 * <InternalLinks currentPath="/answer-engine-optimization" maxLinks={5} />
 *
 * Props:
 * - currentPath: The current page's path
 * - maxLinks: Maximum number of links to display (default: 5)
 * - className: Optional CSS classes for styling
 * - variant: Display style ('grid' | 'list' | 'inline') - default: 'grid'
 */

'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { STATIC_ROUTES } from '@/lib/route-manifest';
import { getOutboundLinks, InternalLink } from '@/lib/internal-linking';

interface InternalLinksProps {
  /** Current page path */
  currentPath: string;

  /** Maximum number of links to display */
  maxLinks?: number;

  /** Optional CSS classes */
  className?: string;

  /** Display variant */
  variant?: 'grid' | 'list' | 'inline';

  /** Optional title for the section */
  title?: string;
}

export default function InternalLinks({
  currentPath,
  maxLinks = 5,
  className = '',
  variant = 'grid',
  title = 'Related Resources',
}: InternalLinksProps) {
  // Find the current page in the route manifest
  const currentPage = STATIC_ROUTES.find(route => route.path === currentPath);

  if (!currentPage) {
    // Page not found in manifest - skip rendering
    return null;
  }

  // Get recommended outbound links
  const recommendedLinks = getOutboundLinks(currentPage);

  // Limit to maxLinks
  const linksToDisplay = recommendedLinks.slice(0, maxLinks);

  if (linksToDisplay.length === 0) {
    return null;
  }

  // Render based on variant
  if (variant === 'inline') {
    return (
      <div className={`flex flex-wrap gap-3 ${className}`}>
        {linksToDisplay.map((link: InternalLink) => (
          <Link
            key={link.path}
            href={link.path}
            className="inline-flex items-center gap-1 px-4 py-2 bg-brand-primary/10 hover:bg-brand-primary/20 border border-brand-primary/30 rounded-lg text-brand-primary hover:text-white transition-all duration-200 text-sm font-medium"
          >
            {link.label}
            <ArrowRight className="w-3 h-3" />
          </Link>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className={className}>
        {title && (
          <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        )}
        <ul className="space-y-3">
          {linksToDisplay.map((link: InternalLink) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className="flex items-center justify-between p-4 bg-black/30 hover:bg-brand-primary/10 border border-brand-primary/20 hover:border-brand-primary/40 rounded-lg transition-all duration-200 group"
              >
                <span className="text-gray-300 group-hover:text-brand-primary font-medium">
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // Default: grid variant
  return (
    <div className={className}>
      {title && (
        <h3 className="text-xl font-bold text-white mb-6">{title}</h3>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {linksToDisplay.map((link: InternalLink) => (
          <Link
            key={link.path}
            href={link.path}
            className="flex items-center justify-between p-5 bg-black/30 hover:bg-brand-primary/10 border border-brand-primary/20 hover:border-brand-primary/40 rounded-xl transition-all duration-200 group"
          >
            <div>
              <div className="text-gray-300 group-hover:text-brand-primary font-semibold mb-1">
                {link.label}
              </div>
              <div className="text-xs text-gray-500 capitalize">
                {link.intent}
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-brand-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
          </Link>
        ))}
      </div>
    </div>
  );
}

/**
 * Utility: Get links as plain array (for custom rendering)
 */
export function useInternalLinks(currentPath: string, maxLinks?: number): InternalLink[] {
  const currentPage = STATIC_ROUTES.find(route => route.path === currentPath);

  if (!currentPage) {
    return [];
  }

  const recommendedLinks = getOutboundLinks(currentPage);
  return maxLinks ? recommendedLinks.slice(0, maxLinks) : recommendedLinks;
}
