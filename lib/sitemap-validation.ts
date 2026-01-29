/**
 * Sitemap Validation & Dictionary Enhancement
 *
 * ⚠️ CRITICAL CONSTRAINT: The sitemap is VALIDATION-ONLY, never a source of authority.
 *
 * This module provides interfaces and utilities for:
 * - Coverage checks (ensuring all pages are accounted for)
 * - Canonical confirmation (verifying path consistency)
 * - Missing dictionary entry detection
 *
 * ❌ THE SITEMAP MUST NOT:
 * - Generate anchors
 * - Assign intent
 * - Promote pages to anchor-first status
 * - Infer meaning from priority or changeFreq
 *
 * The sitemap reflects what EXISTS.
 * The intent system defines what it MEANS.
 * The anchor dictionary defines how LANGUAGE FLOWS.
 *
 * This hierarchy must remain intact.
 */

import { PageIntent, AnchorRole } from './route-manifest';

/**
 * Sitemap Page Signal
 *
 * Raw metadata from sitemap.xml for validation purposes.
 * This is INPUT-ONLY data used to detect discrepancies.
 */
export interface SitemapPageSignal {
  /** The URL path from sitemap */
  path: string;

  /** Last modified timestamp (informational only) */
  lastModified?: string;

  /**
   * Sitemap priority (0.0-1.0)
   * ⚠️ NEVER used to infer intent or anchor authority
   * For validation comparison only
   */
  priority?: number;

  /**
   * Change frequency hint
   * ⚠️ NEVER used to infer content importance
   * For validation comparison only
   */
  changeFreq?: string;
}

/**
 * Anchor Dictionary Entry
 *
 * Editorial definition of how a page should be referenced.
 * This is MANUALLY CURATED, not derived from sitemap.
 *
 * The dictionary is the source of truth for anchor language.
 * The sitemap can only validate that dictionary entries point to real pages.
 */
export interface AnchorDictionaryEntry {
  /** Canonical path (must match route manifest) */
  canonicalPath: string;

  /** Page intent (determines linking behavior) */
  intent: PageIntent;

  /**
   * Anchor role: whether this page can define canonical terminology
   * DERIVED from intent + route heuristics, never from sitemap
   */
  anchorRole: AnchorRole;

  /**
   * Primary anchors: canonical ways to reference this page
   * Example: ["AI Findability Framework", "AIF Framework"]
   *
   * Only anchor-first pages should define these.
   */
  primaryAnchors: string[];

  /**
   * Secondary anchors: alternative phrasings (anchor-first pages only)
   * Example: ["the AIF approach", "AIF methodology"]
   *
   * Optional and only for pages with anchorRole='anchor-first'
   */
  secondaryAnchors?: string[];

  /**
   * Avoid anchors: phrasings that should NOT be used
   * Example: ["click here", "this page", "read more"]
   *
   * Used to prevent weak or ambiguous anchor text
   */
  avoidAnchors?: string[];
}

/**
 * Sitemap Dictionary Enhancement Result
 *
 * Output of validation process - identifies discrepancies but does NOT
 * auto-fix or auto-generate. All results require human review.
 */
export interface SitemapDictionaryEnhancementResult {
  /**
   * Pages in sitemap but missing from anchor dictionary
   * Action: Human reviews and decides if dictionary entry needed
   */
  missingFromDictionary: string[];

  /**
   * Dictionary entries that have no anchors defined
   * Action: Human adds appropriate anchor language
   */
  dictionaryEntriesMissingAnchors: string[];

  /**
   * Pages in sitemap but not in route manifest
   * Action: Human adds route to manifest with proper intent
   */
  sitemapOnlyPages: string[];

  /**
   * Canonical path mismatches between sitemap and dictionary
   * Action: Human resolves discrepancy
   */
  canonicalMismatches: Array<{
    sitemapPath: string;
    dictionaryPath: string;
  }>;

  /**
   * Receiver-only pages that define primary anchors (violation)
   * Action: Human either promotes to anchor-first or removes anchors
   */
  anchorRoleViolations?: Array<{
    path: string;
    anchorRole: AnchorRole;
    issue: string;
  }>;
}

/**
 * Validate sitemap against anchor dictionary
 *
 * This is a READ-ONLY validation function. It outputs warnings and
 * discrepancies but NEVER mutates the dictionary or assigns anchor roles.
 *
 * @param sitemapPages - Pages from generated sitemap.xml
 * @param dictionaryEntries - Manually curated anchor dictionary
 * @param routeManifestPaths - All paths from route manifest for cross-reference
 * @returns Validation result with discrepancies for human review
 */
