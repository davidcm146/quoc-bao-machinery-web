import "server-only"

/*
 * Reads for rent/buy requests (customer_requests table) (Data Access Layer).
 * Used by: Admin: request list filtered by status/type, request detail.
 * - Cache public reads with "use cache" + cacheTag(cacheTags.…) from @/lib/cache-tags
 * - `select` only the fields the return type needs, then map with ./mappers
 */
