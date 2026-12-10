import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

export default function SelectField({
  label,
  value,
  onChange,
  options,
  className = '',
  hideLabel = false,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { label: string; value: string }[]
  className?: string
  hideLabel?: boolean
}) {
  const id = useId()
  return (
    <div className={`relative min-w-0 ${className}`}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1.5 block text-[12px] font-medium text-ink-3'}>
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-11 w-full cursor-pointer appearance-none rounded-[10px] border border-line bg-surface pl-3.5 pr-9 text-[13.5px] text-ink transition-colors hover:bg-subtle"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-ink-3"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
