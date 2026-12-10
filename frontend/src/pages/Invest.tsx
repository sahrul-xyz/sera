import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import WordReveal from '@/components/WordReveal'
import ParallaxImage from '@/components/ParallaxImage'
import { ArrowRight, RotateCcw, Search, SearchX } from 'lucide-react'
import skyline from '@/assets/skyline.jpg'
import StatusBadge from '@/components/StatusBadge'
import SelectField from '@/components/ui/SelectField'
import { emptyFilters, fromSearchParams, toSearchParams, type Filters } from '@/data/filters'
import { areas, properties, rupiah, shortRupiah, type Property } from '@/data/properties'
import { getRemainingSupply } from '@/data/investorAccount'

function OfferingCard({ p }: { p: Property }) {
  const reduceMotion = useReducedMotion()
  const funded = p.authorizedSupply
    ? Math.round(((p.authorizedSupply - getRemainingSupply(p.series)) / p.authorizedSupply) * 100)
    : 0
  return (
    <motion.div whileHover={reduceMotion ? undefined : { y: -5 }} whileTap={reduceMotion ? undefined : { scale: 0.99 }} transition={{ duration: 0.2 }} className="rounded-[20px]">
    <Link
      to={`/invest/${p.series.toLowerCase()}`}
      className="group flex flex-col overflow-hidden rounded-[20px] border border-line/70 bg-surface shadow-soft transition-shadow hover:shadow-[0_1px_2px_rgb(17_17_17/0.05),0_20px_40px_-20px_rgb(17_17_17/0.22)]"
    >
      <div className="relative overflow-hidden">
        <img
          src={p.image}
          alt={`Foto ${p.name}`}
          className="aspect-[16/11] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={p.status} />
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold tracking-[0.04em] text-white backdrop-blur">
          {p.series}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[12.5px] font-medium text-ink-3">
          {p.area} · {p.strategy}
        </p>
        <h3 className="mt-1 text-[18px] font-semibold tracking-[-0.015em]">{p.name}</h3>

        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line/70 pt-4">
          {[
            ['Harga awal', rupiah(p.initialPrice)],
            ['Kamar', `${p.rooms}`],
            ['Okupansi', `${p.occupancy}%`],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-[13px] text-ink-3">{k}</dt>
              <dd className="mt-1 text-[17px] font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 border-t border-line/70 pt-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] text-ink-3">Pendanaan awal</span>
            <span className="text-[13px] font-semibold tabular-nums">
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

        <span className="mt-auto flex items-center gap-1.5 pt-5 text-[15px] font-semibold">
          Lihat detail
          <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </Link>
    </motion.div>
  )
}

export default function Invest() {
  const [params, setParams] = useSearchParams()
  const filters = fromSearchParams(params)
  const [query, setQuery] = useState('')

  const update = (f: Filters) => setParams(new URLSearchParams(toSearchParams(f)), { replace: true })

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return properties.filter(
      (p) =>
        (filters.area === 'all' || p.area === filters.area) &&
        (filters.strategy === 'all' || p.strategy === filters.strategy) &&
        (filters.status === 'all' || p.status === filters.status) &&
        (!q || [p.name, p.series, p.propertyId, p.area].some((v) => v.toLowerCase().includes(q))),
    )
  }, [filters.area, filters.strategy, filters.status, query])

  const dirty = query !== '' || filters.area !== 'all' || filters.strategy !== 'all' || filters.status !== 'all'
  const reset = () => {
    setQuery('')
    update(emptyFilters)
  }

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <ParallaxImage src={skyline} alt="" className="absolute inset-0 -z-10 size-full opacity-45 grayscale" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/40 to-ink/80" aria-hidden="true" />
        <div className="mx-auto max-w-[1280px] px-5 pb-28 pt-20 text-center sm:px-8 sm:pb-32 sm:pt-24">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/60">Primary offering</p>
          <h1 className="mx-auto mt-4 max-w-[860px] text-[38px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[56px]">
            <WordReveal text="Investasi di properti kos & bangun portfolio Anda" />
          </h1>
          <p className="mx-auto mt-5 max-w-[520px] text-[15.5px] leading-relaxed text-white/75">
            Pilih properti, pelajari hak ekonomi token series-nya, lalu ajukan subscription pada penawaran awal.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-24 sm:px-8">
        <div className="relative z-10 -mt-12 rounded-[20px] border border-line/70 bg-surface p-3 shadow-[0_24px_60px_-28px_rgb(17_17_17/0.35)] sm:p-4">
          <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_1fr_auto]">
            <div className="relative">
              <label htmlFor="invest-search" className="sr-only">
                Cari properti
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-3"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="invest-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari nama, ID properti, atau wilayah"
                className="h-11 w-full rounded-[10px] border border-line bg-subtle pl-10 pr-3.5 text-[13.5px] placeholder:text-ink-3 focus-visible:border-ink focus-visible:bg-surface focus-visible:outline-none"
              />
            </div>
            <SelectField
              hideLabel
              label="Wilayah"
              value={filters.area}
              onChange={(v) => update({ ...filters, area: v })}
              options={[{ label: 'Semua wilayah', value: 'all' }, ...areas.map((a) => ({ label: a, value: a }))]}
            />
            <SelectField
              hideLabel
              label="Strategi"
              value={filters.strategy}
              onChange={(v) => update({ ...filters, strategy: v as Filters['strategy'] })}
              options={[
                { label: 'Semua strategi', value: 'all' },
                { label: 'Buy-to-Rent', value: 'Buy-to-Rent' },
                { label: 'Buy-to-Convert', value: 'Buy-to-Convert' },
              ]}
            />
            <SelectField
              hideLabel
              label="Status properti"
              value={filters.status}
              onChange={(v) => update({ ...filters, status: v as Filters['status'] })}
              options={[
                { label: 'Semua status', value: 'all' },
                { label: 'Operating', value: 'Operating' },
                { label: 'Conversion Planning', value: 'Conversion Planning' },
              ]}
            />
            <button
              type="button"
              onClick={reset}
              disabled={!dirty}
              className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] px-4 text-[13px] font-medium text-ink-2 transition-colors hover:bg-subtle hover:text-ink disabled:pointer-events-none disabled:opacity-40"
            >
              <RotateCcw className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <h2 className="text-[20px] font-semibold tracking-[-0.015em]">Properti yang ditawarkan</h2>
          <p className="text-[13px] text-ink-3" aria-live="polite">
            <span className="tabular-nums">{filtered.length}</span> dari {properties.length} properti
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((p) => (
              <OfferingCard key={p.series} p={p} />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-[20px] border border-dashed border-line bg-surface px-6 py-20 text-center">
            <SearchX className="size-7 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 text-[16px] font-semibold">Tidak ada properti yang cocok</p>
            <p className="mt-1 text-[14px] text-ink-2">Coba ubah kata kunci, wilayah, strategi, atau status properti.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-full border border-line px-5 py-2.5 text-[13.5px] font-medium hover:bg-hover"
            >
              Reset filter
            </button>
          </div>
        )}
      </section>
    </>
  )
}
