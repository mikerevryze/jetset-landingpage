// src/components/AlwaysOn.jsx  (Section 6)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'

const BOOKING = [
  'Sub-60-second text and call on new leads',
  'Nurture sequence written to your brand',
  'Multi-week follow-up on anyone unbooked',
  'Reactivation of aged and cold leads',
  'Bookings written into your studio software',
  'Monthly reporting on every metric',
]

const FULL_FUNNEL = [
  'Everything in Booking',
  'Media strategy, targeting, and spend',
  'Offer and promotion calendar',
  'Creative direction and testing plan',
  'One team accountable for cost per booked class',
  'Monthly performance review',
]

function Check() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" className="mt-1 shrink-0" fill="none" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" stroke="#00FFA3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LevelCard({ title, lead, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <h3 className="font-display text-xl font-bold text-paper">{title}</h3>
      <p className="mt-1.5 text-sm text-mint">{lead}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm leading-snug text-paper/85">
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function AlwaysOn() {
  return (
    <Section id="alwayson" className="py-16">
      <SectionLabel>Always On. For studios already open.</SectionLabel>

      {/* Divider callout */}
      <div className="mb-10 rounded-2xl border border-mint/50 bg-mint/[0.06] p-6">
        <p className="text-base leading-relaxed text-paper/90">
          Pre-launch is for studios not open yet. Always On is for studios already open. A system
          with 41 studios in build and 12 already trading needs both. Same methodology, pointed at
          construction sites and open floors at the same time.
        </p>
      </div>

      <h2 className="font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">
        Every lead worked. Every month.
      </h2>
      <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-paper/85">
        A monthly program for open studios. We take every lead you generate, reach them in under
        sixty seconds, follow up for weeks, and book them into a first class. Your team sells the
        membership in the room, where it is strongest. We make sure somebody is standing in front of
        them.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
        <LevelCard title="Booking" lead="You bring the leads. We fill the classes." items={BOOKING} />
        <LevelCard
          title="Full Funnel"
          lead="We run the media and the bookings."
          items={FULL_FUNNEL}
        />
      </div>

      <div className="mt-10 max-w-[60ch] space-y-4 text-lg leading-relaxed text-paper/85">
        <h3 className="font-display text-xl font-bold text-paper">Two jobs every month.</h3>
        <p>
          New leads: contacted in under a minute and booked into a first class on your schedule.
          Cold database: old leads and lapsed members worked back onto the calendar.
        </p>
      </div>
    </Section>
  )
}
