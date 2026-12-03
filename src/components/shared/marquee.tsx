"use client"

import { useEffect, useRef } from "react"

import { cn } from "@/lib/utils"

/** How fast the strip scrolls, in pixels/second — independent of how many items are in it,
 * so a short list and a long list both feel the same speed instead of a long list racing by. */
const SPEED_PX_PER_SECOND = 40

/**
 * Continuously-scrolling horizontal strip (logo marquees): pass the items
 * already duplicated once (`[...items, ...items]`) as `children` for a
 * seamless loop. Driven by `requestAnimationFrame` instead of a CSS
 * `@keyframes` animation — pausing on hover is then just "stop moving the
 * translateX", so it can never restart from the beginning the way a
 * CSS-`animation-play-state` pause/resume occasionally does in some browsers.
 * Respects `prefers-reduced-motion` by never starting at all.
 */
export function Marquee({
  children,
  className,
  trackClassName,
  fadeEdgeColor,
}: {
  children: React.ReactNode
  /** The hoverable/clipping wrapper (e.g. `overflow-hidden`). */
  className?: string
  /** The moving track itself — set the gap between items here (e.g. `gap-5`). */
  trackClassName?: string
  /** Set to fade the left/right edges into this background color, e.g. `"#F4FAF6"`. */
  fadeEdgeColor?: string
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const positionRef = useRef(0)
  const pausedRef = useRef(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    let lastTime: number | null = null

    function tick(time: number) {
      const track = trackRef.current
      if (lastTime === null) lastTime = time
      const dt = time - lastTime
      lastTime = time

      if (!pausedRef.current && track) {
        positionRef.current -= (SPEED_PX_PER_SECOND * dt) / 1000
        // Content is duplicated once by the caller, so half the track width is one full
        // loop — wrap by that amount so the seam between the two copies is never visible.
        const halfWidth = track.scrollWidth / 2
        if (halfWidth > 0 && positionRef.current <= -halfWidth) positionRef.current += halfWidth
        track.style.transform = `translateX(${positionRef.current}px)`
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
    >
      <div ref={trackRef} className={cn("flex w-max", trackClassName)}>
        {children}
      </div>
      {fadeEdgeColor && (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12"
            style={{ background: `linear-gradient(to right, ${fadeEdgeColor}, transparent)` }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12"
            style={{ background: `linear-gradient(to left, ${fadeEdgeColor}, transparent)` }}
          />
        </>
      )}
    </div>
  )
}
