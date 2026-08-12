// src/components/Problem.jsx  (Section 4)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'

export default function Problem() {
  return (
    <Section id="problem" className="py-16">
      <SectionLabel>The Problem</SectionLabel>

      <div className="max-w-[58ch] space-y-6 text-lg leading-relaxed text-paper/85">
        <p>A studio that opens under-membered does not have a slow week. It has a slow year.</p>
        <p>
          The lease is signed and the meter runs. Rent, build-out, and payroll all bill for months
          before a single class is paid for. The only thing that closes that gap is a full roster on
          day one. Your own numbers show what full looks like: 88 percent utilization at a mature
          studio. New studios do not open there. They ramp to it.
        </p>
      </div>

      <p className="my-9 max-w-[46ch] font-display text-2xl font-bold leading-snug text-mint sm:text-3xl">
        Opening at 100 members instead of 300 is not a slow start. It decides whether that studio
        funds the next one or eats the last one.
      </p>

      <div className="max-w-[58ch] space-y-6 text-lg leading-relaxed text-paper/85">
        <p>
          Now put that on top of an 8 to 10 per month opening pace and 41 studios already signed and
          waiting to open. Each one is a remote Sales Manager you hire, train, and hope hits the
          number. When one ramps slow, the franchisee blames corporate marketing. That number gets
          quoted to the next prospect who reads your Item 19. The ramp problem is not a studio
          problem. At your pace it is a growth-story problem.
        </p>
      </div>
    </Section>
  )
}
