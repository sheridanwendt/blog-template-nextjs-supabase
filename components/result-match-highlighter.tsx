import React from "react";

type Props = {
  text: string;
  match: string;
};

type HighlightPart = {
  text: string;
  isHighlighted: boolean;
};

/**
 * Highlights the match in the text similar to Algolia InstantSearch
 * @param text - The text to highlight the match in
 * @param match - The search query (can contain multiple words)
 * @returns A highlighted text with each matching portion highlighted
 * @example
 * <ResultMatchHighlighter text="Kawasaki Brute Force 300 KVF300 2025" match="ka rute" />
 * // Output: Highlights "Ka" in "Kawasaki" and "rute" in "Brute"
 */
export function ResultMatchHighlighter({ text, match }: Props) {
  const parts = getHighlightParts(text, match);

  return (
    <div className="inline">
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          {part.isHighlighted ? (
            <mark className="bg-[#fff000]  px-0.5 rounded">{part.text}</mark>
          ) : (
            <span>{part.text}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/**
 * Splits text into parts based on search matches (Algolia-style)
 * Handles:
 * - Case-insensitive matching
 * - Multiple search terms
 * - Partial word matches
 * - Preserves original text casing
 */
function getHighlightParts(text: string, query: string): HighlightPart[] {
  if (!query.trim()) {
    return [{ text, isHighlighted: false }];
  }

  // Split query into individual terms and filter empty strings
  const searchTerms = query
    .trim()
    .split(/\s+/)
    .filter((term) => term.length > 0);

  if (searchTerms.length === 0) {
    return [{ text, isHighlighted: false }];
  }

  // Find all match positions for all search terms
  const matches: Array<{ start: number; end: number }> = [];

  searchTerms.forEach((term) => {
    const lowerText = text.toLowerCase();
    const lowerTerm = term.toLowerCase();
    let startIndex = 0;

    while (startIndex < text.length) {
      const index = lowerText.indexOf(lowerTerm, startIndex);
      if (index === -1) break;

      matches.push({
        start: index,
        end: index + term.length,
      });

      startIndex = index + 1; // Move to next position to find overlapping matches
    }
  });

  // If no matches found, return the original text
  if (matches.length === 0) {
    return [{ text, isHighlighted: false }];
  }

  // Sort matches by start position
  matches.sort((a, b) => a.start - b.start);

  // Merge overlapping matches
  const mergedMatches: Array<{ start: number; end: number }> = [];
  let currentMatch = matches[0];

  for (let i = 1; i < matches.length; i++) {
    const match = matches[i];
    if (match.start <= currentMatch.end) {
      // Overlapping or adjacent - merge them
      currentMatch.end = Math.max(currentMatch.end, match.end);
    } else {
      // Non-overlapping - push current and start new
      mergedMatches.push(currentMatch);
      currentMatch = match;
    }
  }
  mergedMatches.push(currentMatch);

  // Build the parts array
  const parts: HighlightPart[] = [];
  let lastIndex = 0;

  mergedMatches.forEach((match) => {
    // Add non-highlighted part before this match
    if (match.start > lastIndex) {
      parts.push({
        text: text.substring(lastIndex, match.start),
        isHighlighted: false,
      });
    }

    // Add highlighted part
    parts.push({
      text: text.substring(match.start, match.end),
      isHighlighted: true,
    });

    lastIndex = match.end;
  });

  // Add remaining non-highlighted part
  if (lastIndex < text.length) {
    parts.push({
      text: text.substring(lastIndex),
      isHighlighted: false,
    });
  }

  return parts;
}
