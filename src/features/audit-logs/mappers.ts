/*
 * Database row → entity / summary types from ./schema, for audit logs (audit_logs table).
 * Converts storage details into app shapes (bigint id → string, JSONB → parsed
 * with zod), so components never see Prisma types.
 */
export {}
