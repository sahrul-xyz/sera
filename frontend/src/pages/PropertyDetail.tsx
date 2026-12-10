import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import {
  AlertTriangle,
  ArrowLeft,
  BedDouble,
  Building2,
  Check,
  ChevronRight,
  Coins,
  FileText,
  Hammer,
  MapPin,
  Minus,
  Percent,
  Plus,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import room from '@/assets/room.jpg'
import Badge from '@/components/ui/Badge'
import { getProperty, properties, rupiah, shortRupiah } from '@/data/properties'
import NotFound from './NotFound'
import WordReveal from '@/components/WordReveal'
import ParallaxImage from '@/components/ParallaxImage'
import { createPurchase, getActiveAccount, getRemainingSupply } from '@/data/investorAccount'
import { useNavigate } from 'react-router'

const sections = [
  { id: 'ringkasan', label: 'Ringkasan' },
  { id: 'operasional', label: 'Operasional' },
  { id: 'token', label: 'Token series' },
  { id: 'dokumen', label: 'Dokumen' },
  { id: 'risiko', label: 'Biaya & risiko' },
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line/80 py-10 first:border-t-0 first:pt-0">
      <h2 className="text-[22px] font-bold tracking-[-0.02em]">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-[14px] border border-line/70 bg-surface p-4">
      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-subtle text-ink">{icon}</span>
      <div className="min-w-0">
        <p className="text-[12px] text-ink-3">{label}</p>
        <p className="mt-0.5 text-[14.5px] font-semibold">{value}</p>
      </div>
    </div>
  )
}

const conversionSteps = ['Conversion Planning', 'Renovation', 'Ready for Operation', 'Operating']

