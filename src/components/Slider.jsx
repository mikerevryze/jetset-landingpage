// src/components/Slider.jsx
// Reusable thumb-friendly input with label, live readout, and source note.
export default function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  source,
  id,
}) {
  const display = format ? format(value) : value

  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-paper/90">
          {label}
        </label>
        <span className="font-display text-lg font-bold text-mint tabular-nums">{display}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label={label}
      />
      {source ? (
        <div className="mt-0.5 text-[11px] leading-tight text-mint2/60">{source}</div>
      ) : null}
    </div>
  )
}
