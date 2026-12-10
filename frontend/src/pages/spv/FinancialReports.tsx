import { useMemo, useState } from 'react'
import PageHeader from '@/components/ui/PageHeader'
import { useEffect } from 'react'
import { properties, rupiah } from '@/data/properties'
import { loadSpvTransactions, summarizeSpvTransactions } from '@/data/spvTransactions'

export default function FinancialReports() {
  const [period, setPeriod] = useState('')
  const [propertyId, setPropertyId] = useState('')
  const [rows, setRows] = useState(loadSpvTransactions)
  useEffect(() => {
    const refresh = () => setRows(loadSpvTransactions())
    window.addEventListener('storage', refresh)
    window.addEventListener('spv-transactions-updated', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('spv-transactions-updated', refresh)
    }
  }, [])
  const periods = [...new Set(rows.map((row) => row.period))].sort().reverse()
  const summary = useMemo(() => summarizeSpvTransactions(rows, propertyId || undefined, period || undefined), [rows, propertyId, period])
  const filteredRows = rows.filter((row) => (!propertyId || row.propertyId === propertyId) && (!period || row.period === period))

  return (
    <div className="space-y-6">
      <PageHeader title="Financial Reports" description="Rekap transaksi properti per periode dan konsolidasi SPV." />
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-[12px] font-medium text-ink-3">Periode<select value={period} onChange={(event) => setPeriod(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink"><option value="">Semua periode</option>{periods.map((value) => <option key={value}>{value}</option>)}</select></label>
        <label className="text-[12px] font-medium text-ink-3">Properti<select value={propertyId} onChange={(event) => setPropertyId(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink"><option value="">Seluruh Portfolio SPV</option>{properties.map((property) => <option key={property.propertyId} value={property.propertyId}>{property.series} · {property.name}</option>)}</select></label>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          ['Gross Rental Cash', summary.income],
          ['Direct Expenses', summary.directExpenses],
          ['Shared Expenses', summary.sharedExpenses],
          ['Maintenance Reserve', summary.maintenanceReserve],
          ['Management Fee', summary.managementFee],
          ['Available Distribution Pool', summary.distributionPool],
        ].map(([label, value]) => <article key={label} className="rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft"><p className="text-[13px] text-ink-3">{label}</p><p className="mt-3 text-[24px] font-bold tabular-nums">{rupiah(Number(value))}</p></article>)}
      </section>
      <p className="text-[13px] text-ink-3">{filteredRows.length} transaksi tercakup dalam laporan ini.</p>
      {filteredRows.length === 0 && <p className="rounded-[16px] border border-line/70 bg-surface px-5 py-8 text-center text-[14px] text-ink-3">Belum ada transaksi untuk pilihan periode dan properti ini.</p>}
    </div>
  )
}
