import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import skyline from '@/assets/skyline.jpg'
import ParallaxImage from './ParallaxImage'
import WordReveal from './WordReveal'

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ParallaxImage src={skyline} alt="" className="absolute inset-0 size-full opacity-40 grayscale" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/70" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1280px] px-5 py-24 text-center sm:px-8 sm:py-32">
        <h2 className="mx-auto max-w-[900px] text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[48px]">
          <WordReveal text="Miliki hak ekonomi properti kos dan mulai bangun portfolio properti Anda." />
        </h2>
        <Link
          to="/invest"
          className="group mt-10 inline-flex items-center gap-2 rounded-[11px] bg-surface px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-hover"
        >
          Lihat properti
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
        </Link>
      </div>
    </section>
  )
}
