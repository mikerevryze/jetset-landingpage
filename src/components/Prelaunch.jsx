// src/components/Prelaunch.jsx  (Section 5)
import Section from './Section.jsx'
import SectionLabel from './SectionLabel.jsx'

const OWN = [
  'Founding offer architecture and pricing tiers',
  'Media strategy, targeting, and spend',
  'CRM build, pipelines, and automations',
  'Community-driven lead generation',
  'Every phone and text pre-sale, closed by US-based reps',
  'Memberships loaded into your studio software',
  'Weekly reporting against the target number',
  'Coverage through grand opening plus thirty days',
]

const TIMELINE = [
  {
    when: 'DAY 1',
    what: 'Kickoff. Target number, offer, timeline, access to your studio software.',
  },
  {
    when: 'WEEK 1',
    what: 'Brand immersion. Voice, pricing, objections, the local market. Our reps learn to sound like JETSET.',
  },
  {
    when: 'WEEK 1-2',
    what: 'Build. Nurture sequences, call scripts, CRM pipelines, reporting built to your brand.',
  },
  {
    when: 'UP TO 3 WEEKS',
    what: 'A2P approval. 10DLC registration for the texting number. Filed day one, runs in the background.',
  },
  {
    when: 'WEEK 2-3',
    what: 'Go live. Leads hit the queue and the phones start. First conversations the same week.',
  },
]

const MEDIA = [
  {
    tag: 'Option A',
    body: 'We run the media. Strategy, targeting, and spend managed by our team.',
  },
  {
    tag: 'Option B',
    body: 'Your vendor runs it. We work alongside your existing ad partner and feed them what the phones are hearing.',
  },
  {
    tag: 'Option C',
    body: 'A preferred partner runs it. We bring in an ad partner we already work with and manage the relationship.',
  },
]

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      className="mt-0.5 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 10.5l4 4 8-9" stroke="#00FFA3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Prelaunch() {
  return (
    <Section id="prelaunch" className="py-16">
      <SectionLabel>Pre-launch. For studios not open yet.</SectionLabel>

      <h2 className="max-w-[20ch] font-display text-3xl font-bold leading-tight text-paper sm:text-4xl">
        We sell your Founding Memberships before the doors open.
      </h2>
      <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-paper/85">
        US-based closers work every lead across your build window so the studio opens with a roster
        instead of a hole. We agree on the member count before we start and put it in the agreement.
        Miss it and it is our problem to fix.
      </p>

      {/* What we own */}
      <h3 className="mt-12 font-display text-xl font-bold text-paper">What we own</h3>
      <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
        {OWN.map((item) => (
          <li key={item} className="flex gap-2.5 text-base leading-snug text-paper/85">
            <Check />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Timeline */}
      <h3 className="mt-14 font-display text-xl font-bold text-paper">
        Kickoff to first pre-sale conversation. One to three weeks.
      </h3>
      <ol className="mt-6 space-y-0">
        {TIMELINE.map((step, i) => (
          <li key={step.when} className="relative flex gap-5 pb-8 last:pb-0">
            {/* vertical line */}
            {i < TIMELINE.length - 1 ? (
              <span
                className="absolute left-[9px] top-5 h-full w-px bg-white/15"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative mt-1.5 h-[18px] w-[18px] shrink-0 rounded-full border-2 border-mint bg-ink" />
            <div>
              <div className="font-display text-sm font-bold tracking-wide text-mint">
                {step.when}
              </div>
              <div className="mt-1 text-base leading-relaxed text-paper/85">{step.what}</div>
            </div>
          </li>
        ))}
      </ol>

      {/* How the ads get handled */}
      <h3 className="mt-14 font-display text-xl font-bold text-paper">How the ads get handled</h3>
      <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-paper/85">
        Creative has to look local or it does not convert. Not a stock library. The build, the
        neighborhood, the Founding offer on a wall that is not painted yet. That footage comes from
        your side because nobody else can shoot it. The studios that shoot it outsell the ones that
        do not. We tell you exactly what to capture and what each asset has to do.
      </p>

      {/* Media options */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {MEDIA.map((m) => (
          <div key={m.tag} className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
            <div className="font-display text-sm font-bold text-mint">{m.tag}</div>
            <p className="mt-2 text-sm leading-relaxed text-paper/85">{m.body}</p>
          </div>
        ))}
      </div>

      {/* Fits your stack */}
      <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h3 className="font-display text-lg font-bold text-paper">Fits your stack</h3>
        <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-paper/85">
          Outreach runs in our CRM. The outcome gets written into yours, so your front desk sees it
          the same way it would if the member had walked in. You sell through your webpage, Mindbody,
          and the JETSET app today. We write into that, not around it. No parallel spreadsheet, no
          double entry.
        </p>
        <p className="mt-3 text-[11px] text-paper/40">
          Studio software and sales channels per FDD Item 8 and Item 11.
        </p>
      </div>
    </Section>
  )
}
