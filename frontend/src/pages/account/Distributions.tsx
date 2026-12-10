import { Fragment, useMemo, useState } from 'react'
import { ChevronDown, HandCoins } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import SelectField from '@/components/ui/SelectField'
import { distributions, holdings } from '@/data/investor'
import { rupiah } from '@/data/properties'

const periods = Array.from(new Set(distributions.map((d) => d.period)))

export default function Distributions() {
  const [series, setSeries] = useState('all')
  const [period, setPeriod] = useState('all')
  const [open, setOpen] = useState<string | null>(null)

  const list = useMemo(
    () => distributions.filter((d) => (series === 'all' || d.series === series) && (period === 'all' || d.period === period)),
    [series, period],
  )

  const sum = (status: string) => distributions.filter((d) => d.status === status).reduce((s, d) => s + d.amount, 0)
  const summary = [
    { label: 'Total distribusi diterima', value: sum('Paid'), note: 'Status Paid' },
    { label: 'Disetujui, menunggu pembayaran', value: sum('Approved'), note: 'Status Approved' },
    { label: 'Sedang dihitung', value: sum('Calculated'), note: 'Status Calculated' },
  ]

  return (
    <div className="space-y-8">
      <PageHeader title="Distribution History" description="Riwayat distribusi kuartalan untuk setiap token series yang Anda miliki." />

      <div className="grid gap-4 sm:grid-cols-3">
        {summary.map((s, i) => (
          <div
            key={s.label}
            className={`rounded-[20px] p-6 ${i === 0 ? 'bg-ink text-white' : 'border border-line/70 bg-surface'}`}
          >
            <p className={`text-[13px] ${i === 0 ? 'text-white/60' : 'text-ink-3'}`}>{s.label}</p>
            <p className="mt-3 text-[26px] font-bold tabular-nums tracking-tight">{rupiah(s.value)}</p>
            <p className={`mt-1 text-[12.5px] ${i === 0 ? 'text-white/50' : 'text-ink-3'}`}>{s.note}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <SelectField
          label="Token series"
          className="w-full sm:w-[220px]"
          value={series}
          onChange={setSeries}
          options={[{ label: 'Semua token series', value: 'all' }, ...holdings.map((h) => ({ label: h.series, value: h.series }))]}
        />
        <SelectField
          label="Periode"
          className="w-full sm:w-[200px]"
          value={period}
          onChange={setPeriod}
          options={[{ label: 'Semua periode', value: 'all' }, ...periods.map((p) => ({ label: p, value: p }))]}
        />
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center rounded-[20px] border border-dashed border-line bg-surface px-6 py-16 text-center">
          <HandCoins className="size-6 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
          <p className="mt-3 text-[15px] font-semibold">Belum ada distribusi</p>
          <p className="mt-1 text-[13.5px] text-ink-2">Tidak ada distribusi untuk filter yang dipilih.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[20px] border border-line/70 bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13.5px]">
              <thead className="border-b border-line/70 bg-subtle text-[12px] uppercase tracking-[0.06em] text-ink-3">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-medium">Periode</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Token series</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Record date</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Porsi</th>
                  <th scope="col" className="px-5 py-3.5 text-right font-medium">Hak distribusi</th>
                  <th scope="col" className="px-5 py-3.5 font-medium">Status</th>
                  <th scope="col" className="w-12 px-3 py-3.5"><span className="sr-only">Detail</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/70">
                {list.map((d) => {
                  const key = `${d.period}-${d.series}`
                  const isOpen = open === key
                  const share = (d.tokens / d.eligibleSupply) * 100
                  return (
                    <Fragment key={key}>
                      <tr className="hover:bg-subtle/60">
                        <td className="px-5 py-4 font-medium">{d.period}</td>
                        <td className="px-5 py-4 font-semibold">{d.series}</td>
                        <td className="px-5 py-4 text-ink-2">{d.recordDate}</td>
                        <td className="px-5 py-4 text-right tabular-nums">{share.toLocaleString('id-ID')}%</td>
                        <td className="px-5 py-4 text-right font-semibold tabular-nums">{rupiah(d.amount)}</td>
                        <td className="px-5 py-4">
                          <Badge label={d.status} />
                        </td>
                        <td className="px-3 py-4">
                          <button
                            type="button"
                            onClick={() => setOpen(isOpen ? null : key)}
                            aria-expanded={isOpen}
                            aria-label={`Lihat perhitungan ${d.series} ${d.period}`}
                            className="grid size-8 place-items-center rounded-full hover:bg-hover"
                          >
                            <ChevronDown className={`size-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} strokeWidth={1.75} />
                          </button>
                        </td>
                      </tr>
                      {isOpen && (
                        <tr className="bg-subtle/60">
                          <td colSpan={7} className="px-5 py-5">
                            <dl className="grid gap-4 text-[13px] sm:grid-cols-4">
                              <div>
                                <dt className="text-ink-3">Distribution pool {d.series}</dt>
                                <dd className="mt-0.5 font-semibold tabular-nums">{rupiah(d.pool)}</dd>
                              </div>
                              <div>
                                <dt className="text-ink-3">Token Anda pada record date</dt>
                                <dd className="mt-0.5 font-semibold tabular-nums">{d.tokens.toLocaleString('id-ID')}</dd>
                              </div>
                              <div>
                                <dt className="text-ink-3">Total eligible token</dt>
                                <dd className="mt-0.5 font-semibold tabular-nums">{d.eligibleSupply.toLocaleString('id-ID')}</dd>
                              </div>
                              <div>
                                <dt className="text-ink-3">Perhitungan</dt>
                                <dd className="mt-0.5 font-mono text-[12.5px]">
                                  {rupiah(d.pool)} × {d.tokens.toLocaleString('id-ID')} ÷ {d.eligibleSupply.toLocaleString('id-ID')}
                                </dd>
                              </div>
                            </dl>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  )
}
