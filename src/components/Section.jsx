// src/components/Section.jsx
// Wrapper that owns the anchor id and fires section_view on scroll into view.
import { useSectionView } from '../lib/useSectionView.js'

export default function Section({ id, className = '', children }) {
  const ref = useSectionView(id)
  return (
    <section id={id} ref={ref} className={`w-full px-5 sm:px-6 ${className}`}>
      <div className="mx-auto w-full max-w-content">{children}</div>
    </section>
  )
}
