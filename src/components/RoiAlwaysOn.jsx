// src/components/RoiAlwaysOn.jsx  (Calculator B, inside Section 7)
import { useState } from 'react'
import { ALWAYSON_DEFAULTS, BENCHMARK_NOTE } from '../data/jetset.js'
import { money, round } from '../lib/format.js'
import { track } from '../lib/analytics.js'
import Slider from './Slider.jsx'

const { revryzeBookingRate: BREV, showRate: SH, closeRate: CL } = ALWAYSON_DEFAULTS

function computeAlwaysOn({ leadsPerMonth: L, currentBookingRate: bCur, memberPrice: P }) {
  const bookedCurrent = L * bCur
  const membersCurrent = bookedCurrent * SH * CL
  const revenueCurrent = membersCurrent * P

  const bookedRevryze = L * BREV
  const membersRevryze = bookedRevryze * SH * CL
  const revenueRevryze = membersRevryze * P

  const addedBookings = bookedRevryze - bookedCurrent
  const addedMembers = membersRevryze - membersCurrent
  const addedMonthlyRevenue = revenueRevryze - revenueCurrent
  const annualAddedRevenue = addedMonthlyRevenue * 12

  return {
    bookedCurrent,
    membersCurrent,
    revenueCurrent,
    bookedRevryze,
    membersRevryze,
    revenueRevryze,
    addedBookings,
    addedMembers,
    addedMonthlyRevenue,
    annualAddedRevenue,
  }
}

function speedLabel(hours) {
  if (hours <= 0.05) return '1 minute'
  if (hours < 1) return `${Math.round(hours * 60)} minutes`
  const rounded = Number.isInteger(hours) ? hours : hours.toFixed(2)
  return `${rounded} hour${hours === 1 ? '' : 's'}`
}

export default function RoiAlwaysOn() {
  const [state, setState] = useState({
    leadsPerMonth: ALWAYSON_DEFAULTS.leadsPerMonth,
    currentSpeedHours: ALWAYSON_DEFAULTS.currentSpeedHours,
    currentBookingRate: ALWAYSON_DEFAULTS.currentBookingRate,
    memberPrice: ALWAYSON_DEFAULTS.memberPrice,
  })

  const debounceRef = useState(() => ({ t: null }))[0]

  function update(key, value) {
    setState((prev) => ({ ...prev, [key]: value }))
    if (debounceRef.t) clearTimeout(debounceRef.t)
    debounceRef.t = setTimeout(() => {
      track('calculator_interact', { calc: 'alwayson', input: key, value })
    }, 400)
  }

  const r = computeAlwaysOn(state)

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <h3 className="font-display text-xl font-bold text-paper sm:text-2xl">
        Always On Speed-to-Lead
      </h3>
      <p className="mt-1 text-sm text-paper/70">
        What answering every lead in under a minute is worth, per open studio.
      </p>

      {/* Inputs */}
      <div className="mt-6 divide-y divide-white/5">
        <Slider
          id="ao-leads"
          label="Leads per month"
          value={state.leadsPerMonth}
          min={25}
          max={500}
          step={5}
          onChange={(v) => update('leadsPerMonth', v)}
          source={BENCHMARK_NOTE}
        />
        <Slider
          id="ao-speed"
          label="Your current speed to lead"
          value={state.currentSpeedHours}
          min={0.02}
          max={24}
          step={0.25}
          onChange={(v) => update('currentSpeedHours', v)}
          format={(v) => speedLabel(v)}
          source="Revryze benchmark for in-house response"
        />
        <Slider
          id="ao-booking"
          label="Your current booking rate"
          value={state.currentBookingRate}
          min={0.05}
          max={0.6}
          step={0.01}
          onChange={(v) => update('currentBookingRate', v)}
          format={(v) => `${Math.round(v * 100)}%`}
          source={BENCHMARK_NOTE}
        />
        <Slider
          id="ao-price"
          label="Membership price per month"
          value={state.memberPrice}
          min={99}
          max={399}
          step={1}
          onChange={(v) => update('memberPrice', v)}
          format={(v) => money(v)}
          source="FDD Item 19"
        />
      </div>

      {/* Outputs: current vs Revryze */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
        <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-white/[0.03] text-xs font-bold uppercase tracking-wider text-paper/60">
          <div className="p-3" />
          <div className="p-3 text-right">Current</div>
          <div className="p-3 text-right text-mint">Revryze</div>
        </div>
        <Row
          label="Booked first classes per month"
          current={round(r.bookedCurrent)}
          revryze={round(r.bookedRevryze)}
        />
        <Row
          label="New memberships closed per month"
          current={round(r.membersCurrent)}
          revryze={round(r.membersRevryze)}
        />
        <Row
          label="Added monthly membership revenue"
          current={money(r.revenueCurrent)}
          revryze={money(r.revenueRevryze)}
        />
      </div>

      <div className="mt-4 rounded-2xl border border-mint/50 bg-mint/[0.06] p-5">
        <div className="text-xs font-bold uppercase tracking-wider text-mint">
          Added revenue per year, per open studio
        </div>
        <div className="mt-1 font-display text-3xl font-bold text-mint sm:text-4xl">
          {money(r.annualAddedRevenue)}
        </div>
      </div>

      <p className="mt-5 text-base leading-relaxed text-paper/85">
        Same leads. Answered in under a minute instead of {speedLabel(state.currentSpeedHours)}. That
        is {round(r.addedBookings)} more booked classes and {round(r.addedMembers)} more members a
        month, worth <span className="font-semibold text-mint">{money(r.annualAddedRevenue)}</span> a
        year per open studio.
      </p>
    </div>
  )
}

function Row({ label, current, revryze }) {
  return (
    <div className="grid grid-cols-[1.4fr_1fr_1fr] border-t border-white/5">
      <div className="p-3 text-sm leading-snug text-paper/85">{label}</div>
      <div className="p-3 text-right font-display text-lg font-bold text-paper tabular-nums">
        {current}
      </div>
      <div className="p-3 text-right font-display text-lg font-bold text-mint tabular-nums">
        {revryze}
      </div>
    </div>
  )
}
