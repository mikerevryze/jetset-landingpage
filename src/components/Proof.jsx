// src/components/Proof.jsx  (Section 9)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'

// Drybar is given visual weight (featured first, full-width) because it proves
// we beat an experienced multi-unit operator who already knew presale.
const FEATURED = {
  number: '110',
  label: 'sold in 8 weeks, Drybar Ballantyne',
  context:
    'A fourth-location franchise owner who had done this three times. Presale conversion still went from under 5% to over 12%.',
}

const CARDS = [
  {
    number: '300',
    label: 'members at launch, Strong Pilates',
    context:
      'Reformer studio, same category as JETSET. The most direct comparable we have.',
  },
  {
    number: '305',
    label: 'members at open, flagship pre-launch',
    context: '2,233 leads worked through the full pre-open window. Boutique fitness.',
  },
  {
    number: '301 and 223',
    label: 'two recovery openings',
    context:
      'Founding memberships sold and paid before the doors opened at both locations.',
  },
  {
    number: '170+',
    label: 'members in 60 days, Swet Recovery',
    context:
      'Bought at 40 members. Rebuilt on a tiered founding model and past 170 inside sixty days.',
  },
  {
    number: '$78K',
    label: 'upfront cash, two-week campaign',
    context: 'Existing database only. No paid ads, no cold outreach. Always On.',
  },
]

function ProofCard({ number, label, context, featured = false }) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-6 ${
        featured
          ? 'border-mint/60 bg-mint/[0.06] sm:col-span-2'
          : 'border-white/10 bg-white/[0.02]'
      }`}
    >
      <div
        className={`font-display font-bold leading-none text-mint ${
          featured ? 'text-5xl sm:text-6xl' : 'text-4xl'
        }`}
      >
        {number}
      </div>
      <div className="mt-3 font-display text-base font-bold text-paper">{label}</div>
      <div className="mt-2 text-sm leading-relaxed text-paper/75">{context}</div>
    </div>
  )
}

export default function Proof() {
  return (
    <Section id="proof" className="py-16">
      <SectionLabel>Selected Results</SectionLabel>

      <p className="mb-8 max-w-[56ch] text-lg leading-relaxed text-paper/85">
        Real openings, not projections. Every number came off a real lead list a real team had to
        work.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ProofCard {...FEATURED} featured />
        {CARDS.map((c) => (
          <ProofCard key={c.number + c.label} {...c} />
        ))}
      </div>
    </Section>
  )
}
