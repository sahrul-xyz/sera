import type { PropertyStatus } from '@/data/properties'

const styles: Record<PropertyStatus, { dot: string; text: string; label: string }> = {
  Operating: { dot: 'bg-success', text: 'text-success', label: 'Operating' },
  'Conversion Planning': { dot: 'bg-warning', text: 'text-warning', label: 'Conversion Planning' },
}

export default function StatusBadge({ status }: { status: PropertyStatus }) {
  const s = styles[status]
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/95 px-2.5 py-1 text-[12px] font-medium text-ink shadow-soft backdrop-blur">
      <span className={`size-1.5 rounded-full ${s.dot}`} aria-hidden="true" />
      <span className={s.text}>{s.label}</span>
    </span>
  )
}
