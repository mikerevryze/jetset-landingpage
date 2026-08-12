// src/components/BookCall.jsx  (Section 11)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'
import BookButton from './BookButton.jsx'
import { LINKS, SENDER } from '../data/jetset.js'

// A booking URL is "embeddable" if it points at a known calendar host that
// supports iframe embedding. Otherwise render the large button.
function isEmbeddable(url) {
  if (typeof url !== 'string' || url.startsWith('REPLACE_WITH')) return false
  return /calendly\.com|savvycal\.com|cal\.com|acuityscheduling\.com|hubspot\.com\/meetings/i.test(
    url,
  )
}

export default function BookCall() {
  const embeddable = isEmbeddable(LINKS.bookingUrl)

  return (
    <Section id="book" className="py-16">
      <SectionLabel>Next Step</SectionLabel>

      <div className="max-w-[50ch] space-y-4">
        <p className="font-display text-2xl font-bold leading-snug text-paper sm:text-3xl">
          Thirty minutes. No pitch deck.
        </p>
        <p className="text-lg leading-relaxed text-paper/85">
          Bring your opening pace and one studio you have coming up. You leave knowing the member
          count we would put in writing for it, and exactly what happens next.
        </p>
      </div>

      <div className="mt-8">
        {embeddable ? (
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
            <iframe
              src={LINKS.bookingUrl}
              title="Grab a time on the calendar"
              className="h-[680px] w-full"
              frameBorder="0"
            />
          </div>
        ) : (
          <BookButton location="book" className="w-full sm:w-auto">
            Grab a time on the calendar
          </BookButton>
        )}
      </div>

      {/* Fallback contact block */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="text-sm text-paper/70">Or reach Mike directly.</div>
        <div className="mt-2 font-display text-lg font-bold text-paper">{SENDER.name}</div>
        <div className="text-sm text-paper/70">{SENDER.title}</div>
        <div className="mt-2 flex flex-col gap-1 text-base">
          <a href={`mailto:${SENDER.email}`} className="text-mint hover:underline">
            {SENDER.email}
          </a>
          <a href={SENDER.phoneHref} className="text-mint hover:underline">
            {SENDER.phone}
          </a>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t border-white/10 pt-8">
        <span className="font-display text-base font-bold tracking-tight text-paper">REVRYZE</span>
        <span className="ml-3 text-sm text-paper/50">Revryze. Charlotte, NC.</span>
      </footer>
    </Section>
  )
}
