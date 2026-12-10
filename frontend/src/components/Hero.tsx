import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import WordReveal from './WordReveal'
import ParallaxImage from './ParallaxImage'
import { ArrowRight, ChevronDown, Search } from 'lucide-react'
import heroImage from '@/assets/hero.jpg'
import { areas } from '@/data/properties'
import { toSearchParams, type Filters } from '@/data/filters'
import Navbar from './Navbar'
import { useIntroReady } from './WelcomeIntro'

function Field({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  options: { label: string; value: string }[]
}) {
  return (
    <div className="relative min-w-0 flex-1 px-5 py-3 sm:py-0">
      <label htmlFor={id} className="block text-[11.5px] font-medium text-ink-3">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-0.5 w-full cursor-pointer appearance-none bg-transparent pr-6 text-[14.5px] font-semibold text-ink focus-visible:outline-none"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute bottom-3.5 right-5 size-4 text-ink-3 sm:bottom-0.5"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </div>
  )
}

export default function Hero() {
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const introReady = useIntroReady()
  const [draft, setDraft] = useState<Filters>({ area: 'all', status: 'all', strategy: 'all' })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate(`/invest${toSearchParams(draft)}`)
  }

  return (
    <section id="beranda" className="bg-page px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="relative mx-auto max-w-[1440px]">
        <div className="relative isolate flex min-h-[680px] flex-col overflow-hidden rounded-[24px] bg-ink sm:min-h-[760px] sm:rounded-[28px]">
          <motion.div
            className="absolute inset-0 -z-10"
            initial={reduceMotion ? false : { scale: 1.06 }}
            animate={{ scale: introReady ? 1 : 1.06 }}
            transition={{ duration: reduceMotion || !introReady ? 0 : 1.2, ease: 'easeOut' }}
          >
            <ParallaxImage
              src={heroImage}
              alt="Bangunan kos modern tiga lantai dengan jendela kaca yang menyala saat senja"
              className="size-full"
              imageClassName="object-[70%_center]"
            />
          </motion.div>
          {/* Neutral scrims keep white text readable without tinting the photo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/30 to-black/0"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-black/45 to-transparent" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-black/40 to-transparent" />

          <Navbar mode="overlay" />

          <div className="flex flex-1 items-center px-6 pb-32 pt-32 sm:px-12 sm:pb-36 lg:px-16">
            <div className="max-w-[600px] text-white">
              <h1 className="text-[44px] font-bold leading-[1.04] tracking-[-0.035em] sm:text-[64px] lg:text-[72px]">
                <WordReveal text="Investasi Properti Kos" play={introReady} />
                <motion.span
                  className="block text-white/70"
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: reduceMotion || !introReady ? 0 : 0.6, delay: introReady && !reduceMotion ? 0.35 : 0 }}
                >Berbasis Token</motion.span>
              </h1>
              <motion.p
                className="mt-6 max-w-[440px] text-[15.5px] leading-relaxed text-white/80 sm:text-[16.5px]"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: reduceMotion || !introReady ? 0 : 0.6, delay: introReady && !reduceMotion ? 0.5 : 0, ease: 'easeOut' }}
              >
                Miliki hak ekonomi atas properti kos. Satu properti, satu token series, dengan laporan operasional yang terbuka.
              </motion.p>

              <motion.div
                className="mt-9 max-w-[300px]"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: reduceMotion || !introReady ? 0 : 0.6, delay: introReady && !reduceMotion ? 0.6 : 0, ease: 'easeOut' }}
              >
                <Link
                  to="/invest"
                  className="group inline-flex w-full items-center justify-between rounded-full border border-white/25 bg-white/15 py-2 pl-6 pr-2 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
                >
                  Lihat properti
                  <span className="grid size-10 place-items-center rounded-full bg-white text-ink">
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={submit}
          aria-label="Cari properti"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: reduceMotion || !introReady ? 0 : 0.6, delay: introReady && !reduceMotion ? 0.7 : 0, ease: 'easeOut' }}
          className="relative z-10 mx-auto -mt-16 flex w-[calc(100%-24px)] max-w-[880px] flex-col divide-y divide-line/80 rounded-[24px] bg-surface p-2 shadow-[0_24px_60px_-24px_rgb(17_17_17/0.35)] sm:-mt-11 sm:flex-row sm:items-center sm:divide-x sm:divide-y-0 sm:rounded-full sm:py-2 sm:pl-3"
        >
          <Field
            id="hero-area"
            label="Wilayah"
            value={draft.area}
            onChange={(v) => setDraft((d) => ({ ...d, area: v }))}
            options={[{ label: 'Semua wilayah', value: 'all' }, ...areas.map((a) => ({ label: a, value: a }))]}
          />
          <Field
            id="hero-strategy"
            label="Strategi"
            value={draft.strategy}
            onChange={(v) => setDraft((d) => ({ ...d, strategy: v as Filters['strategy'] }))}
            options={[
              { label: 'Semua strategi', value: 'all' },
              { label: 'Buy-to-Rent', value: 'Buy-to-Rent' },
              { label: 'Buy-to-Convert', value: 'Buy-to-Convert' },
            ]}
          />
          <Field
            id="hero-status"
            label="Status"
            value={draft.status}
            onChange={(v) => setDraft((d) => ({ ...d, status: v as Filters['status'] }))}
            options={[
              { label: 'Semua status', value: 'all' },
              { label: 'Operating', value: 'Operating' },
              { label: 'Conversion Planning', value: 'Conversion Planning' },
            ]}
          />
          <div className="pt-2 sm:pl-2 sm:pt-0">
            <button
              type="submit"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full bg-ink px-8 text-[15px] font-medium text-white transition-colors hover:bg-ink/85 sm:w-auto"
            >
              <Search className="size-[18px]" strokeWidth={1.75} aria-hidden="true" />
              Cari
            </button>
          </div>
        </motion.form>

        <div className="pb-16 pt-16 text-center sm:pb-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-3">Wilayah properti</p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
            {areas.map((a) => (
              <li
                key={a}
                className="text-[22px] font-bold tracking-[-0.02em] text-ink/30 transition-colors hover:text-ink sm:text-[28px]"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
