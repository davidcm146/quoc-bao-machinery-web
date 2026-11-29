import "server-only"

/*
 * Writes for rent/buy requests (customer_requests table) (Data Access Layer).
 * Used by: Website forms: save a request (+ email notification); Admin: change status, set handled_at.
 * - Check authorization here (not only in the action) before touching the database
 * - Receive data already validated by ./schema
 */
