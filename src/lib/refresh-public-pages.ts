import "server-only"

import { revalidatePath, updateTag } from "next/cache"

import type { cacheTags } from "@/lib/cache-tags"

/**
 * After an Admin write to products or articles (call it from the Server Action):
 *
 * 1. `updateTag(tag)` expires the "use cache" data read from that table, and the
 *    Admin who saved reads the new data straight away.
 * 2. `revalidatePath("/[locale]", "layout")` expires every public page rendered
 *    under the `[locale]` layout.
 *
 * Step 2 is needed because pages pre-rendered at build time (every product and
 * article page from generateStaticParams, the lists, the home page) are stored
 * without the `cacheTag` tags their data used (Next 16.4 with Cache Components),
 * so step 1 alone never reaches them: they keep the old images and videos until
 * the next deploy. Their path tags are stored, and the `[locale]` layout is a
 * parent of every public page, so this one call covers them all, including the
 * old URL of a renamed product. The site is small, so re-rendering every page on
 * its next visit is cheap.
 */
export function refreshPublicPages(tag: (typeof cacheTags)["products" | "articles"]) {
  updateTag(tag)
  revalidatePath("/[locale]", "layout")
}
