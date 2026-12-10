import { useEffect, useMemo, useState } from 'react'
import { Building2, DoorOpen, MapPin } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { properties, rupiah } from '@/data/properties'
import { loadSpvTransactions, summarizeSpvTransactions } from '@/data/spvTransactions'

const operating = properties.filter((property) => property.status === 'Operating').length
const conversion = properties.filter((property) => property.status === 'Conversion Planning').length
const roomCount = properties.filter((property) => property.status === 'Operating').reduce((total, property) => total + property.rooms, 0)

export default function Dashboard() {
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
  const summary = useMemo(() => summarizeSpvTransactions(rows), [rows])

  return (
    <div className="space-y-8">
      <PageHeader title="Dashboard" description="Ringkasan operasional properti dalam SPV." />
      <section aria-label="Ringkasan operasional" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: 'Total properti', value: properties.length, icon: Building2 },
          { label: 'Operating', value: operating, icon: Building2 },
          { label: 'Conversion', value: conversion, icon: Building2 },
          { label: 'Kamar beroperasi', value: roomCount, icon: DoorOpen },
        ].map(({ label, value, icon: Icon }) => <article key={label} className="rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft"><div className="flex items-center justify-between"><p className="text-[13px] text-ink-3">{label}</p><Icon className="size-[18px] text-ink-3" strokeWidth={1.7} aria-hidden="true" /></div><p className="mt-4 text-[32px] font-bold leading-none tabular-nums tracking-tight">{value}</p></article>)}
      </section>
      <section>
        <h2 className="mb-4 text-[20px] font-bold tracking-[-0.02em]">Ringkasan keuangan tercatat</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {[['Gross Rental Cash', summary.income], ['Total Expenses', summary.directExpenses + summary.sharedExpenses + summary.maintenanceReserve + summary.managementFee], ['Available Distribution Pool', summary.distributionPool]].map(([label, value]) => <article key={label} className="rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft"><p className="text-[13px] text-ink-3">{label}</p><p className="mt-3 text-[24px] font-bold tabular-nums">{rupiah(Number(value))}</p></article>)}
        </div>
      </section>
      <section>
        <div className="mb-4 flex items-end justify-between gap-4"><div><h2 className="text-[20px] font-bold tracking-[-0.02em]">Properties</h2><p className="mt-1 text-[13.5px] text-ink-3">Daftar properti dalam pengelolaan SPV.</p></div><span className="text-[13px] text-ink-3">{properties.length} properti</span></div>
        <div className="overflow-hidden rounded-[18px] border border-line/70 bg-surface shadow-soft"><div className="hidden grid-cols-[1fr_1.4fr_1fr_1fr_1fr] gap-4 border-b border-line/70 bg-subtle px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3 md:grid"><span>Property ID</span><span>Properti</span><span>Wilayah</span><span>Strategi</span><span>Status</span></div><ul className="divide-y divide-line/70">{properties.map((property) => <li key={property.propertyId} className="grid gap-3 px-5 py-4 md:grid-cols-[1fr_1.4fr_1fr_1fr_1fr] md:items-center md:gap-4"><span className="font-mono text-[12.5px] text-ink-3">{property.propertyId}</span><span><span className="block text-[14px] font-semibold">{property.name}</span><span className="mt-1 block text-[12.5px] text-ink-3">{property.series} · {property.rooms}{property.roomsNote ? ` ${property.roomsNote}` : ''} kamar</span></span><span className="flex items-center gap-1.5 text-[13px] text-ink-2"><MapPin className="size-3.5" aria-hidden="true" />{property.area}</span><span className="text-[13px] text-ink-2">{property.strategy}</span><span><Badge label={property.status} /></span></li>)}</ul></div>
      </section>
    </div>
  )
}
