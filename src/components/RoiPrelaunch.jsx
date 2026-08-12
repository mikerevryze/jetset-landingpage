// src/components/RoiPrelaunch.jsx  (Calculator A, inside Section 7)
import { useState } from 'react'
import { PRELAUNCH_DEFAULTS, BENCHMARK_NOTE } from '../data/jetset.js'
import { money } from '../lib/format.js'
import { track } from '../lib/analytics.js'
import Slider from './Slider.jsx'

const { grossMargin: M, rampAddPerMonth: G } = PRELAUNCH_DEFAULTS

function computePrelaunch({ memberPrice: P, targetAtOpen: T, typicalAtOpen: Craw, monthlyFixedCost: F, locations: N }) {
  // Guardrail: typical open cannot exceed target.
  const C = Math.min(Craw, T)
  const capped = C >= T

  const membersUnder = (month) => Math.min(T, C + G * (month - 1))

  const breakevenMembers = Math.ceil(F / (P * M))
  const monthsToBreakevenFull = T >= breakevenMembers ? 1 : null

  let monthsToBreakevenUnder = null
  for (let m = 1; m <= 12; m += 1) {
    if (membersUnder(m) >= breakevenMembers) {
      monthsToBreakevenUnder = m
      break
    }
  }

  const month1Delta = (T - C) * P

  let annualUnder = 0
  let annualFull = 0
  for (let m = 1; m <= 12; m += 1) {
    annualUnder += membersUnder(m) * P
    annualFull += T * P
  }
  const annualDelta = annualFull - annualUnder
  const pipelineDelta = annualDelta * N

  return {
    C,
    capped,
    breakevenMembers,
    monthsToBreakevenFull,
    monthsToBreakevenUnder,
    month1Delta,
    annualDelta,
    pipelineDelta,
    N,
  }
}

function breakevenLabel(months) {
  if (months === null) return '>12 months'
  if (months === 1) return 'Month 1'
  return `Month ${months}`
}

export default function RoiPrelaunch() {
  const [state, setState] = useState({
    memberPrice: PRELAUNCH_DEFAULTS.memberPrice,
    targetAtOpen: PRELAUNCH_DEFAULTS.targetAtOpen,
    typicalAtOpen: PRELAUNCH_DEFAULTS.typicalAtOpen,
    monthlyFixedCost: PRELAUNCH_DEFAULTS.monthlyFixedCost,
    locations: PRELAUNCH_DEFAULTS.locations,
  })

  const debounceRef = useState(() => ({ t: null }))[0]

  function update(key, value) {
    setState((prev) => {
      const next = { ...prev, [key]: value }
      // Keep typicalAtOpen clamped to [0, targetAtOpen].
      if (key === 'targetAtOpen' && next.typicalAtOpen > value) {
        next.typicalAtOpen = value
      }
      return next
    })
    if (debounceRef.t) clearTimeout(debounceRef.t)
    debounceRef.t = setTimeout(() => {
      track('calculator_interact', { calc: 'prelaunch', input: key, value })
    }, 400)
  }

  const r = computePrelaunch(state)

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
      <h3 className="font-display text-xl font-bold text-paper sm:text-2xl">Pre-launch Ramp</h3>
      <p className="mt-1 text-sm text-paper/70">
        What opening full is worth, per studio and across your pipeline.
      </p>

      {/* Inputs */}
      <div className="mt-6 divide-y divide-white/5">
        <Slider
          id="pl-price"
          label="Membership price per month"
          value={state.memberPrice}
          min={99}
          max={399}
          step={1}
          onChange={(v) => update('memberPrice', v)}
          format={(v) => money(v)}
          source="FDD Item 19, blended revenue per member"
        />
        <Slider
          id="pl-target"
          label="Target members at open (full roster)"
          value={state.targetAtOpen}
          min={100}
          max={400}
          step={5}
          onChange={(v) => update('targetAtOpen', v)}
          source="Revryze benchmark, reformer category"
        />
        <Slider
          id="pl-typical"
          label="Members you typically open with today"
          value={state.typicalAtOpen}
          min={0}
          max={state.targetAtOpen}
          step={5}
          onChange={(v) => update('typicalAtOpen', v)}
          source={BENCHMARK_NOTE}
        />
        <Slider
          id="pl-fixed"
          label="Monthly fixed cost (rent plus payroll)"
          value={state.monthlyFixedCost}
          min={15000}
          max={60000}
          step={500}
          onChange={(v) => update('monthlyFixedCost', v)}
          format={(v) => money(v)}
          source="FDD Item 7 rent, plus staffing model in Item 7 Note 8"
        />
        <Slider
          id="pl-locations"
          label="Studios opening in the next 12 months"
          value={state.locations}
          min={1}
          max={80}
          step={1}
          onChange={(v) => update('locations', v)}
          source="FDD Item 20, agreements signed and not open"
        />
      </div>

      {/* Outputs */}
      {r.capped ? (
        <p className="mt-6 rounded-xl border border-mint/40 bg-mint/[0.06] p-4 text-sm text-paper/90">
          Set your typical open below your full-roster target to see the gap.
        </p>
      ) : (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Output label="Month-one revenue difference" value={money(r.month1Delta)} />
            <Output label="12-month revenue difference, per studio" value={money(r.annualDelta)} />
            <Output
              label="Months to breakeven, opened full"
              value={breakevenLabel(r.monthsToBreakevenFull)}
            />
            <Output
              label="Months to breakeven, your typical open"
              value={breakevenLabel(r.monthsToBreakevenUnder)}
              flag={r.monthsToBreakevenUnder === null || r.monthsToBreakevenUnder >= 12}
            />
          </div>

          <div className="mt-4 rounded-2xl border border-mint/50 bg-mint/[0.06] p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-mint">
              Across your pipeline
            </div>
            <div className="mt-1 font-display text-3xl font-bold text-mint sm:text-4xl">
              {money(r.pipelineDelta)}
            </div>
          </div>

          <p className="mt-5 text-base leading-relaxed text-paper/85">
            Opening full instead of at {r.C} adds {money(r.month1Delta)}/month on day one and{' '}
            {money(r.annualDelta)} in the first year, per studio. Across {r.N} studios that is{' '}
            <span className="font-semibold text-mint">{money(r.pipelineDelta)}</span>.
          </p>
        </>
      )}
    </div>
  )
}

function Output({ label, value, flag = false }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-ink p-4">
      <div className="text-xs leading-snug text-paper/60">{label}</div>
      <div
        className={`mt-1 font-display text-2xl font-bold ${flag ? 'text-mint' : 'text-paper'}`}
      >
        {value}
      </div>
    </div>
  )
}
