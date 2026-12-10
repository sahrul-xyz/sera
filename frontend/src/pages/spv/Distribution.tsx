import { useMemo, useState } from 'react'
import PageHeader from '@/components/ui/PageHeader'
import { distributions } from '@/data/investor'
import { getProperty, rupiah } from '@/data/properties'

export default function Distribution() {
  const [period, setPeriod] = useState('Semua periode')
  const [series, setSeries] = useState('Semua properti')
  const periods = [...new Set(distributions.map((item) => item.period))]
  const seriesList = [...new Set(distributions.map((item) => item.series))]
  const rows = useMemo(() => distributions.filter((item) => (period === 'Semua periode' || item.period === period) && (series === 'Semua properti' || item.series === series)), [period, series])

  return (
    <div className="space-y-6">
      <PageHeader title="Distribution" description="Catatan periode, record date, dan distribusi per properti." />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-[12px] font-medium text-ink-3">Periode<select value={period} onChange={(event) => setPeriod(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink"><option>Semua periode</option>{periods.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="text-[12px] font-medium text-ink-3">Properti<select value={series} onChange={(event) => setSeries(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink"><option>Semua properti</option>{seriesList.map((value) => <option key={value}>{value}</option>)}</select></label>
      </div>
      <div className="overflow-x-auto rounded-[18px] border border-line/70 bg-surface shadow-soft">
        <table className="w-full min-w-[760px] text-left text-[13px]"><thead className="bg-subtle text-[11px] uppercase tracking-[0.08em] text-ink-3"><tr>{['Periode', 'Token series', 'Record date', 'Pool', 'Saldo eligible', 'Token investor', 'Entitlement', 'Status'].map((label) => <th key={label} className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead>
          <tbody className="divide-y divide-line/70">{rows.map((row, index) => <tr key={`${row.period}-${row.series}-${index}`}><td className="px-4 py-4">{row.period}</td><td className="px-4 py-4">{getProperty(row.series)?.name ?? row.series}<span className="block font-mono text-[11px] text-ink-3">{row.series}</span></td><td className="px-4 py-4">{row.recordDate}</td><td className="px-4 py-4 tabular-nums">{rupiah(row.pool)}</td><td className="px-4 py-4 tabular-nums">{row.eligibleSupply.toLocaleString('id-ID')}</td><td className="px-4 py-4 tabular-nums">{row.tokens.toLocaleString('id-ID')}</td><td className="px-4 py-4 font-medium tabular-nums">{rupiah(row.amount)}</td><td className="px-4 py-4">{row.status}</td></tr>)}{rows.length === 0 && <tr><td colSpan={8} className="px-4 py-10 text-center text-ink-3">Tidak ada data untuk pilihan ini.</td></tr>}</tbody>
        </table>
      </div>
    </div>
  )
}
