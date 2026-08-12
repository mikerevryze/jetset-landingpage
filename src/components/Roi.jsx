// src/components/Roi.jsx  (Section 7)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'
import RoiPrelaunch from './RoiPrelaunch.jsx'
import RoiAlwaysOn from './RoiAlwaysOn.jsx'

export default function Roi() {
  return (
    <Section id="roi" className="py-16">
      <SectionLabel>The ROI Model</SectionLabel>

      <p className="mb-8 max-w-[56ch] text-lg leading-relaxed text-paper/85">
        This is your business, not a demo. Every number below starts on your FDD. Move any input.
        The math moves with it.
      </p>

      <div className="space-y-6">
        <RoiPrelaunch />
        <RoiAlwaysOn />
      </div>
    </Section>
  )
}
