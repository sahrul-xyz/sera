import { useMemo, useState } from 'react'
import { ClipboardList } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { subscriptions, type Subscription } from '@/data/investor'
import { useAccount } from '@/layouts/AccountLayout'
import { getProperty, rupiah } from '@/data/properties'

const tabs = [
  { key: 'all', label: 'Semua', test: () => true },
  { key: 'allocated', label: 'Allocated', test: (s: Subscription) => s.allocation === 'Allocated' },
  { key: 'pending', label: 'Pending', test: (s: Subscription) => s.allocation === 'Allocation Pending' },
  {
    key: 'action',
    label: 'Perlu perhatian',
    test: (s: Subscription) => s.allocation === 'Failed' || s.allocation === 'Reconciliation Required',
  },
] as const

const notes: Partial<Record<Subscription['allocation'], string>> = {
  'Reconciliation Required': 'Pembayaran terkonfirmasi, tetapi alokasi token belum berhasil. Tim kami sedang merekonsiliasi.',
  Failed: 'Pembayaran gagal. Tidak ada token yang dialokasikan.',
  'Allocation Pending': 'Menunggu konfirmasi pembayaran dan closing condition penawaran.',
}

export default function Subscriptions() {
  const { account } = useAccount()
  const [tab, setTab] = useState<(typeof tabs)[number]['key']>('all')
  const allSubscriptions = [...(account?.purchases ?? []), ...(account?.history ?? subscriptions)] as Subscription[]
  const list = useMemo(() => allSubscriptions.filter(tabs.find((t) => t.key === tab)!.test), [tab, allSubscriptions])
  const counts = Object.fromEntries(tabs.map((t) => [t.key, allSubscriptions.filter(t.test).length]))

  return (
    <div className="space-y-8">
      <PageHeader title="My Subscriptions" description="Riwayat subscription pada primary offering dan status alokasi token Anda." />

      <div className="flex flex-wrap gap-1 rounded-[14px] bg-surface p-1 shadow-soft sm:inline-flex" role="tablist" aria-label="Filter status">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-[10px] px-4 py-2 text-[13.5px] font-medium transition-colors ${
              tab === t.key ? 'bg-ink text-white' : 'text-ink-2 hover:bg-subtle hover:text-ink'
            }`}
          >
            {t.label}
            <span className={`text-[12px] tabular-nums ${tab === t.key ? 'text-white/60' : 'text-ink-3'}`}>{counts[t.key]}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="flex flex-col items-center rounded-[20px] border border-dashed border-line bg-surface px-6 py-16 text-center">
          <ClipboardList className="size-6 text-ink-3" strokeWidth={1.5} aria-hidden="true" />
          <p className="mt-3 text-[15px] font-semibold">Belum ada subscription</p>
          <p className="mt-1 text-[13.5px] text-ink-2">Subscription dengan status ini akan muncul di sini.</p>
        </div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-[20px] border border-line/70 bg-surface md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-[13.5px]">
                <thead className="border-b border-line/70 bg-subtle text-[12px] uppercase tracking-[0.06em] text-ink-3">
                  <tr>
                    {['Subscription', 'Properti', 'Tanggal', 'Token', 'Nominal', 'Pembayaran', 'Keterangan'].map((h) => (
                      <th key={h} scope="col" className={`px-5 py-3.5 font-medium ${h === 'Token' || h === 'Nominal' ? 'text-right' : ''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70">
                  {list.map((s) => {
                    const p = getProperty(s.series)!
                    return (
                      <tr key={s.id} className="align-top hover:bg-subtle/60">
                        <td className="px-5 py-4 font-mono text-[12.5px]">{s.id}</td>
                        <td className="px-5 py-4">
                          <p className="font-semibold">{s.series}</p>
                          <p className="text-[12.5px] text-ink-3">{p.area}</p>
                        </td>
                        <td className="px-5 py-4 text-ink-2">{s.date}</td>
                        <td className="px-5 py-4 text-right tabular-nums">{s.tokens.toLocaleString('id-ID')}</td>
                        <td className="px-5 py-4 text-right font-semibold tabular-nums">{rupiah(s.amount)}</td>
                        <td className="px-5 py-4">
                          <Badge label={s.payment} />
                        </td>
                        <td className="px-5 py-4 font-mono text-[12.5px] text-ink-2">{'simulated' in s && s.simulated ? 'Lokal' : s.tx ?? '—'}</td>
                        <td className="px-5 py-4 text-[12px]">{('simulated' in s && s.simulated) ? 'Tidak ada perpindahan dana sungguhan' : ''}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <ul className="space-y-3 md:hidden">
            {list.map((s) => (
              <li key={s.id} className="rounded-[18px] border border-line/70 bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[12px] text-ink-3">{s.id}</p>
                    <p className="mt-1 text-[16px] font-semibold">{s.series}</p>
                  </div>
                  <p className="text-[16px] font-bold tabular-nums">{rupiah(s.amount)}</p>
                </div>
                <p className="mt-1 text-[12.5px] text-ink-3">
                  {s.date} · {s.tokens.toLocaleString('id-ID')} token
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge label={s.payment} />
                  <Badge label={s.allocation} />
                </div>
                {('simulated' in s && s.simulated) ? <p className="mt-3 text-[12.5px] text-ink-2">Catatan pembayaran dan alokasi tersimpan di browser. Tidak ada dana atau token sungguhan yang dipindahkan.</p> : null}
                {notes[s.allocation] && <p className="mt-3 text-[12.5px] text-ink-2">{notes[s.allocation]}</p>}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
