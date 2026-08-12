// src/components/SectionLabel.jsx
export default function SectionLabel({ children, logo = false }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="h-px w-8 bg-mint" aria-hidden="true" />
      <span className="font-display text-xs font-bold uppercase tracking-[0.28em] text-mint">
        {children}
      </span>
      {logo}
    </div>
  )
}
