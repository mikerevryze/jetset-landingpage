// src/lib/useSectionView.js
// One IntersectionObserver hook. Fires section_view once per section id.

import { useEffect, useRef } from 'react'
import { track } from './analytics.js'

export function useSectionView(id) {
  const ref = useRef(null)
  const firedRef = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el || firedRef.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !firedRef.current) {
            firedRef.current = true
            track('section_view', { id })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [id])

  return ref
}
