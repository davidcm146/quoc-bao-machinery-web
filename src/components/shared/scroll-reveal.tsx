"use client"

import { usePathname } from "@/i18n/navigation"
import { useEffect } from "react"

/**
 * One IntersectionObserver for the whole page: adds `.is-revealed` to every
 * `[data-reveal]` element the first time it scrolls into view. A MutationObserver
 * keeps watching for elements added after the initial scan (streamed-in content,
 * late client hydration) so nothing is left permanently stuck at `opacity:0` —
 * that previously showed up as blank gaps in the layout. Re-scans on client-side
 * navigation. Sections stay Server Components – they only need the `data-reveal`
 * attribute.
 */
export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    const noIntersectionObserver = !("IntersectionObserver" in window)

    const revealAll = (elements: NodeListOf<Element> | Element[]) => {
      elements.forEach((el) => el.classList.add("is-revealed"))
    }

    if (noIntersectionObserver) {
      revealAll(document.querySelectorAll("[data-reveal]:not(.is-revealed)"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add("is-revealed")
          observer.unobserve(entry.target)
        }
      },
      // Trigger slightly before the element is fully on screen
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    )

    const observeNew = (root: ParentNode) => {
      root
        .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
        .forEach((el) => observer.observe(el))
    }

    observeNew(document)

    // Catches elements that enter the DOM after this effect's initial scan
    // (e.g. content streamed in via Suspense, or late client-only renders).
    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.hasAttribute("data-reveal") && !node.classList.contains("is-revealed")) {
            observer.observe(node)
          }
          observeNew(node)
        })
      }
    })
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    // Safety net: never leave content invisible forever if something above misses it.
    const failsafe = window.setTimeout(() => {
      revealAll(document.querySelectorAll("[data-reveal]:not(.is-revealed)"))
    }, 4000)

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
      window.clearTimeout(failsafe)
    }
  }, [pathname])

  return null
}
