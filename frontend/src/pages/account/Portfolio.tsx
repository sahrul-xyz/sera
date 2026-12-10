import { Link } from 'react-router'
import { ArrowUpRight, Wallet } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { distributions, holdings } from '@/data/investor'
import { getProperty, rupiah } from '@/data/properties'
import { useAccount } from '@/layouts/AccountLayout'

const shades = ['bg-ink', 'bg-[#6b6b6b]', 'bg-[#b5b5b5]']

export default function Portfolio() {
  const { account, walletConnected } = useAccount()
  const accountHoldings = account?.holdings ?? holdings
  const accountPurchases = account?.purchases ?? []
  const rows = accountHoldings.map((h) => {
    const p = getProperty(h.series)!
    const purchasedTokens = accountPurchases.filter((purchase) => purchase.series === h.series && purchase.allocation === 'Allocated').reduce((sum, purchase) => sum + purchase.tokens, 0)
    const value = (h.tokens + purchasedTokens) * p.initialPrice
    const received = distributions
      .filter((d) => d.series === h.series && d.status === 'Paid')
      .reduce((s, d) => s + d.amount, 0)
    return { ...h, tokens: h.tokens + purchasedTokens, p, value, received, share: ((h.tokens + purchasedTokens) / h.eligibleSupply) * 100 }
  })
  for (const purchase of accountPurchases.filter((item) => item.allocation === 'Allocated' && !rows.some((row) => row.series === item.series))) {
    const property = getProperty(purchase.series)!
    rows.push({ series: purchase.series, tokens: purchase.tokens, eligibleSupply: property.authorizedSupply, allocatedAt: purchase.date, p: property, value: purchase.tokens * property.initialPrice, received: 0, share: (purchase.tokens / property.authorizedSupply) * 100 })
  }
  const total = rows.reduce((s, r) => s + r.value, 0)
  const received = rows.reduce((s, r) => s + r.received, 0)
  const tokens = rows.reduce((s, r) => s + r.tokens, 0)

  return (
    <div className="space-y-8">
      <PageHeader title="My Portfolio" description="Kepemilikan token Anda, ditampilkan terpisah untuk setiap token series." />

      <section className="overflow-hidden rounded-[24px] border border-line/70 bg-surface shadow-soft">
        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          <div className="p-6 sm:p-10">
            <p className="text-[14px] font-medium text-ink-3">Nilai pada harga penawaran awal</p>
            <p className="mt-2 text-[40px] font-bold leading-none tabular-nums tracking-[-0.03em] sm:text-[52px]">
              {rupiah(total)}
            </p>
            <div className="mt-10 grid grid-cols-2 divide-x divide-line/80 sm:grid-cols-3">
              <div className="pr-6">
                <p className="text-[13px] text-ink-3">Distribusi diterima</p>
                <p className="mt-1 text-[20px] font-bold tabular-nums">{rupiah(received)}</p>
              </div>
              <div className="px-6">
                <p className="text-[13px] text-ink-3">Total token</p>
                <p className="mt-1 text-[20px] font-bold tabular-nums">{tokens.toLocaleString('id-ID')}</p>
              </div>
              <div className="hidden px-6 sm:block">
                <p className="text-[13px] text-ink-3">Token series</p>
                <p className="mt-1 text-[20px] font-bold tabular-nums">{rows.length}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-line/70 bg-subtle p-6 sm:p-10 lg:border-l lg:border-t-0">
            <p className="text-[13px] font-semibold">Komposisi per token series</p>
            <div
              className="mt-5 flex h-4 overflow-hidden rounded-full bg-surface"
              role="img"
              aria-label={rows.map((r) => `${r.series} ${Math.round((r.value / total) * 100)}%`).join(', ')}
            >
              {rows.map((r, i) => (
                <span key={r.series} className={shades[i]} style={{ width: `${(r.value / total) * 100}%` }} />
              ))}
            </div>
            <ul className="mt-5 space-y-3 text-[14px]">
              {rows.map((r, i) => (
                <li key={r.series} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className={`size-2.5 rounded-[3px] ${shades[i]}`} aria-hidden="true" />
                    {r.series}
                    <span className="text-ink-3">· {r.p.area}</span>
                  </span>
                  <span className="tabular-nums text-ink-2">{Math.round((r.value / total) * 100)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {!walletConnected && (
        <div className="flex flex-wrap items-center gap-3 rounded-[16px] border border-warning/30 bg-warning/10 px-5 py-4 text-[14px]">
          <Wallet className="size-4 text-warning" strokeWidth={1.75} aria-hidden="true" />
          Wallet belum terhubung. Saldo token on-chain akan tampil setelah wallet dihubungkan.
          <Link to="/akun/wallet" className="font-semibold underline underline-offset-4">
            Hubungkan wallet
          </Link>
        </div>
      )}

      <section>
        <h2 className="text-[20px] font-bold tracking-[-0.015em]">My Assets</h2>
        <ul className="mt-4 space-y-3">
          {rows.map((r) => (
            <li
              key={r.series}
              className="grid gap-5 rounded-[20px] border border-line/70 bg-surface p-4 sm:grid-cols-[120px_1fr] sm:p-5 lg:grid-cols-[120px_1.3fr_repeat(3,1fr)_auto] lg:items-center"
            >
              <img src={r.p.image} alt="" className="aspect-[4/3] w-full rounded-[12px] object-cover sm:w-[120px]" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold tracking-[0.04em] text-white">
                    {r.series}
                  </span>
                  <Badge label="Allocated" />
                </div>
                <p className="mt-2 text-[16px] font-semibold">{r.p.name}</p>
                <p className="text-[12.5px] text-ink-3">Dialokasikan {r.allocatedAt}</p>
                {accountPurchases.some((purchase) => purchase.series === r.series && purchase.simulated) && <p className="mt-1 text-[12px] text-ink-3">Alokasi dicatat di browser; tidak ada token yang dipindahkan ke blockchain.</p>}
              </div>
              <dl className="contents text-[13px]">
                <div>
                  <dt className="text-ink-3">Token dimiliki</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">
                    {r.tokens.toLocaleString('id-ID')}{' '}
                    <span className="text-[12.5px] font-normal text-ink-3">
                      ({r.share.toLocaleString('id-ID', { maximumFractionDigits: 2 })}%)
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-ink-3">Nilai harga awal</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{rupiah(r.value)}</dd>
                </div>
                <div>
                  <dt className="text-ink-3">Distribusi diterima</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold tabular-nums">{rupiah(r.received)}</dd>
                </div>
              </dl>
              <Link
                to={`/invest/${r.series.toLowerCase()}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line px-4 py-2.5 text-[13px] font-medium transition-colors hover:bg-subtle"
              >
                Detail
                <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

    </div>
  )
}
