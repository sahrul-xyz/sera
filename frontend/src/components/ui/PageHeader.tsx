import type { ReactNode } from 'react'

export default function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-bold leading-tight tracking-[-0.025em] sm:text-[32px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-[620px] text-[14.5px] leading-relaxed text-ink-2">{description}</p>}
      </div>
      {actions}
    </div>
  )
}
