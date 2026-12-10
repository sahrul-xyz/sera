import { BookOpenCheck, ClipboardList, LayoutList, Scale } from 'lucide-react'
import SectionHeader from './SectionHeader'

const principles = [
  {
    icon: LayoutList,
    title: 'Informasi properti terstruktur',
    body: 'Wilayah, strategi, jumlah kamar, status, dan dokumen disajikan dalam format yang sama untuk setiap properti.',
  },
  {
    icon: ClipboardList,
    title: 'Pencatatan operasional per properti',
    body: 'Setiap pembayaran sewa dan biaya dicatat dengan property ID. Ledger satu properti tidak memengaruhi properti lain.',
  },
  {
    icon: Scale,
    title: 'Hak ekonomi dan risiko yang jelas',
    body: 'Hak token didefinisikan per token series. Risiko, biaya, dan batasan hak ditampilkan sebelum subscription.',
  },
  {
    icon: BookOpenCheck,
    title: 'Pelaporan distribusi',
    body: 'Distribusi dihitung dari kas sewa yang benar-benar diterima dan snapshot saldo token pada record date.',
  },
]

export default function Principles() {
  return (
    <section id="prinsip" className="scroll-mt-20 bg-section py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <SectionHeader
          eyebrow="Prinsip platform"
          title="Transparansi yang bisa ditelusuri, bukan sekadar dijanjikan"
          description="Setiap angka dapat ditelusuri ke catatan operasional properti terkait, tanpa mencampur ledger antarproperti."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => {
            const Icon = p.icon
            return (
              <div key={p.title} className="flex flex-col rounded-[16px] border border-line/70 bg-surface p-6 shadow-soft">
                <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-8 text-[15.5px] font-semibold tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{p.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
