import { createNavigation } from "next-intl/navigation"

import { routing } from "./routing"

/**
 * Locale-aware `Link`/`redirect`/`usePathname`/`useRouter`, drop-in replacements
 * for their `next/link` and `next/navigation` equivalents: they read the current
 * locale from context and prefix hrefs automatically (so a link built from
 * `@/lib/routes` still lands on `/en/...` while browsing the English site).
 */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing)
