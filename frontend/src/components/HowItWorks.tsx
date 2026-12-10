import type { ReactNode } from 'react'
import { Check, FileText, Heart, Search } from 'lucide-react'
import kos001 from '@/assets/kos001.jpg'
import kos002 from '@/assets/kos002.jpg'
import kos003 from '@/assets/kos003.jpg'
import room from '@/assets/room.jpg'
import SectionHeader from './SectionHeader'

function Bubble({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`absolute grid size-12 place-items-center rounded-full bg-ink text-white shadow-[0_10px_24px_-8px_rgb(17_17_17/0.5)] ring-4 ring-surface ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}

function Photo({ src, className = '', delay = 0 }: { src: string; className?: string; delay?: number }) {
  return (
    <div
      className={`float-slow absolute overflow-hidden rounded-[16px] border-[5px] border-surface bg-surface shadow-[0_24px_48px_-20px_rgb(17_17_17/0.35)] ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      <img src={src} alt="" className="size-full object-cover" />
    </div>
  )
}

const visuals: ReactNode[] = [
  <>
    <Photo src={kos002} delay={0.9} className="left-[4%] top-[18%] h-[62%] w-[56%] grayscale" />
    <Photo src={kos001} className="right-[4%] top-[4%] h-[52%] w-[60%] ring-1 ring-line" />
    <Bubble className="left-[0%] top-[30%]">
      <Search className="size-5" strokeWidth={1.75} />
    </Bubble>
    <Bubble className="right-[0%] top-[0%]">
      <Heart className="size-5" strokeWidth={1.75} />
    </Bubble>
  </>,
  <>
    <Photo src={kos003} className="left-[6%] top-[6%] h-[80%] w-[52%]" />
    <div className="absolute right-[2%] top-[22%] w-[54%] rounded-[16px] border border-line/80 bg-surface p-5 text-left shadow-[0_24px_48px_-20px_rgb(17_17_17/0.3)]">
      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-3">Token series</p>
      <p className="mt-1 text-[18px] font-bold">KOS003</p>
      <ul className="mt-4 space-y-2.5 text-[13px]">
        {['Hak ekonomi', 'Data operasional', 'Biaya & risiko', 'Status dokumen'].map((t) => (
          <li key={t} className="flex items-center justify-between border-t border-line/70 pt-2.5">
            {t}
            <Check className="size-4 text-success" strokeWidth={2} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
    <Bubble className="left-[0%] top-[60%]">
      <FileText className="size-5" strokeWidth={1.75} />
    </Bubble>
  </>,
  <>
    <div className="float-slow absolute inset-x-[6%] top-[6%] h-[72%] rounded-[18px] border border-line/80 bg-subtle p-3 shadow-[0_24px_48px_-24px_rgb(17_17_17/0.3)]" style={{ animationDelay: '0.3s' }}>
      <div className="grid h-full grid-cols-[1.4fr_1fr] gap-3">
        <div className="overflow-hidden rounded-[12px]">
          <img src={kos001} alt="" className="size-full object-cover" />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex-1 overflow-hidden rounded-[12px]">
            <img src={room} alt="" className="size-full object-cover" />
          </div>
          <div className="h-8 rounded-[8px] bg-line/70" />
        </div>
      </div>
    </div>
    <div className="absolute inset-x-0 top-[78%] mx-auto h-3 w-[96%] rounded-b-[14px] bg-line" aria-hidden="true" />
    <div className="absolute bottom-[0%] right-[0%] w-[52%] rounded-[16px] border border-line/80 bg-surface p-4 text-left shadow-[0_24px_48px_-20px_rgb(17_17_17/0.35)]">
      <div className="flex items-center justify-between text-[12px] text-ink-3">
        <span>Jumlah token</span>
        <span className="rounded-[8px] border border-line px-2.5 py-1 font-semibold tabular-nums text-ink">10</span>
      </div>
      <div className="mt-3 flex items-baseline justify-between border-t border-line/70 pt-3">
        <span className="text-[12px] text-ink-3">Total</span>
        <span className="text-[17px] font-bold tabular-nums">Rp1.200.000</span>
      </div>
    </div>
    <Bubble className="right-[2%] top-[0%] text-[13px] font-bold">Rp</Bubble>
  </>,
  <>
    <Photo src={kos002} delay={0.6} className="left-[8%] top-[4%] h-[50%] w-[48%]" />
    <div className="absolute bottom-[8%] left-[2%] w-[60%] rounded-[16px] border border-line/80 bg-surface p-5 text-left shadow-[0_24px_48px_-20px_rgb(17_17_17/0.3)]">
      <p className="text-[12px] text-ink-3">Distribusi per kuartal</p>
      <div className="mt-4 flex h-20 items-end gap-2" aria-hidden="true">
        {[42, 56, 50, 68, 74, 88].map((h, i) => (
          <span key={i} className={`flex-1 rounded-t-[4px] ${i === 5 ? 'bg-ink' : 'bg-line'}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
    <div className="absolute right-[2%] top-[30%] w-[44%] rounded-[16px] bg-ink p-5 pt-7 text-center text-white shadow-[0_24px_48px_-16px_rgb(17_17_17/0.5)]">
      <span className="absolute -top-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-surface text-ink ring-4 ring-ink">
        <Check className="size-5" strokeWidth={2.25} aria-hidden="true" />
      </span>
      <p className="text-[15px] font-semibold">Distribusi tercatat</p>
      <p className="mt-1 text-[12px] text-white/60">Sesuai saldo token pada record date</p>
    </div>
  </>,
]

const steps = [
  {
    title: 'Pilih properti',
    body: 'Jelajahi properti kos di empat wilayah Jakarta dan bandingkan strategi, jumlah kamar, serta status operasionalnya.',
  },
  {
    title: 'Pelajari hak token dan risiko',
    body: 'Baca hak ekonomi setiap token series, data operasional, biaya, status dokumen, dan risiko sebelum memutuskan.',
  },
  {
    title: 'Pilih jumlah token',
    body: 'Ajukan subscription pada penawaran awal. Token dialokasikan ke wallet Anda setelah pembayaran terkonfirmasi.',
  },
  {
    title: 'Pantau portfolio dan distribusi',
    body: 'Lihat kepemilikan token per properti dan riwayat distribusi kuartalan dari kas sewa yang benar-benar diterima.',
  },
]

function Connector({ fromRight }: { fromRight: boolean }) {
  const a = fromRight ? 75 : 25
  const b = fromRight ? 25 : 75
  const dir = fromRight ? -1 : 1
  return (
    <svg viewBox="0 0 1000 140" preserveAspectRatio="none" className="hidden h-[140px] w-full md:block" aria-hidden="true">
      <path
        d={`M ${a * 10} 0 V 50 Q ${a * 10} 70 ${a * 10 + dir * 20} 70 H ${b * 10 - dir * 20} Q ${b * 10} 70 ${b * 10} 90 V 140`}
        fill="none"
        stroke="#bdbdbd"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export default function HowItWorks() {
  return (
    <section id="cara-kerja" className="scroll-mt-20 bg-surface py-24 sm:py-28">
      <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
        <SectionHeader eyebrow="Cara kerja" title="Bagaimana SERA bekerja" />

        <ol className="mt-16">
          {steps.map((s, i) => {
            const visualLeft = i % 2 === 0
            return (
              <li key={s.title}>
                <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
                  <div className={`relative mx-auto aspect-[5/4] w-full max-w-[460px] ${visualLeft ? '' : 'md:order-2'}`}>
                    {visuals[i]}
                  </div>
                  <div className={visualLeft ? 'md:pl-6' : 'md:order-1 md:pl-10'}>
                    <span className="text-[13px] font-semibold tabular-nums text-ink-3">Langkah 0{i + 1}</span>
                    <h3 className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.025em] sm:text-[34px]">{s.title}</h3>
                    <p className="mt-3 max-w-[400px] text-[16px] leading-relaxed text-ink-2">{s.body}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <>
                    <Connector fromRight={visualLeft} />
                    <div className="h-14 md:hidden" />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
