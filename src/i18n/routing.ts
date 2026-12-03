import { defineRouting } from "next-intl/routing"

/**
 * Vietnamese is the default locale and keeps unprefixed URLs (e.g. `/san-pham`);
 * English pages live under `/en/...` (e.g. `/en/products`). See AGENTS.md: Next.js
 * 16 renamed the `middleware` file convention to `proxy` — the proxy.ts file in
 * the repo root wires this routing config into that renamed convention.
 */
export const routing = defineRouting({
  locales: ["vi", "en"],
  defaultLocale: "vi",
  localePrefix: "as-needed",
})

export type AppLocale = (typeof routing.locales)[number]
