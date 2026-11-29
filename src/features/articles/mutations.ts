import "server-only"

/*
 * Writes for articles (events, products, projects) (Data Access Layer).
 * Used by: Admin: create, update, delete articles (also writes an audit_logs row).
 * - Check authorization here (not only in the action) before touching the database
 * - Receive data already validated by ./schema
 */
