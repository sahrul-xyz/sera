import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import { getActiveAccount } from '@/data/investorAccount'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Invest', to: '/invest' },
  { label: 'About', to: '/about' },
]

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-2.5 ${light ? 'text-white' : 'text-ink'}`}
      aria-label="SERA — kembali ke Home"
    >
      <img src="/sera-logo.svg" alt="SERA" className="h-8 w-auto" style={light ? { filter: 'invert(1)' } : undefined} />
    </Link>
  )
}

type Mode = 'overlay' | 'auto' | 'solid'

/**
 * overlay: transparent nav inside the Home hero photo.
 * auto: fixed bar that slides in after the Home hero is scrolled past.
 * solid: regular sticky bar for every other public page.
 */
export default function Navbar({ mode = 'solid' }: { mode?: Mode }) {
  const [open, setOpen] = useState(false)
  const [visible, setVisible] = useState(false)
  const [account, setAccount] = useState(getActiveAccount)

  useEffect(() => {
    const refresh = () => setAccount(getActiveAccount())
    window.addEventListener('storage', refresh)
    window.addEventListener('investor-account-changed', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('investor-account-changed', refresh)
    }
  }, [])

  useEffect(() => {
    if (mode !== 'auto') return
    const onScroll = () => setVisible(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [mode])

  const light = mode === 'overlay'
  const hidden = mode === 'auto' && !visible && !open

  const headerClass =
    mode === 'overlay'
      ? 'absolute inset-x-0 top-0 z-30'
      : mode === 'auto'
        ? `fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-surface/90 backdrop-blur transition-transform duration-300 ${
            hidden ? '-translate-y-full' : 'translate-y-0'
          }`
        : 'sticky top-0 z-40 border-b border-line/80 bg-surface/90 backdrop-blur'

  return (
    <header className={headerClass} inert={hidden ? true : undefined}>
      <nav
        className={`mx-auto flex items-center justify-between ${
          light ? 'h-[88px] px-6 sm:px-12' : 'h-[72px] max-w-[1280px] px-5 sm:px-8'
        }`}
      >
        <Logo light={light} />

        <ul className={`hidden items-center gap-9 md:flex ${account ? 'ml-auto mr-6' : ''}`}>
          {links.map((l) => (
            <li key={l.label}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `text-[15px] transition-colors ${
                    light
                      ? isActive
                        ? 'font-semibold text-white'
                        : 'text-white/75 hover:text-white'
                      : isActive
                        ? 'font-semibold text-ink'
                        : 'text-ink-2 hover:text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          {account ? <Link to="/akun/profil" aria-label="Buka My Profile" className="grid size-10 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">{account.profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</Link> : <>
            <Link to="/login" className={`rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors ${light ? 'text-white hover:bg-white/10' : 'text-ink hover:bg-subtle'}`}>Login</Link>
            <Link to="/register" className={`rounded-full px-6 py-2.5 text-[14px] font-medium transition-colors ${light ? 'border border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25' : 'bg-ink text-white hover:bg-ink/85'}`}>Register</Link>
          </>}
        </div>

        <button
          type="button"
          className={`grid size-10 place-items-center rounded-full border md:hidden ${
            light ? 'border-white/30 bg-white/10 text-white backdrop-blur-md' : 'border-line'
          }`}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
        </button>
      </nav>

      {open && (
        <div className="mx-3 mb-3 rounded-[18px] border border-line bg-surface p-3 shadow-soft md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  end={l.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-[10px] px-3 py-3 text-[15px] font-medium text-ink hover:bg-subtle ${isActive ? 'bg-subtle' : ''}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {account ? <Link to="/akun/profil" onClick={() => setOpen(false)} className="col-span-2 rounded-full bg-ink px-4 py-3 text-center text-[14px] font-medium text-white">My Profile</Link> : <>
              <Link to="/login" onClick={() => setOpen(false)} className="rounded-full border border-line px-4 py-3 text-center text-[14px] font-medium text-ink">Login</Link>
              <Link to="/register" onClick={() => setOpen(false)} className="rounded-full bg-ink px-4 py-3 text-center text-[14px] font-medium text-white">Register</Link>
            </>}
          </div>
        </div>
      )}
    </header>
  )
}
