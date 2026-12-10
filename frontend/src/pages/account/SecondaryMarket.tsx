import { Link } from 'react-router'
import { ArrowLeftRight, Check } from 'lucide-react'

export default function SecondaryMarket() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className="w-full max-w-[640px] rounded-[28px] border border-line/70 bg-surface p-8 text-center shadow-soft sm:p-14">
        <span className="mx-auto grid size-16 place-items-center rounded-[20px] bg-subtle">
          <ArrowLeftRight className="size-7" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span className="mt-6 inline-block rounded-full bg-ink px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.1em] text-white">
          Coming Soon
        </span>
        <h1 className="mt-4 text-[32px] font-bold tracking-[-0.03em]">Secondary Market</h1>
        <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-relaxed text-ink-2">
          Fitur ini direncanakan untuk fase pengembangan berikutnya. Saat ini penjualan, pembelian, dan transfer token
          antar-investor belum tersedia.
        </p>

        <ul className="mx-auto mt-8 max-w-[420px] space-y-3 text-left text-[14px] text-ink-2">
          {[
            'Akan tunduk pada persyaratan legal dan perizinan yang berlaku',
            'Memerlukan kesiapan teknis, eligibility investor, dan kontrol risiko',
            'Tidak menjamin ketersediaan pembeli, harga, atau likuiditas',
          ].map((t) => (
            <li key={t} className="flex gap-3">
              <Check className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={2} aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[12.5px] text-ink-3">Belum ada tanggal peluncuran yang ditetapkan.</p>
        <Link
          to="/akun/portfolio"
          className="mt-6 inline-flex h-11 items-center rounded-full border border-line px-6 text-[14px] font-medium hover:bg-hover"
        >
          Kembali ke My Portfolio
        </Link>
      </div>
    </div>
  )
}
