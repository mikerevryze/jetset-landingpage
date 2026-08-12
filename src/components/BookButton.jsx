// src/components/BookButton.jsx
// The single booking action, repeated at natural stopping points.
import { LINKS } from '../data/jetset.js'
import { track } from '../lib/analytics.js'

export default function BookButton({ location, children, className = '' }) {
  const href = LINKS.bookingUrl
  const configured = typeof href === 'string' && href.length > 0 && !href.startsWith('REPLACE_WITH')

  function handleClick() {
    track('booking_click', { location })
  }

  return (
    <a
      href={configured ? href : '#book'}
      target={configured ? '_blank' : undefined}
      rel={configured ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
      className={`inline-flex min-h-[52px] items-center justify-center rounded-full bg-mint px-8 py-3.5 text-center font-display text-base font-bold text-ink transition-transform duration-150 hover:scale-[1.02] active:scale-[0.99] ${className}`}
    >
      {children}
    </a>
  )
}
