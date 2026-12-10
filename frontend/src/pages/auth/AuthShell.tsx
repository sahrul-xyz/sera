import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft } from 'lucide-react'
import hero from '@/assets/hero.jpg'
import { Logo } from '@/components/Navbar'
import PageTransition from '@/components/PageTransition'

export default function AuthShell({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className="grid min-h-screen bg-page p-3 sm:p-5 lg:grid-cols-[1fr_1.05fr] lg:gap-5">
      <div className="flex flex-col rounded-[24px] bg-surface px-6 py-6 sm:px-12 sm:py-8">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-2 hover:text-ink">
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Kembali
          </Link>
        </div>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: 'easeOut' }}
          className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12"
        ><PageTransition>{children}</PageTransition></motion.div>
        <p className="text-center text-[12.5px] text-ink-3">© 2026 SERA. Seluruh hak dilindungi.</p>
      </div>

      <div className="relative hidden overflow-hidden rounded-[24px] lg:block">
        <img src={hero} alt="" className="absolute inset-0 size-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" aria-hidden="true" />
        <div className="absolute inset-x-10 bottom-10 text-white">
          <p className="max-w-[440px] text-[30px] font-bold leading-[1.15] tracking-[-0.03em]">
            Satu properti, satu token series, laporan yang bisa ditelusuri.
          </p>
          <div className="mt-6 flex gap-6 text-[13px] text-white/70">
            <span>4 properti kos</span>
            <span>4 wilayah Jakarta</span>
            <span>Distribusi kuartalan</span>
          </div>
        </div>
      </div>
    </div>
  )
}
