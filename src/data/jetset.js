// src/data/jetset.js
// ALL prospect-specific data lives here. Components read from this file only.
// Every value carries a `source` string where it is rendered as evidence.

export const PROSPECT = {
  ceoFirstName: 'Bert',
  ceoFullName: 'Bertus Albertse',
  ceoTitle: 'CEO & President',
  brand: 'JETSET Pilates',
  legalEntity: 'JETSET Franchising, LLC', // FDD Item 1
  founderName: 'Tamara Galinsky', // Founder & Brand President, FDD Item 1 / Revryze research
}

export const SENDER = {
  name: 'Mike Prince',
  title: 'CEO & Co-Founder, Revryze',
  email: 'mike@revryze.com',
  phone: '704-915-0704',
  phoneHref: 'tel:+17049150704',
}

// Swap these before send. Layout never touches them again.
export const LINKS = {
  videoUrl: 'REPLACE_WITH_VIDEO_URL', // player-agnostic; see Section 6 tech spec
  videoThumb: '/assets/video-thumb.jpg',
  bookingUrl: 'REPLACE_WITH_BOOKING_URL', // calendar embed or link
  analyticsEndpoint: 'REPLACE_WITH_ENDPOINT', // event sink; stub emitter if empty
}

// ---- Facts used in copy ----
export const FACTS = {
  systemAuv: { value: 924048, label: 'average studio revenue', source: 'FDD Item 19 (2024, 6 qualified studios)' },
  medianAuv: { value: 856138, label: 'median studio revenue', source: 'FDD Item 19' },
  highAuv: { value: 1358060, label: 'top studio revenue', source: 'FDD Item 19 (West Boca)' },
  lowAuv: { value: 552638, label: 'lowest studio revenue', source: 'FDD Item 19 (Downtown Miami)' },
  avgEbitda: { value: 305514, label: 'average studio EBITDA', source: 'FDD Item 19 (30.9% margin)' },
  membershipIncome: {
    value: 334106,
    label: 'membership revenue per studio',
    source: 'FDD Item 19, Table 4 (36.2% of AUV)',
  },
  classUtilization: {
    value: 0.8811,
    label: 'network class utilization',
    source: 'FDD Item 19 (mature studios run 88% full)',
  },
  franchisedOpen2023: { value: 3, label: 'franchised studios open, end 2023', source: 'FDD Item 20, Table 1' },
  franchisedOpen2024: { value: 12, label: 'franchised studios open, end 2024', source: 'FDD Item 20, Table 1' },
  openings2024: { value: 9, label: 'franchised openings in 2024', source: 'FDD Item 20, Table 3' },
  closures2024: {
    value: 0,
    label: 'closures, terminations, non-renewals in 2024',
    source: 'FDD Item 20, Table 3',
  },
  signedNotOpen: {
    value: 41,
    label: 'franchise agreements signed, studios not yet open',
    source: 'FDD Item 20, Table 5 (as of 12/31/2024)',
  },
  projectedOpenings2025: {
    value: 70,
    label: 'projected new franchised openings, 2025',
    source: 'FDD Item 20, Table 5',
  },
  openingPace: { value: '8 to 10 per month', label: 'current opening pace', source: 'Revryze research (2025-26 interviews)' },
  target175: { value: 175, label: 'studios targeted open by end of 2026', source: 'Revryze research (Aug 2025 interview)' },
  blendedMemberPrice: {
    value: 228,
    label: 'blended revenue per member per month',
    source: 'FDD Item 19, Table 3 (min 3-month commitment)',
  },
  unlimitedPrice: { value: 299, label: 'unlimited monthly membership', source: 'FDD Item 19, Table 3' },
  eightClassPrice: { value: 199, label: '8-class monthly membership', source: 'FDD Item 19, Table 3' },
  rentLow: { value: 7500, label: 'typical monthly rent, low', source: 'FDD Item 7, Note 2' },
  rentHigh: { value: 12000, label: 'typical monthly rent, high', source: 'FDD Item 7, Note 2' },
  strongPilotMembers: {
    value: 300,
    label: 'members at launch, Strong Pilates',
    source: 'Revryze client result (reformer category)',
  },
}

// ---- Calculator defaults (Section 5) ----
export const PRELAUNCH_DEFAULTS = {
  memberPrice: 228, // FDD Item 19 blended revenue/member
  targetAtOpen: 300, // Revryze benchmark, reformer category
  typicalAtOpen: 100, // Revryze benchmark
  monthlyFixedCost: 34000, // FDD Item 7: rent midpoint ~9,750 + payroll ~24,000
  locations: 41, // FDD Item 20 Table 5, signed and not open
  // model constants (not shown as inputs, documented here)
  grossMargin: 0.58, // FDD Item 19 P&L gross profit margin ~58-59%
  rampAddPerMonth: 15, // Revryze benchmark: members added/month for an under-opened studio
}

export const ALWAYSON_DEFAULTS = {
  leadsPerMonth: 150, // Revryze benchmark, per open studio
  currentSpeedHours: 4, // Revryze benchmark for in-house response
  currentBookingRate: 0.25, // Revryze benchmark
  memberPrice: 228, // FDD Item 19
  // model constants
  revryzeBookingRate: 0.4, // Revryze benchmark for sub-60-second + multi-week follow-up
  showRate: 0.7, // Revryze benchmark: booked class that shows
  closeRate: 0.5, // Revryze benchmark: shown first-class that buys a membership in-room
}

// Standard benchmark note reused across benchmark-backed calculator inputs.
export const BENCHMARK_NOTE = 'Revryze benchmark from 100+ launches. Set this to your real number.'
