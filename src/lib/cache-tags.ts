/**
 * Cache tags shared by queries (`cacheTag(...)` inside "use cache") and
 * mutations (`updateTag(...)` in Server Actions, `revalidateTag(...)` elsewhere).
 * Keeping them in one place means a write can never miss the reads it affects.
 * One tag per table the public site reads: any write to the table refreshes every
 * cached list and detail page built from it (the site is small, so this is cheap).
 */
export const cacheTags = {
  products: "products",
  articles: "articles",
  customerRequests: "customer-requests",
} as const
