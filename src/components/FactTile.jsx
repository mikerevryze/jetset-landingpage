// src/components/FactTile.jsx
export default function FactTile({ number, label, source, emphasis = false }) {
  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-5 ${
        emphasis ? 'border-mint/60 bg-mint/[0.06]' : 'border-white/10 bg-white/[0.02]'
      }`}
    >
      <div className="font-display text-4xl font-bold leading-none text-mint sm:text-5xl">
        {number}
      </div>
      <div className="mt-3 text-sm leading-snug text-paper/90">{label}</div>
      {source ? (
        <div className="mt-auto pt-4 text-[11px] leading-tight text-paper/40">{source}</div>
      ) : null}
    </div>
  )
}