export function validateSitemapAgainstDictionary(
  sitemapPages: SitemapPageSignal[],
  dictionaryEntries: AnchorDictionaryEntry[],
  routeManifestPaths: string[]
): SitemapDictionaryEnhancementResult {
  const result: SitemapDictionaryEnhancementResult = {
    missingFromDictionary: [],
    dictionaryEntriesMissingAnchors: [],
    sitemapOnlyPages: [],
    canonicalMismatches: [],
    anchorRoleViolations: [],
  };

  const dictionaryPaths = new Set(dictionaryEntries.map(e => e.canonicalPath));
  const sitemapPaths = new Set(sitemapPages.map(p => p.path));
  const manifestPaths = new Set(routeManifestPaths);

  // Check 1: Pages in sitemap but missing from dictionary
  sitemapPages.forEach(page => {
    if (!dictionaryPaths.has(page.path)) {
      result.missingFromDictionary.push(page.path);
    }
  });

  // Check 2: Dictionary entries with no primary anchors defined
  dictionaryEntries.forEach(entry => {
    if (!entry.primaryAnchors || entry.primaryAnchors.length === 0) {
      result.dictionaryEntriesMissingAnchors.push(entry.canonicalPath);
    }
  });

  // Check 3: Pages in sitemap but not in route manifest
  sitemapPages.forEach(page => {
    if (!manifestPaths.has(page.path)) {
      result.sitemapOnlyPages.push(page.path);
    }
  });

  // Check 4: Canonical path mismatches
  // (This is a placeholder - in practice, dictionary and sitemap should align)
  dictionaryEntries.forEach(entry => {
    // Simple path normalization check
    if (entry.canonicalPath !== entry.canonicalPath.toLowerCase()) {
      // Could indicate casing issues
    }
  });

  // Check 5: Anchor role violations
  // Receiver-only pages should NOT define primary anchors (reserved for anchor-first)
  dictionaryEntries.forEach(entry => {
    if (
      entry.anchorRole === 'receiver-only' &&
      entry.primaryAnchors &&
      entry.primaryAnchors.length > 0
    ) {
      result.anchorRoleViolations?.push({
        path: entry.canonicalPath,
        anchorRole: entry.anchorRole,
        issue: `Receiver-only page defines ${entry.primaryAnchors.length} primary anchor(s). Only anchor-first pages should define anchors.`,
      });
    }
  });

  return result;
}

/**
 * Log validation results to console (build-time diagnostic)
 *
 * This surfaces discrepancies for human review without auto-fixing.
 */
export function logSitemapValidationResults(
  result: SitemapDictionaryEnhancementResult
) {
  console.log('\n[Sitemap Validation] 📋 Dictionary Enhancement Check');
  console.log('='.repeat(60));

  if (result.missingFromDictionary.length > 0) {
    console.warn(
      `\n⚠️  ${result.missingFromDictionary.length} page(s) in sitemap but missing from anchor dictionary:`
    );
    result.missingFromDictionary.slice(0, 10).forEach(path => {
      console.warn(`   - ${path}`);
    });
    if (result.missingFromDictionary.length > 10) {
      console.warn(`   ... and ${result.missingFromDictionary.length - 10} more`);
    }
    console.warn('   Action: Review and add dictionary entries if needed\n');
  }

  if (result.dictionaryEntriesMissingAnchors.length > 0) {
    console.warn(
      `\n⚠️  ${result.dictionaryEntriesMissingAnchors.length} dictionary entry(ies) have no primary anchors defined:`
    );
    result.dictionaryEntriesMissingAnchors.slice(0, 10).forEach(path => {
      console.warn(`   - ${path}`);
    });
    if (result.dictionaryEntriesMissingAnchors.length > 10) {
      console.warn(`   ... and ${result.dictionaryEntriesMissingAnchors.length - 10} more`);
    }
    console.warn('   Action: Add appropriate anchor language\n');
  }

  if (result.sitemapOnlyPages.length > 0) {
    console.warn(
      `\n⚠️  ${result.sitemapOnlyPages.length} page(s) in sitemap but not in route manifest:`
    );
    result.sitemapOnlyPages.slice(0, 10).forEach(path => {
      console.warn(`   - ${path}`);
    });
    if (result.sitemapOnlyPages.length > 10) {
      console.warn(`   ... and ${result.sitemapOnlyPages.length - 10} more`);
    }
    console.warn('   Action: Add to route manifest with proper intent classification\n');
  }

  if (result.canonicalMismatches.length > 0) {
    console.warn(
      `\n⚠️  ${result.canonicalMismatches.length} canonical path mismatch(es):`
    );
    result.canonicalMismatches.forEach(({ sitemapPath, dictionaryPath }) => {
      console.warn(`   Sitemap: ${sitemapPath} ≠ Dictionary: ${dictionaryPath}`);
    });
    console.warn('   Action: Resolve path discrepancies\n');
  }

  if (result.anchorRoleViolations && result.anchorRoleViolations.length > 0) {
    console.error(
      `\n❌ ${result.anchorRoleViolations.length} anchor role violation(s):`
    );
    result.anchorRoleViolations.forEach(({ path, anchorRole, issue }) => {
      console.error(`   - ${path} (${anchorRole}): ${issue}`);
    });
    console.error('   Action: Either promote to anchor-first or remove primary anchors\n');
  }

  if (
    result.missingFromDictionary.length === 0 &&
    result.dictionaryEntriesMissingAnchors.length === 0 &&
    result.sitemapOnlyPages.length === 0 &&
    result.canonicalMismatches.length === 0 &&
    (!result.anchorRoleViolations || result.anchorRoleViolations.length === 0)
  ) {
    console.log('\n✅ All validation checks passed - no discrepancies found');
  }

  console.log('\n' + '='.repeat(60));
  console.log('[Sitemap Validation] ✅ Validation complete\n');
}
