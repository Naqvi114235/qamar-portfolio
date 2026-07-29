import { useEffect, useRef, useState } from "react"

/**
 * Reveals an element once it scrolls into view. Returns a ref to attach and a
 * boolean to drive the transition classes.
 *
 * Unobserves after the first hit — these sections never need to re-animate,
 * and leaving observers attached on a 10-card grid is wasted work.
 */
export function useReveal<T extends HTMLElement>(rootMargin = "0px 0px -12% 0px") {
  const ref = useRef<T>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // No IntersectionObserver (or a test env): show content rather than hide it.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true)
      return
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.unobserve(el)
        }
      },
      { rootMargin, threshold: 0.05 },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [rootMargin])

  return { ref, shown }
}
