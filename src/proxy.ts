import createMiddleware from "next-intl/middleware"

import { routing } from "./i18n/routing"

/**
 * Next.js 16 renamed the `middleware` file convention to `proxy` (AGENTS.md:
 * read `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`
 * before touching this file). `next-intl`'s middleware factory still returns a
 * plain (request) => response handler, so it just moves under the new name.
 *
 * `/admin` and `/api` are excluded from locale routing: the admin tool is
 * Vietnamese-only and never gets an `/en` counterpart.
 */
export default createMiddleware(routing)

export const config = {
  matcher: ["/((?!api|admin|_next|_vercel|.*\\..*).*)"],
}
