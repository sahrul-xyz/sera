import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Apa itu SERA?',
    a: 'SERA adalah platform investasi properti kos-kosan berbasis Real-World Asset. Satu Portfolio SPV mengelola empat properti kos di Jakarta, dan setiap properti memiliki token series sendiri.',
  },
  {
    q: 'Bagaimana memilih properti yang tepat?',
    a: 'Bandingkan wilayah, strategi (Buy-to-Rent atau Buy-to-Convert), status operasional, okupansi, biaya, dan risiko pada halaman detail setiap properti sebelum melakukan subscription.',
  },
  {
    q: 'Apa yang saya dapatkan dari token SERA?',
    a: 'Token merepresentasikan hak ekonomi kontraktual atas satu properti sesuai dokumen token series. Token bukan sertifikat tanah dan bukan saham SPV.',
  },
  {
    q: 'Bagaimana distribusi dihitung?',
    a: 'Setiap kuartal, kas sewa yang diterima dikurangi biaya operasional, cadangan, kewajiban, dan management fee 5%. Hasilnya dibagi sesuai saldo token pada record date. Jika hasilnya nol, distribusi bernilai Rp0.',
  },
  {
    q: 'Apakah saya perlu wallet untuk mendaftar?',
    a: 'Tidak. Daftar dan login menggunakan email akun SERA. Wallet dihubungkan setelah login dan dibutuhkan saat subscription serta alokasi token.',
  },
  {
    q: 'Apakah token dapat dijual atau ditransfer?',
    a: 'Belum. Penjualan dan transfer token antar-investor tidak tersedia. Secondary Market berstatus Coming Soon dan belum memiliki tanggal peluncuran.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-surface py-24 sm:py-28">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <h2 className="text-center text-[32px] font-bold leading-[1.15] tracking-[-0.03em] sm:text-[42px]">
          Ada pertanyaan?
          <span className="block">Kami siap menjawab.</span>
        </h2>

        <div className="mt-14 grid items-start gap-4 md:grid-cols-2">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-[14px] border border-line bg-surface transition-colors open:bg-subtle hover:bg-subtle"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-[15.5px] font-medium [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="size-5 shrink-0 text-ink-3 transition-transform group-open:rotate-180"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-[14px] leading-relaxed text-ink-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
