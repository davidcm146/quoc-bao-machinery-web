import "server-only"

/*
 * Reads for admin accounts (users table) (Data Access Layer).
 * Used by: Admin: user list; current user for authorization. Never select password_hash outside auth.
 * - Cache public reads with "use cache" + cacheTag(cacheTags.…) from @/lib/cache-tags
 * - `select` only the fields the return type needs, then map with ./mappers
 */
