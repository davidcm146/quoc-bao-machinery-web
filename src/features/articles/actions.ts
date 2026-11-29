"use server"

import "server-only"

/*
 * Server Actions for articles (events, products, projects): thin wrappers called by forms.
 * - Validate input with ./schema (safeParse → failValidation)
 * - Call ./mutations, then updateTag(cacheTags.…) for every read it affects
 * - Return ActionResult from @/lib/action-result
 */
