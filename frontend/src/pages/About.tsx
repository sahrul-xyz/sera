import { Link } from 'react-router'
import {
  ArrowRight,
  BarChart3,
  Building2,
  ClipboardCheck,
  Coins,
  FileSearch,
  Layers,
  PieChart,
  Wrench,
} from 'lucide-react'
import kos001 from '@/assets/kos001.jpg'
import CtaBand from '@/components/CtaBand'
import SectionHeader from '@/components/SectionHeader'
import ParallaxImage from '@/components/ParallaxImage'
import WordReveal from '@/components/WordReveal'

const platform = [
  { icon: FileSearch, title: 'Property acquisition', body: 'Pengajuan, pemeriksaan, dan persetujuan properti sebelum ditawarkan.' },
  { icon: Building2, title: 'Portfolio SPV', body: 'Satu SPV menjadi pemegang aset dan mengelola beberapa properti kos.' },
  { icon: Layers, title: 'Token per properti', body: 'Setiap properti memiliki token series individual dengan supply sendiri.' },
  { icon: Coins, title: 'Primary offering', body: 'Investor melakukan subscription dan menerima alokasi token awal.' },
  { icon: Wrench, title: 'Operasional properti', body: 'Pengelolaan kamar, penyewa, pembayaran sewa, biaya, dan maintenance.' },
  { icon: BarChart3, title: 'Distribusi kuartalan', body: 'Hak distribusi dihitung per token series berdasarkan snapshot saldo.' },
  { icon: PieChart, title: 'Investor portfolio', body: 'Ringkasan kepemilikan token dan distribusi untuk setiap properti.' },
  { icon: ClipboardCheck, title: 'Audit trail', body: 'Perubahan status, transaksi, dan approval penting selalu tercatat.' },
]

const formula = [
  'Kas sewa yang benar-benar diterima',
  'Biaya operasional langsung',
  'Alokasi shared expenses',
  'Pajak, pembiayaan & kewajiban lain',
  'Cadangan yang disetujui',
  'Management fee 5%',
]

