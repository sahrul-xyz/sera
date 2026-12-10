import { useMemo } from 'react'
import { Link } from 'react-router'
import { ChevronDown, RotateCcw, SearchX, X } from 'lucide-react'
import { areas, properties, type PropertyStatus } from '@/data/properties'
import { emptyFilters, type Filters } from '@/data/filters'
import PropertyCard from './PropertyCard'
import SectionHeader from './SectionHeader'

function Select({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  options: { label: string; value: string }[]
}) {
  return (
    <div className="relative min-w-0 flex-1">
      <label htmlFor={id} className="mb-1.5 block text-[12px] font-medium text-ink-3">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full appearance-none rounded-[10px] border border-line bg-subtle pl-3.5 pr-9 text-[13.5px] text-ink transition-colors hover:bg-hover"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute bottom-3.5 right-3 size-4 text-ink-3"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </div>
  )
}

export default function FeaturedProperties({
  filters,
  onChange,
}: {
  filters: Filters
  onChange: (f: Filters) => void
}) {
  const { area, status, strategy } = filters
  const setArea = (v: string) => onChange({ ...filters, area: v })
  const setStatus = (v: PropertyStatus | 'all') => onChange({ ...filters, status: v })

  const filtered = useMemo(
    () =>
      properties.filter(
        (p) =>
          (area === 'all' || p.area === area) &&
          (status === 'all' || p.status === status) &&
          (strategy === 'all' || p.strategy === strategy),
      ),
    [area, status, strategy],
  )

  const dirty = area !== 'all' || status !== 'all' || strategy !== 'all'
  const reset = () => onChange(emptyFilters)

  return (
    <section id="properti" className="scroll-mt-20 bg-section py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Invest"
          title="Properti kos yang sedang ditawarkan"
          description="Setiap properti berada dalam Portfolio SPV yang sama, tetapi memiliki token series, ledger, dan investor pool tersendiri."
        />

        <div className="mx-auto mt-12 max-w-[960px] rounded-[18px] border border-line/70 bg-surface p-4 shadow-soft sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <Select
              id="filter-area"
              label="Wilayah"
              value={area}
              onChange={setArea}
              options={[{ label: 'Semua wilayah', value: 'all' }, ...areas.map((a) => ({ label: a, value: a }))]}
            />
            <Select
              id="filter-status"
              label="Status properti"
              value={status}
              onChange={(v) => setStatus(v as PropertyStatus | 'all')}
              options={[
                { label: 'Semua status', value: 'all' },
                { label: 'Operating', value: 'Operating' },
                { label: 'Conversion Planning', value: 'Conversion Planning' },
              ]}
            />
            <div className="flex items-center gap-2 sm:pl-2">
              <button
                type="button"
                onClick={reset}
                disabled={!dirty}
                className="inline-flex h-11 items-center gap-1.5 rounded-[10px] px-3.5 text-[13px] font-medium text-ink-2 transition-colors hover:bg-subtle hover:text-ink disabled:pointer-events-none disabled:opacity-40"
              >
                <RotateCcw className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                Reset filter
              </button>
              <Link
                to="/invest"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-[10px] bg-ink px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-ink/85 sm:flex-none"
              >
                Lihat semua properti
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-[18px] font-semibold tracking-[-0.01em]">Primary offering</h3>
            {strategy !== 'all' && (
              <button
                type="button"
                onClick={() => onChange({ ...filters, strategy: 'all' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-[12.5px] font-medium text-ink-2 transition-colors hover:bg-hover hover:text-ink"
                aria-label={`Hapus filter strategi ${strategy}`}
              >
                {strategy}
                <X className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            )}
          </div>
          <p className="text-[13px] text-ink-3" aria-live="polite">
            Menampilkan <span className="tabular-nums">{filtered.length}</span> dari {properties.length} properti
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((p) => (
              <PropertyCard key={p.series} p={p} />
            ))}
          </div>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-[18px] border border-dashed border-line bg-surface px-6 py-16 text-center">
            <SearchX className="size-6 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
            <p className="mt-3 text-[15px] font-semibold">Tidak ada properti yang cocok</p>
            <p className="mt-1 text-[13.5px] text-ink-2">Coba ubah wilayah, strategi, atau status properti.</p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 rounded-[10px] border border-line px-4 py-2.5 text-[13px] font-medium hover:bg-hover"
            >
              Reset filter
            </button>
          </div>
        )}

      </div>
    </section>
  )
}
