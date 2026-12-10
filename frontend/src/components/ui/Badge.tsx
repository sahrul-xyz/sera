import { statusTone, type Tone } from '@/data/investor'

const tones: Record<Tone, string> = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  danger: 'bg-danger/10 text-danger',
  info: 'bg-ink/[0.06] text-ink',
  neutral: 'bg-subtle text-ink-2',
}
const dots: Record<Tone, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-ink',
  neutral: 'bg-ink-3',
}

/** Status pill: always text + color, never color alone. */
export default function Badge({ label, tone, className = '' }: { label: string; tone?: Tone; className?: string }) {
  const t = tone ?? statusTone[label] ?? 'neutral'
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium ${tones[t]} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${dots[t]}`} aria-hidden="true" />
      {label}
    </span>
  )
}
