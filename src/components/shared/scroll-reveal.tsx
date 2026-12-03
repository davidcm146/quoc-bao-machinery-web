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
    let observer: IntersectionObserver | null = null
    let mutationObserver: MutationObserver | null = null
    let failsafe: number | null = null

    function start() {
      const revealAll = (elements: NodeListOf<Element> | Element[]) => {
        elements.forEach((el) => el.classList.add("is-revealed"))
      }

      if (!("IntersectionObserver" in window)) {
        revealAll(document.querySelectorAll("[data-reveal]:not(.is-revealed)"))
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add("is-revealed")
            observer?.unobserve(entry.target)
          }
        },
        // Trigger slightly before the element is fully on screen
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      )

      const observeNew = (root: ParentNode) => {
        root
          .querySelectorAll<HTMLElement>("[data-reveal]:not(.is-revealed)")
          .forEach((el) => observer?.observe(el))
      }

      observeNew(document)

      // Catches elements that enter the DOM after this effect's initial scan
      // (e.g. content streamed in via Suspense, or late client-only renders).
      mutationObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          mutation.addedNodes.forEach((node) => {
            if (!(node instanceof HTMLElement)) return
            if (node.hasAttribute("data-reveal") && !node.classList.contains("is-revealed")) {
              observer?.observe(node)
            }
            observeNew(node)
          })
        }
      })
      mutationObserver.observe(document.body, { childList: true, subtree: true })

      // Safety net: never leave content invisible forever if something above misses it.
      failsafe = window.setTimeout(() => {
        revealAll(document.querySelectorAll("[data-reveal]:not(.is-revealed)"))
      }, 4000)
    }

    // This effect (in the root layout) can run — and, worse, its observer can
    // immediately fire for whatever's already on screen — before some other
    // section further down the tree has actually finished hydrating, since
    // Next.js doesn't hydrate the whole page as one atomic step. Mutating that
    // section's DOM first is exactly the "server HTML didn't match client
    // properties" warning. `window.load` only fires once every initial
    // script has finished running, which in practice means hydration of the
    // whole page is done — a real signal instead of a guessed delay. It has
    // already fired by the time of a later client-side navigation, so those
    // just get a one-frame buffer instead of waiting on an event that'll never
    // come again.
    if (document.readyState === "complete") {
      const raf = requestAnimationFrame(start)
      return () => {
        cancelAnimationFrame(raf)
        observer?.disconnect()
        mutationObserver?.disconnect()
        if (failsafe !== null) window.clearTimeout(failsafe)
      }
    }

    window.addEventListener("load", start, { once: true })
    return () => {
      window.removeEventListener("load", start)
      observer?.disconnect()
      mutationObserver?.disconnect()
      if (failsafe !== null) window.clearTimeout(failsafe)
    }
  }, [pathname])

  return null
}
