import { Link } from 'react-router'
import { Logo } from './Navbar'

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>
}

function XIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.7 5.6 22H2.5l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" /></svg>
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" /></svg>
}

const groups = [
  {
    title: 'Jelajahi',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Invest', href: '/invest' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Informasi',
    links: [
      { label: 'Cara kerja', href: '/#cara-kerja' },
      { label: 'Prinsip platform', href: '/#prinsip' },
      { label: 'FAQ', href: '/about#faq' },
    ],
  },
  {
    title: 'Akun',
    links: [
      { label: 'Login', href: '/login' },
      { label: 'Register', href: '/register' },
      { label: 'Akun saya', href: '/akun/portfolio' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-line/80 bg-page">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-relaxed text-ink-2">
              Platform investasi properti kos Indonesia. Satu token series untuk satu properti, dengan pencatatan keuangan yang terpisah.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <p className="text-[15px] font-semibold">{g.title}</p>
              <ul className="mt-5 space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-[14.5px] text-ink-2 transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[15px] font-semibold">Ikuti SERA</p>
            <ul className="mt-5 flex gap-4 text-ink-2">
              <li aria-label="Instagram"><InstagramIcon /></li>
              <li aria-label="X (Twitter)"><XIcon /></li>
              <li aria-label="Facebook"><FacebookIcon /></li>
            </ul>
          </div>
        </div>


        <div className="flex flex-col gap-2 border-t border-line/80 py-6 text-[12.5px] text-ink-3 sm:flex-row sm:justify-between">
          <p>© 2026 SERA. Seluruh hak dilindungi.</p>
          <p>Real Estate RWA Investment Platform</p>
        </div>
      </div>
    </footer>
  )
}
