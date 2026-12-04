/**
 * The current year, for "© 2026" lines. Cache Components refuses `new Date()`
 * while pre-rendering a page, so the date is read inside a cached function;
 * the cache entry expires on its own, so the year still rolls over.
 */
export async function getCurrentYear() {
  "use cache"
  return new Date().getFullYear()
}
