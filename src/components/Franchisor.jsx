// src/components/Franchisor.jsx  (Section 10)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'

const CHECKLIST = [
  'Brand sign-off on every ad and every message. Nothing goes out you did not approve.',
  'Opt-in only. A2P registered. Compliant across every location we work.',
  'Franchisor visibility across every studio in the program, not a black box per franchisee.',
  'One methodology across the network, so the ramp does not depend on which franchisee got lucky with a local marketer.',
  'A guaranteed founding-member number on every opening, so your Item 19 improves instead of drifting.',
]

function Check() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" className="mt-0.5 shrink-0" fill="none" aria-hidden="true">
      <path d="M4 10.5l4 4 8-9" stroke="#00FFA3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Franchisor() {
  return (
    <Section id="franchisor" className="py-16">
      <SectionLabel>At the System Level</SectionLabel>

      <div className="max-w-[58ch] space-y-5 text-lg leading-relaxed text-paper/85">
        <p>
          One franchisee running one presale is a studio problem. Forty franchisees each figuring
          out presale alone is your problem.
        </p>
        <p>Run Revryze at the system level and it looks like this:</p>
      </div>

      <ul className="mt-6 max-w-[62ch] space-y-3.5">
        {CHECKLIST.map((item) => (
          <li key={item} className="flex gap-3 text-base leading-relaxed text-paper/90">
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <p className="mt-9 max-w-[52ch] font-display text-xl font-bold leading-snug text-mint">
        This is a corporate decision because it changes what every opening looks like, not just the
        next one.
      </p>
    </Section>
  )
}
