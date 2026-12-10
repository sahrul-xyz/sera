import { Link } from 'react-router'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { properties } from '@/data/properties'

export default function Properties() {
  return (
    <div className="space-y-6">
      <PageHeader title="Properties" description="Daftar properti yang dikelola dalam SPV." />
      <div className="overflow-hidden rounded-[18px] border border-line/70 bg-surface shadow-soft">
        <div className="hidden grid-cols-[1fr_1.4fr_1fr_1fr_1fr_auto] gap-4 border-b border-line/70 bg-subtle px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3 lg:grid">
          <span>Property ID</span><span>Properti</span><span>Wilayah</span><span>Strategi</span><span>Status</span><span />
        </div>
        <ul className="divide-y divide-line/70">
          {properties.map((property) => (
            <li key={property.propertyId} className="grid gap-3 px-5 py-4 lg:grid-cols-[1fr_1.4fr_1fr_1fr_1fr_auto] lg:items-center lg:gap-4">
              <span className="font-mono text-[12.5px] text-ink-3">{property.propertyId}</span>
              <span><span className="block text-[14px] font-semibold">{property.name}</span><span className="text-[12.5px] text-ink-3">{property.series} · {property.rooms}{property.roomsNote ? ` ${property.roomsNote}` : ''} kamar</span></span>
              <span className="flex items-center gap-1.5 text-[13px] text-ink-2"><MapPin className="size-3.5" aria-hidden="true" />{property.area}</span>
              <span className="text-[13px] text-ink-2">{property.strategy}</span>
              <span><Badge label={property.status} /></span>
              <Link to={`/invest/${property.series.toLowerCase()}`} aria-label={`Lihat ${property.name}`} className="inline-flex size-9 items-center justify-center rounded-full border border-line hover:bg-subtle"><ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
