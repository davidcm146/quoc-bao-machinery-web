import { mergeAttributes, Node } from "@tiptap/core"

/**
 * Custom Tiptap block nodes for the Admin content editor (`rich-text-editor.tsx`).
 * Both render as plain HTML (no React NodeView), so the saved `contentVi`/`contentEn`
 * string stays a self-contained HTML blob a future public renderer can read with
 * `dangerouslySetInnerHTML` — no separate structured-content format to keep in sync.
 */

/** A YouTube embed (`embedUrl` set) or a direct video file (`embedUrl` null). */
export const VideoEmbed = Node.create({
  name: "videoEmbed",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: null as string | null },
      embedUrl: { default: null as string | null },
    }
  },

  parseHTML() {
    return [
      {
        tag: "div[data-type='video-embed']",
        getAttrs: (dom) => {
          const el = dom as HTMLElement
          const iframe = el.querySelector("iframe")
          const video = el.querySelector("video")
          return {
            src: el.getAttribute("data-src") ?? video?.getAttribute("src") ?? null,
            embedUrl: iframe?.getAttribute("src") ?? null,
          }
        },
      },
    ]
  },

  renderHTML({ HTMLAttributes, node }) {
    const { src, embedUrl } = node.attrs as { src: string; embedUrl: string | null }
    const wrapperAttrs = mergeAttributes(HTMLAttributes, { "data-type": "video-embed", "data-src": src })
    if (embedUrl) {
      return [
        "div",
        wrapperAttrs,
        ["iframe", { src: embedUrl, class: "aspect-video w-full rounded-lg", allowfullscreen: "true", frameborder: "0" }],
      ]
    }
    // preload=metadata: fetch only the first frame and duration until the reader presses play.
    return ["div", wrapperAttrs, ["video", { src, controls: "true", preload: "metadata", playsinline: "true", class: "w-full rounded-lg" }]]
  },
})

/** Links a product (by slug) into article content; renders as a small CTA card. */
export const ProductEmbed = Node.create({
  name: "productEmbed",
  group: "block",
  atom: true,
  selectable: true,
  draggable: true,

  addAttributes() {
    return {
      slug: { default: null as string | null },
      categorySlug: { default: null as string | null },
      name: { default: null as string | null },
      // "as-needed" i18n routing: "vi" (default) has no prefix, "en" needs `/en`.
      locale: { default: "vi" as string },
    }
  },

  parseHTML() {
    return [
      {
        tag: "div[data-type='product-embed']",
        getAttrs: (dom) => {
          const el = dom as HTMLElement
          return {
            slug: el.getAttribute("data-slug"),
            categorySlug: el.getAttribute("data-category-slug"),
            name: el.getAttribute("data-name"),
            locale: el.getAttribute("data-locale") ?? "vi",
          }
        },
      },
    ]
  },

  renderHTML({ HTMLAttributes, node }) {
    const { slug, categorySlug, name, locale } = node.attrs as {
      slug: string
      categorySlug: string
      name: string
      locale: string
    }
    const href = locale === "en" ? `/en/san-pham/${categorySlug}/${slug}` : `/san-pham/${categorySlug}/${slug}`
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        "data-type": "product-embed",
        "data-slug": slug,
        "data-category-slug": categorySlug,
        "data-name": name,
        "data-locale": locale,
        class: "not-prose flex flex-wrap items-center gap-2 rounded-[10px] border border-dashed border-primary bg-[#F4FAF6] p-3 text-sm",
      }),
      ["span", { class: "font-bold text-brand-dark" }, `Sản phẩm: ${name}`],
      ["a", { href, class: "font-semibold text-primary underline" }, "Xem báo giá →"],
    ]
  },
})
