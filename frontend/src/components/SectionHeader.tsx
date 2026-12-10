import type { ReactNode } from 'react'
import Reveal from './Reveal'
import WordReveal from './WordReveal'

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
}) {
  return (
    <Reveal className="mx-auto max-w-[720px] text-center">
      {eyebrow && <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">{eyebrow}</p>}
      <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[42px]">{typeof title === 'string' ? <WordReveal text={title} /> : title}</h2>
      {description && <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-relaxed text-ink-2">{description}</p>}
    </Reveal>
  )
}
