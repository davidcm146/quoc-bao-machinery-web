import sanitizeHtml from "sanitize-html"

/**
 * Sanitizes `contentVi`/`contentEn` HTML from the Admin rich-text editor
 * (see `@/components/admin/rich-text-nodes`) to exactly the tags/attributes
 * it can actually produce. Admin content is public-facing HTML rendered with
 * `dangerouslySetInnerHTML` on the article page — an admin account (or a
 * stolen session) pasting `<script>`/`<iframe src="javascript:...">`/an
 * `onerror=` handler must never execute in a visitor's browser.
 *
 * Called twice: once in the mutation before saving (keeps bad HTML out of the
 * database) and once right before rendering (defense in depth for anything
 * already stored, or saved by a path that forgot to sanitize).
 */
export function sanitizeArticleHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      "p",
      "h2",
      "h3",
      "strong",
      "em",
      "s",
      "br",
      "hr",
      "blockquote",
      "ul",
      "ol",
      "li",
      "a",
      "img",
      "span",
      "div",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "iframe",
      "video",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "width", "height"],
      video: ["src", "controls", "preload", "playsinline"],
      iframe: ["src", "class", "allowfullscreen", "frameborder"],
      div: ["data-type", "data-src", "data-slug", "data-category-slug", "data-name", "class"],
      span: ["class"],
      th: ["colspan", "rowspan"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemes: ["http", "https", "mailto"],
    allowedSchemesByTag: {
      img: ["http", "https"],
      video: ["http", "https"],
      iframe: ["https"],
    },
    // Only a real YouTube embed survives; any other iframe src is dropped.
    allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com"],
    allowIframeRelativeUrls: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  })
}
