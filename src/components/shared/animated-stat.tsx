"use client"

import { useEffect, useRef, useState } from "react"

const DURATION_MS = 1400

/**
 * Counts up the leading integer in `value` (e.g. "216", "9+", "120+") from 0
 * once it scrolls into view. SSR/no-JS renders the real final value directly,
 * so nothing is lost without JavaScript — the count-up is a pure enhancement.
 * A value with no leading number (a placeholder like "[xx] m²") never animates.
 */
export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const match = value.match(/^(\d+)(.*)$/)
    const node = ref.current
    if (!match || !node) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const target = Number(match[1])
    const suffix = match[2]
    let frameId = 0
    let startTime: number | null = null

    function tick(timestamp: number) {
      if (startTime === null) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / DURATION_MS, 1)
      setDisplay(`${Math.round(target * progress)}${suffix}`)
      if (progress < 1) frameId = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.disconnect()
          setDisplay(`0${suffix}`)
          frameId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [value])

  return <span ref={ref}>{display}</span>
}
