/**
 * URL patterns for entity pages, in one place, so links, canonicals and the
 * sitemap can never drift apart. Fixed pages keep their hrefs in config/site.ts.
 */
export const routes = {
  category: (slug: string) => `/san-pham/${slug}`,
  product: (categorySlug: string, slug: string) => `/san-pham/${categorySlug}/${slug}`,
  news: () => "/tin-tuc",
  newsCategory: (categorySlug: string) => `/tin-tuc/chuyen-muc/${categorySlug}`,
  article: (slug: string) => `/tin-tuc/${slug}`,
  rental: () => "/cho-thue-may-ep-bun",
  search: (q: string) => `/tim-kiem?q=${encodeURIComponent(q)}`,
}