export default function PropertyDetail() {
  const { series } = useParams()
  const navigate = useNavigate()
  const p = getProperty(series)
  const account = getActiveAccount()
  const [qty, setQty] = useState(10)
  const [purchaseError, setPurchaseError] = useState('')
  const [purchaseNotice, setPurchaseNotice] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  if (!p) return <NotFound />

  const operating = p.status === 'Operating'
  const monthly = Math.round(p.rooms * p.rent * (p.occupancy / 100))
  const quarterly = monthly * 3
  const opex = quarterly * 0.3
  const reserve = quarterly * 0.05
  const fee = quarterly * 0.05
  const pool = quarterly - opex - reserve - fee
  const amount = qty * p.initialPrice
  const remaining = getRemainingSupply(p.series)
  const eligible = account?.kycStatus === 'Approved' && account.walletConnected && account.walletEligible
  const others = properties.filter((o) => o.series !== p.series).slice(0, 3)
  const beginPurchase = () => {
    if (!account) {
      navigate(`/login?next=/invest/${p.series.toLowerCase()}`)
      return
    }
    if (!eligible) {
      navigate(account.kycStatus !== 'Approved' ? '/akun/kyc' : '/akun/wallet')
      return
    }
    setPurchaseError('')
    setConfirmed(true)
  }
  const confirmPurchase = () => {
    if (!account) return
    try {
      createPurchase(account.profile.email, p.series, qty)
      setPurchaseNotice('Pencatatan pembayaran selesai dan alokasi token diperbarui di My Portfolio.')
      setConfirmed(false)
    } catch (error) {
      setPurchaseError(error instanceof Error ? error.message : 'Subscription tidak dapat diproses.')
      setConfirmed(false)
    }
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-8 sm:px-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[13px] text-ink-3">
        <Link to="/invest" className="inline-flex items-center gap-1.5 hover:text-ink">
          <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
          Invest
        </Link>
        <ChevronRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
        <span className="text-ink" aria-current="page">
          {p.name}
        </span>
      </nav>

      <div className="mt-6 grid h-[300px] gap-3 sm:h-[460px] sm:grid-cols-[2fr_1fr] sm:grid-rows-2">
        <ParallaxImage src={p.image} alt={`Tampak depan ${p.name}`} className="rounded-[20px] sm:row-span-2" />
        <img src={room} alt="Interior kamar kos" className="hidden size-full rounded-[20px] object-cover sm:block" />
        <img
          src={p.image}
          alt={`Detail fasad ${p.name}`}
          className="hidden size-full scale-100 rounded-[20px] object-cover object-[85%_70%] sm:block"
        />
      </div>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-2.5 py-1 text-[12px] font-semibold tracking-[0.04em] text-white">
              {p.series}
            </span>
            <Badge label={p.status} />
            <span className="rounded-full border border-line px-2.5 py-1 text-[12px] font-medium text-ink-2">
              {p.strategy}
            </span>
          </div>
          <h1 className="mt-3 text-[32px] font-bold leading-tight tracking-[-0.03em] sm:text-[42px]"><WordReveal text={p.name} /></h1>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[14.5px] text-ink-2">
            <MapPin className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {p.area}, DKI Jakarta · {p.propertyId}
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div>
          <div className="sticky top-[72px] z-20 -mx-5 mb-8 border-b border-line/80 bg-page/90 px-5 backdrop-blur sm:mx-0 sm:px-0">
            <ul className="flex gap-6 overflow-x-auto text-[14px] font-medium">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="block whitespace-nowrap py-4 text-ink-2 transition-colors hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <Section id="ringkasan" title="Ringkasan properti">
            <p className="max-w-[680px] text-[15px] leading-relaxed text-ink-2">{p.description}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              <Fact icon={<MapPin className="size-4" strokeWidth={1.75} />} label="Wilayah" value={p.area} />
              <Fact icon={<Building2 className="size-4" strokeWidth={1.75} />} label="Strategi" value={p.strategy} />
              <Fact
                icon={<BedDouble className="size-4" strokeWidth={1.75} />}
                label={operating ? 'Jumlah kamar' : 'Kamar setelah konversi'}
                value={`${p.rooms} kamar`}
              />
              <Fact icon={<ShieldCheck className="size-4" strokeWidth={1.75} />} label="Status" value={p.status} />
              <Fact icon={<FileText className="size-4" strokeWidth={1.75} />} label="Property ID" value={p.propertyId} />
              <Fact
                icon={<Building2 className="size-4" strokeWidth={1.75} />}
                label="Pengelola aset"
                value="Portfolio SPV 001"
              />
            </div>
          </Section>

          <Section id="operasional" title="Kinerja operasional">
            {operating ? (
              <>
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    { icon: Percent, label: 'Okupansi stabil', value: `${p.occupancy}%` },
                    { icon: Wallet, label: 'Sewa per kamar/bulan', value: rupiah(p.rent) },
                    { icon: Coins, label: 'Kas sewa per bulan', value: rupiah(monthly) },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="rounded-[16px] border border-line/70 bg-surface p-5">
                      <Icon className="size-4 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
                      <p className="mt-6 text-[24px] font-bold tabular-nums tracking-tight">{value}</p>
                      <p className="mt-1 text-[13px] text-ink-2">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-[16px] border border-line/70 bg-surface p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[16px] font-semibold">Rincian distribusi per kuartal</h3>
                    <p className="text-[13px] text-ink-3">Kas sewa diterima {rupiah(quarterly)}</p>
                  </div>
                  <div
                    className="mt-5 flex h-3 overflow-hidden rounded-full bg-subtle"
                    role="img"
                    aria-label="60% distribution pool, 30% biaya operasional, 5% maintenance reserve, 5% management fee"
                  >
                    <span className="w-[60%] bg-ink" />
                    <span className="w-[30%] bg-[#bdbdbd]" />
                    <span className="w-[5%] bg-[#d9d9d9]" />
                    <span className="w-[5%] bg-[#e8e8e8]" />
                  </div>
                  <dl className="mt-4 divide-y divide-line/70 text-[14px]">
                    {[
                      ['Biaya operasional (30%)', -opex, 'bg-[#bdbdbd]'],
                      ['Maintenance reserve (5%)', -reserve, 'bg-[#d9d9d9]'],
                      ['Management fee PT ARVESTA (5%)', -fee, 'bg-[#e8e8e8]'],
                    ].map(([k, v, c]) => (
                      <div key={k as string} className="flex items-center justify-between py-3">
                        <dt className="flex items-center gap-2.5 text-ink-2">
                          <span className={`size-2.5 rounded-[3px] ${c}`} aria-hidden="true" />
                          {k}
                        </dt>
                        <dd className="tabular-nums">−{rupiah(Math.abs(v as number))}</dd>
                      </div>
                    ))}
                    <div className="flex items-center justify-between py-3.5">
                      <dt className="flex items-center gap-2.5 font-semibold">
                        <span className="size-2.5 rounded-[3px] bg-ink" aria-hidden="true" />
                        Available distribution pool
                      </dt>
                      <dd className="text-[16px] font-bold tabular-nums">{rupiah(pool)}</dd>
                    </div>
                  </dl>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink-3">
                    Dihitung dari kas sewa yang benar-benar diterima pada okupansi stabil. Data tenant ditampilkan hanya
                    dalam bentuk agregat.
                  </p>
                </div>
              </>
            ) : (
              <div className="rounded-[16px] border border-line/70 bg-surface p-5 sm:p-6">
                <div className="flex items-start gap-3 rounded-[12px] bg-warning/10 p-4 text-[14px] text-ink">
                  <Hammer className="mt-0.5 size-4 shrink-0 text-warning" strokeWidth={1.75} aria-hidden="true" />
                  <p>
                    Properti ini masih dalam tahap konversi dan <strong>belum beroperasi</strong>. Belum ada pendapatan
                    sewa, sehingga distribution pool KOS004 bernilai Rp0 hingga properti berstatus Operating.
                  </p>
                </div>
                <ol className="mt-6 grid gap-3 sm:grid-cols-4">
                  {conversionSteps.map((s, i) => (
                    <li key={s} className="flex items-center gap-3 sm:flex-col sm:items-start">
                      <span
                        className={`grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold ${
                          i === 0 ? 'bg-ink text-white' : 'border border-line bg-surface text-ink-3'
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className={`text-[13.5px] ${i === 0 ? 'font-semibold' : 'text-ink-2'}`}>
                        {s}
                        {i === 0 && <span className="block text-[12px] font-normal text-ink-3">Tahap saat ini</span>}
                      </span>
                    </li>
                  ))}
                </ol>
                <dl className="mt-6 grid gap-3 border-t border-line/70 pt-5 text-[14px] sm:grid-cols-3">
                  <div>
                    <dt className="text-[12.5px] text-ink-3">Kamar setelah konversi</dt>
                    <dd className="mt-0.5 font-semibold">{p.rooms} kamar</dd>
                  </div>
                  <div>
                    <dt className="text-[12.5px] text-ink-3">Target sewa per kamar/bulan</dt>
                    <dd className="mt-0.5 font-semibold tabular-nums">{rupiah(p.rent)}</dd>
                  </div>
                  <div>
                    <dt className="text-[12.5px] text-ink-3">Target okupansi setelah stabilisasi</dt>
                    <dd className="mt-0.5 font-semibold">{p.occupancy}%</dd>
                  </div>
                </dl>
              </div>
            )}
          </Section>

          <Section id="token" title={`Token series ${p.series}`}>
            <dl className="grid overflow-hidden rounded-[16px] border border-line/70 bg-surface text-[14px] sm:grid-cols-2">
              {[
                ['Kode token series', p.series],
                ['Properti terkait', `${p.propertyId} · ${p.name}`],
                ['Harga penawaran awal', `${rupiah(p.initialPrice)} / token`],
                ['Authorized supply', `${p.authorizedSupply.toLocaleString('id-ID')} token`],
                ['Target pendanaan', rupiah(p.fundingTarget)],
                ['Transfer antar-investor', 'Tidak tersedia'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-line/70 px-5 py-4 sm:[&:nth-last-child(-n+2)]:border-b-0 sm:odd:border-r">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-right font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-[16px] border border-line/70 bg-surface p-5 sm:p-6">
              <h3 className="text-[16px] font-semibold">Hak ekonomi kontraktual</h3>
              <ul className="mt-4 space-y-3 text-[14px] text-ink-2">
                {[
                  `Hak atas bagian distribution pool ${p.series} sesuai proporsi token pada record date.`,
                  `Hak hanya berlaku untuk ${p.propertyId}; tidak mencakup pendapatan properti lain dalam Portfolio SPV.`,
                  'Token bukan sertifikat tanah dan tidak otomatis merupakan saham SPV.',
                  'Token dialokasikan ke wallet yang eligible setelah pembayaran terkonfirmasi dan closing condition terpenuhi.',
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section id="dokumen" title="Dokumen & verifikasi">
            <ul className="divide-y divide-line/70 overflow-hidden rounded-[16px] border border-line/70 bg-surface">
              {[
                ['Ringkasan informasi properti', 'Tersedia'],
                ['Dokumen hak ekonomi token series', 'Tersedia'],
                ['Laporan pemeriksaan teknis bangunan', operating ? 'Tersedia' : 'Dalam peninjauan'],
                ['Dokumen legalitas & perizinan', 'Dalam peninjauan'],
              ].map(([doc, status]) => (
                <li key={doc} className="flex items-center justify-between gap-4 px-5 py-4">
                  <span className="flex items-center gap-3 text-[14px]">
                    <FileText className="size-4 text-ink-3" strokeWidth={1.75} aria-hidden="true" />
                    {doc}
                  </span>
                  <Badge label={status} tone={status === 'Tersedia' ? 'success' : 'warning'} />
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[12.5px] text-ink-3">Dokumen pribadi dan data sensitif tidak ditampilkan secara publik.</p>
          </Section>

          <Section id="risiko" title="Biaya & risiko">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[16px] border border-line/70 bg-surface p-5 sm:p-6">
                <h3 className="text-[16px] font-semibold">Biaya</h3>
                <ul className="mt-4 space-y-3 text-[14px] text-ink-2">
                  <li>Management fee PT ARVESTA 5% dari kas sewa yang benar-benar diterima.</li>
                  <li>Maintenance reserve dan biaya operasional dikurangkan sebelum distribution pool.</li>
                  <li>Tidak ada marketplace fee atau platform service fee terpisah.</li>
                </ul>
              </div>
              <div className="rounded-[16px] border border-line/70 bg-surface p-5 sm:p-6">
                <h3 className="flex items-center gap-2 text-[16px] font-semibold">
                  <AlertTriangle className="size-4 text-warning" strokeWidth={1.75} aria-hidden="true" />
                  Risiko
                </h3>
                <ul className="mt-4 space-y-3 text-[14px] text-ink-2">
                  <li>Okupansi dan kas sewa dapat lebih rendah; distribusi dapat bernilai Rp0.</li>
                  <li>Tidak ada janji return, yield, likuiditas, buyback, maupun exit.</li>
                  <li>Penjualan dan transfer token antar-investor belum tersedia.</li>
                  {!operating && <li>Konversi dapat tertunda atau gagal karena faktor teknis maupun perizinan.</li>}
                </ul>
              </div>
            </div>
          </Section>
        </div>

        <aside className="lg:pt-0">
          <div className="sticky top-24 rounded-[20px] border border-line/70 bg-surface p-6 shadow-soft">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">Primary offering</p>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-[30px] font-bold tabular-nums tracking-tight">{rupiah(p.initialPrice)}</span>
              <span className="text-[13px] text-ink-3">/ token</span>
            </div>
            <p className="text-[12.5px] text-ink-3">Initial offering price</p>

            <div className="mt-6">
              <label htmlFor="qty" className="text-[13px] font-medium">
                Jumlah token
              </label>
              <div className="mt-2 flex items-center rounded-[12px] border border-line">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah token"
                  className="grid size-12 place-items-center text-ink-2 hover:text-ink"
                >
                  <Minus className="size-4" strokeWidth={1.75} />
                </button>
                <input
                  id="qty"
                  inputMode="numeric"
                  value={qty}
                  onChange={(e) => {
                    const n = Number(e.target.value.replace(/\D/g, ''))
                    setQty(Math.min(remaining || 1, Math.max(1, n || 1)))
                  }}
                  className="h-12 min-w-0 flex-1 bg-transparent text-center text-[16px] font-semibold tabular-nums focus-visible:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(remaining || 1, q + 1))}
                  aria-label="Tambah jumlah token"
                  className="grid size-12 place-items-center text-ink-2 hover:text-ink"
                >
                  <Plus className="size-4" strokeWidth={1.75} />
                </button>
              </div>
              <div className="mt-2 flex gap-2">
                {[10, 50, 100].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setQty(n)}
                    className={`flex-1 rounded-[9px] border py-1.5 text-[12.5px] font-medium transition-colors ${
                      qty === n ? 'border-ink bg-ink text-white' : 'border-line hover:bg-subtle'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <dl className="mt-6 space-y-2.5 border-t border-line/70 pt-5 text-[14px]">
              <div className="flex justify-between">
                <dt className="text-ink-2">Subscription amount</dt>
                <dd className="font-semibold tabular-nums">{rupiah(amount)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-2">Biaya subscription</dt>
                <dd className="tabular-nums">Rp0</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink-2">Porsi dari authorized supply</dt>
                <dd className="tabular-nums">{((qty / p.authorizedSupply) * 100).toLocaleString('id-ID', { maximumFractionDigits: 2 })}%</dd>
              </div>
            </dl>

            <button type="button" onClick={beginPurchase} disabled={remaining === 0} className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-ink text-[15px] font-medium text-white transition-colors hover:bg-ink/85 disabled:cursor-not-allowed disabled:opacity-50">
              {account ? 'Invest Now' : 'Login untuk berinvestasi'}
            </button>
            {account && !eligible && <p className="mt-3 text-center text-[12.5px] leading-relaxed text-ink-3">Subscription memerlukan KYC Approved dan wallet yang terhubung.</p>}
            {purchaseError && <p role="alert" className="mt-3 text-center text-[13px] text-danger">{purchaseError}</p>}
            {purchaseNotice && <div role="status" className="mt-3 space-y-2 rounded-[12px] bg-success/10 p-4 text-[13px] text-ink"><p>{purchaseNotice}</p><Link to="/akun/portfolio" className="font-semibold underline">Lihat My Portfolio</Link></div>}
            {confirmed && <div role="dialog" aria-modal="true" aria-labelledby="purchase-title" className="fixed inset-0 z-[60] grid place-items-center bg-ink/40 p-4"><section className="w-full max-w-md rounded-[20px] bg-surface p-6 shadow-soft"><h2 id="purchase-title" className="text-[20px] font-bold">Konfirmasi subscription</h2><dl className="mt-5 space-y-3 text-[14px]"><div className="flex justify-between"><dt>Properti</dt><dd className="font-medium">{p.series} · {p.name}</dd></div><div className="flex justify-between"><dt>Jumlah token</dt><dd className="font-medium">{qty}</dd></div><div className="flex justify-between"><dt>Harga per token</dt><dd className="font-medium">{rupiah(p.initialPrice)}</dd></div><div className="flex justify-between border-t border-line pt-3"><dt>Total IDR</dt><dd className="font-bold">{rupiah(amount)}</dd></div></dl><p className="mt-4 rounded-[12px] bg-subtle p-3 text-[12.5px] leading-relaxed text-ink-2">Pencatatan ini hanya tersimpan di browser. Tidak ada dana atau token sungguhan yang dipindahkan.</p><p className="mt-3 text-[12.5px] text-ink-2">Token memiliki risiko investasi dan tidak menjanjikan return atau likuiditas.</p><div className="mt-6 flex gap-3"><button type="button" onClick={() => setConfirmed(false)} className="h-11 flex-1 rounded-full border border-line">Kembali</button><button type="button" onClick={confirmPurchase} className="h-11 flex-1 rounded-full bg-ink font-medium text-white">Konfirmasi</button></div></section></div>}

            <div className="mt-6 rounded-[12px] bg-subtle p-4 text-[12.5px] text-ink-2">
              Target pendanaan <span className="font-semibold text-ink">{shortRupiah(p.fundingTarget)}</span> ·{' '}
              {p.authorizedSupply.toLocaleString('id-ID')} token
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-16 border-t border-line/80 pt-12">
        <div className="flex items-end justify-between">
          <h2 className="text-[22px] font-bold tracking-[-0.02em]">Properti lainnya</h2>
          <Link to="/invest" className="text-[14px] font-medium text-ink-2 hover:text-ink">
            Lihat semua
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.series}
              to={`/invest/${o.series.toLowerCase()}`}
              className="group flex items-center gap-4 rounded-[16px] border border-line/70 bg-surface p-3 transition-shadow hover:shadow-soft"
            >
              <img src={o.image} alt="" className="size-20 shrink-0 rounded-[12px] object-cover" />
              <div className="min-w-0">
                <p className="text-[12px] text-ink-3">{o.series}</p>
                <p className="truncate text-[14.5px] font-semibold">{o.name}</p>
                <p className="mt-0.5 text-[13px] tabular-nums text-ink-2">{rupiah(o.initialPrice)} / token</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
