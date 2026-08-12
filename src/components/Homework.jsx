// src/components/Homework.jsx  (Section 3)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'
import FactTile from './FactTile.jsx'

const TILES = [
  {
    number: '12',
    label: 'franchised studios open at the end of 2024, up from 3 a year earlier',
    source: 'FDD Item 20, Table 1',
  },
  {
    number: '9',
    label: 'franchised studios opened in 2024. Zero closed, zero terminated, zero not renewed',
    source: 'FDD Item 20, Table 3',
  },
  {
    number: '41',
    label: 'franchise agreements signed with the studio not open yet',
    source: 'FDD Item 20, Table 5 (12/31/2024)',
  },
  {
    number: '70',
    label: 'new franchised openings you projected for 2025',
    source: 'FDD Item 20, Table 5',
  },
  {
    number: '$924,048',
    label: 'average studio revenue',
    source: 'FDD Item 19, 6 qualified studios',
  },
  {
    number: '88%',
    label: 'class utilization once a studio is mature',
    source: 'FDD Item 19',
  },
]

// Small, single-use Jet Set logo next to the section label (Section 2 brand rule).
const JetSetLogo = (
  <img
    src="/assets/jetset-logo.svg"
    alt="JETSET Pilates"
    className="ml-1 h-4 w-auto opacity-70"
    onError={(e) => {
      e.currentTarget.style.display = 'none'
    }}
  />
)

export default function Homework() {
  return (
    <Section id="homework" className="py-16">
      <SectionLabel logo={JetSetLogo}>The Homework</SectionLabel>

      <p className="mb-8 max-w-[52ch] text-lg leading-relaxed text-paper/85">
        We read your FDD before we asked for your time. Here is your system in your own numbers.
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((t) => (
          <FactTile key={t.number + t.label} number={t.number} label={t.label} source={t.source} />
        ))}
      </div>

      <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-paper/85">
        The demand is proven. Your mature studios run 88 percent full. The question is never whether
        a JETSET fills. It is how long it takes, and how much rent you burn getting there.
      </p>
    </Section>
  )
}
