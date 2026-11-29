/*
 * Database row → entity / summary types from ./schema, for articles (events, products, projects).
 * Converts storage details into app shapes (bigint id → string, JSONB → parsed
 * with zod), so components never see Prisma types.
 */
export {}
