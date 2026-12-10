import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { rupiah, shortRupiah, type Property } from '@/data/properties'
import { getRemainingSupply } from '@/data/investorAccount'
import StatusBadge from './StatusBadge'

export default function PropertyCard({ p }: { p: Property }) {
  const reduceMotion = useReducedMotion()
  const funded = p.authorizedSupply
    ? Math.round(((p.authorizedSupply - getRemainingSupply(p.series)) / p.authorizedSupply) * 100)
    : 0

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.015 }}
      whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
      className="rounded-[18px]"
    >
    <Link
      to={`/invest/${p.series.toLowerCase()}`}
      className="group flex flex-col rounded-[18px] border border-line/70 bg-surface p-2 shadow-soft transition-shadow hover:shadow-[0_1px_2px_rgb(17_17_17/0.05),0_16px_32px_-16px_rgb(17_17_17/0.18)]"
      aria-label={`Lihat detail ${p.name} (${p.series})`}
    >
      <div className="relative overflow-hidden rounded-[12px]">
        <img
          src={p.image}
          alt={`Foto ilustrasi ${p.name}`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-2.5 top-2.5">
          <StatusBadge status={p.status} />
        </div>
        <span className="absolute right-2.5 top-2.5 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white backdrop-blur">
          {p.series}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <p className="text-[12px] font-medium text-ink-3">
          {p.area} · {p.strategy}
        </p>
        <h3 className="mt-1 text-[18px] font-bold tracking-[-0.015em]">{p.name}</h3>

        <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line/70 pt-3.5">
          {[
            ['Harga awal', rupiah(p.initialPrice)],
            ['Kamar', `${p.rooms}`],
            ['Okupansi', `${p.occupancy}%`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[12px] text-ink-3">{k}</dt>
              <dd className="mt-1 text-[15px] font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 border-t border-line/70 pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] text-ink-3">Pendanaan awal</span>
            <span className="text-[12px] font-semibold tabular-nums">
              {funded}% dari {shortRupiah(p.fundingTarget)}
            </span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-line/70"
            role="progressbar"
            aria-valuenow={funded}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Pendanaan ${p.name}`}
          >
            <div className="h-full rounded-full bg-ink" style={{ width: `${funded}%` }} />
          </div>
        </div>

        <span className="mt-auto flex items-center gap-1.5 pt-4 text-[14px] font-semibold">
          Lihat detail
          <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
    </motion.div>
  )
}