export default function About() {
  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-3">About SERA</p>
            <h1 className="mt-4 text-[40px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[60px]">
              <WordReveal text="Membuka akses investasi properti kos dengan informasi yang terbuka." />
            </h1>
          </div>
          <p className="max-w-[440px] text-[16px] leading-relaxed text-ink-2 lg:pb-2">
            SERA adalah Real Estate RWA Investment Platform yang menghubungkan investor dengan hak ekonomi atas properti
            kos-kosan melalui token series per properti.
          </p>
        </div>
        <ParallaxImage
          src={kos001}
          alt="Bangunan kos modern di Jakarta Selatan"
          className="relative mt-12 aspect-[16/9] rounded-[24px] sm:aspect-[21/9]"
        />
      </section>

      <section className="mx-auto max-w-[900px] px-5 py-16 text-center sm:px-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-3">Visi SERA</p>
        <h2 className="mx-auto mt-4 max-w-[780px] text-[28px] font-semibold leading-snug tracking-[-0.03em] sm:text-[36px]">
          Menjadi platform investasi properti yang membuka akses lebih luas melalui informasi yang transparan dan pengelolaan yang tepercaya.
        </h2>
      </section>

      <section className="mx-auto grid max-w-[1280px] gap-4 px-5 py-24 sm:px-8 md:grid-cols-2">
        <div className="rounded-[20px] border border-line/70 bg-surface p-8 sm:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-3">Masalah</p>
          <h2 className="mt-4 text-[24px] font-bold leading-snug tracking-[-0.02em]">
            Investasi properti butuh modal besar, dan informasinya tersebar.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Data aset, pendapatan sewa, biaya operasional, okupansi, dan hak investor sering tersebar di banyak dokumen dan
            sistem. Investor dengan modal lebih kecil sulit menjangkau properti yang menghasilkan pendapatan sewa.
          </p>
        </div>
        <div className="rounded-[20px] bg-ink p-8 text-white sm:p-10">
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white/55">Tujuan SERA</p>
          <h2 className="mt-4 text-[24px] font-bold leading-snug tracking-[-0.02em]">
            Satu sistem untuk aset, token, operasional, dan distribusi.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/70">
            SERA menyatukan penawaran awal, alokasi token, pencatatan operasional kos, dan perhitungan distribusi per
            properti, sehingga setiap angka dapat ditelusuri ke sumbernya.
          </p>
        </div>
      </section>


      <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
        <SectionHeader eyebrow="Platform" title="Apa yang dikelola SERA" />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {platform.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="rounded-[18px] border border-line/70 bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[12px] font-medium tabular-nums text-ink-3">0{i + 1}</span>
              </div>
              <h3 className="mt-8 text-[15.5px] font-semibold">{title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-section py-24">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-3">Transparansi distribusi</p>
            <h2 className="mt-3 text-[32px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[40px]">
              Distribusi dihitung dari kas yang benar-benar diterima.
            </h2>
            <p className="mt-5 max-w-[480px] text-[15px] leading-relaxed text-ink-2">
              Setiap kuartal, distribution pool dihitung per token series. Hak Anda mengikuti proporsi token pada record date.
              Pendapatan satu properti tidak otomatis menjadi sumber distribusi properti lain.
            </p>
            <Link
              to="/invest"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14.5px] font-medium text-white hover:bg-ink/85"
            >
              Lihat properti
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="rounded-[20px] border border-line/70 bg-surface p-6 shadow-soft sm:p-8">
            <p className="text-[13px] font-semibold">Available distribution pool</p>
            <ol className="mt-5 space-y-2">
              {formula.map((f, i) => (
                <li
                  key={f}
                  className={`flex items-center gap-3 rounded-[12px] px-4 py-3 text-[14px] ${
                    i === 0 ? 'bg-ink text-white' : 'bg-subtle text-ink-2'
                  }`}
                >
                  <span className={`w-4 text-center font-semibold ${i === 0 ? 'text-white/60' : 'text-ink-3'}`}>
                    {i === 0 ? '+' : '−'}
                  </span>
                  {f}
                </li>
              ))}
            </ol>
            <div className="mt-6 border-t border-line/70 pt-5 text-[14px] text-ink-2">
              <p className="font-semibold text-ink">Hak distribusi Anda</p>
              <p className="mt-2 font-mono text-[13px] leading-relaxed">
                = Distribution pool × token Anda ÷ total eligible token pada series yang sama
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 sm:px-8">
        <SectionHeader eyebrow="Risiko & disclosure" title="Hal yang perlu Anda pahami" />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line/70 bg-line/70 md:grid-cols-2">
          {[
            'Token merepresentasikan hak ekonomi kontraktual per properti, bukan sertifikat tanah.',
            'SERA tidak menjamin keuntungan stabil, tingkat imbal hasil, atau kemudahan menjual token.',
            'Distribusi mengikuti kas sewa yang benar-benar diterima dan dapat bernilai Rp0.',
            'Properti Buy-to-Convert belum menghasilkan pendapatan sewa sebelum berstatus Operating.',
            'Penjualan dan transfer token antar-investor belum tersedia; Secondary Market berstatus Coming Soon.',
            'Informasi di situs ini bukan penawaran, ajakan, atau rekomendasi investasi.',
          ].map((text, index) => (
            <li key={text} className="flex gap-4 bg-surface p-6 text-[14.5px] leading-relaxed text-ink-2">
              <span className="text-[13px] font-semibold tabular-nums text-ink-3">0{index + 1}</span>
              {text}
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
      <section id="faq" className="scroll-mt-20 bg-surface px-5 py-24 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[770px]">
          <h2 className="mx-auto max-w-[560px] text-center text-[36px] font-bold leading-[1.08] tracking-[-0.04em] sm:text-[52px]">
            Kami ingin sekali mendengar pendapat Anda.
          </h2>
          <form className="mt-10 space-y-6" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-[14px] font-medium">Nama Anda</label>
              <input id="contact-name" name="name" type="text" placeholder="Nama Anda" className="w-full rounded-[14px] border border-line bg-transparent px-5 py-4 text-[15px] outline-none transition-colors placeholder:text-ink-3 focus:border-ink" />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-[14px] font-medium">Email</label>
              <input id="contact-email" name="email" type="email" placeholder="nama@email.com" className="w-full rounded-[14px] border border-line bg-transparent px-5 py-4 text-[15px] outline-none transition-colors placeholder:text-ink-3 focus:border-ink" />
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-[14px] font-medium">Pesan</label>
              <textarea id="contact-message" name="message" rows={5} placeholder="Tuliskan pesan Anda di sini" className="w-full resize-y rounded-[14px] border border-line bg-transparent px-5 py-4 text-[15px] outline-none transition-colors placeholder:text-ink-3 focus:border-ink" />
            </div>
            <button type="submit" className="w-full rounded-[14px] bg-ink px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-ink/85">
              Kirim
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
