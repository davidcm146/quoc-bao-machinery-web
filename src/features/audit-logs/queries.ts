import "server-only"

/*
 * Reads for audit logs (audit_logs table) (Data Access Layer).
 * Used by: Admin: history of one entity (entity_id), recent activity (created_at).
 * - Cache public reads with "use cache" + cacheTag(cacheTags.…) from @/lib/cache-tags
 * - `select` only the fields the return type needs, then map with ./mappers
 */
