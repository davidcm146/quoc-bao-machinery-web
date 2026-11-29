import "server-only"

/*
 * Reads for articles (events, products, projects) (Data Access Layer).
 * Used by: public pages: latest articles, articles by category, article page by slug_vi / slug_en; Admin: article list.
 * - Cache public reads with "use cache" + cacheTag(cacheTags.…) from @/lib/cache-tags
 * - `select` only the fields the return type needs, then map with ./mappers
 */
