import "server-only"

/*
 * Writes for admin accounts (users table) (Data Access Layer).
 * Used by: Admin: create user (hash the password), activate/deactivate, record last_login_at.
 * - Check authorization here (not only in the action) before touching the database
 * - Receive data already validated by ./schema
 */
