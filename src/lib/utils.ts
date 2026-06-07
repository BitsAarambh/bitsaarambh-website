/** Format a date for display, e.g. "Jun 6, 2026". */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** Format a date as month + year, e.g. "Feb 2026". */
export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
}

/** ISO date (YYYY-MM-DD) for <time datetime> attributes. */
export function isoDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

/** Turn a tag into a URL-safe slug. */
export function tagSlug(tag: string): string {
  return tag.toLowerCase().replace(/\s+/g, '-');
}
