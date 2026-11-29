"use server"

import "server-only"

/*
 * Server Actions for rent/buy requests (customer_requests table): thin wrappers called by forms.
 * - Validate input with ./schema (safeParse → failValidation)
 * - Call ./mutations, then updateTag(cacheTags.…) for every read it affects
 * - Return ActionResult from @/lib/action-result
 */
