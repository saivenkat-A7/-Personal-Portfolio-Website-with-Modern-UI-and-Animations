import { useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * useScrollReveal — returns a ref and a boolean `inView`.
 * Respects prefers-reduced-motion by always returning inView=true when motion is off.
 */
export default function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px', ...options })

  // Respect prefers-reduced-motion
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return { ref, inView: prefersReduced ? true : inView }
}
