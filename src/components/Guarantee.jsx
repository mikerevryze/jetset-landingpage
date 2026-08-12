// src/components/Guarantee.jsx  (Section 8)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'
import BookButton from './BookButton.jsx'

export default function Guarantee() {
  return (
    <Section id="guarantee" className="py-16">
      <SectionLabel>The Guarantee</SectionLabel>

      <div className="max-w-[46ch] space-y-4">
        <p className="font-display text-2xl font-bold leading-snug text-paper sm:text-3xl">
          We agree on a member count at opening before the engagement starts, and it goes in the
          agreement.
        </p>
        <p className="text-lg leading-relaxed text-paper/85">
          Flat fee. No revenue share. No per-lead cost. No percentage of what we sell.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="font-display text-lg font-bold text-paper">Hiring a salesperson</div>
          <p className="mt-2 text-base leading-relaxed text-paper/80">
            Costs you salary whether they hit the number or not. The risk sits with you.
          </p>
        </div>
        <div className="rounded-2xl border border-mint/50 bg-mint/[0.06] p-6">
          <div className="font-display text-lg font-bold text-mint">Hiring Revryze</div>
          <p className="mt-2 text-base leading-relaxed text-paper/90">
            We only look good if you open full. The risk sits with us.
          </p>
        </div>
      </div>

      <p className="mt-9 max-w-[52ch] font-display text-xl font-bold leading-snug text-mint">
        We do not take every studio. We are the ones carrying the number, so we only sign the
        studios we can carry. That is why the first step is a call, not a contract.
      </p>

      <div className="mt-8">
        <BookButton location="guarantee" className="w-full sm:w-auto">
          Book 30 minutes with Mike
        </BookButton>
      </div>
    </Section>
  )
}
