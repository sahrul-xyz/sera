import { DoorOpen } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { properties } from '@/data/properties'

export default function RoomsTenants() {
  const rooms = properties.reduce((total, property) => total + property.rooms, 0)

  return (
    <div className="space-y-6">
      <PageHeader title="Rooms & Tenants" description="Ringkasan kamar per properti." />
      <section className="grid gap-4 sm:grid-cols-2">
        <article className="rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft">
          <div className="flex items-center justify-between"><p className="text-[13px] text-ink-3">Total kamar</p><DoorOpen className="size-[18px] text-ink-3" aria-hidden="true" /></div>
          <p className="mt-4 text-[32px] font-bold tabular-nums">{rooms}</p>
        </article>
        <article className="rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft">
          <p className="text-[13px] text-ink-3">Properti</p><p className="mt-4 text-[32px] font-bold tabular-nums">{properties.length}</p>
        </article>
      </section>
      <section className="overflow-hidden rounded-[18px] border border-line/70 bg-surface shadow-soft">
        <div className="hidden grid-cols-[1fr_1.5fr_1fr_1fr] gap-4 border-b border-line/70 bg-subtle px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3 md:grid"><span>Series</span><span>Properti</span><span>Wilayah</span><span>Jumlah kamar</span></div>
        <ul className="divide-y divide-line/70">
          {properties.map((property) => (
            <li key={property.series} className="grid gap-2 px-5 py-4 md:grid-cols-[1fr_1.5fr_1fr_1fr] md:items-center md:gap-4">
              <span className="font-mono text-[12.5px] text-ink-3">{property.series}</span>
              <span className="text-[14px] font-semibold">{property.name}</span>
              <span className="text-[13px] text-ink-2">{property.area}</span>
              <span className="flex items-center gap-2 text-[13px] text-ink-2">{property.rooms}{property.roomsNote ? ` ${property.roomsNote}` : ''}<Badge label={property.status} /></span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
