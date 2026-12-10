import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useOutletContext } from 'react-router'
import {
  ArrowLeftRight,
  ClipboardList,
  HandCoins,
  LogOut,
  Menu,
  PieChart,
  ScanFace,
  UserRound,
  Wallet,
  X,
} from 'lucide-react'
import { Logo } from '@/components/Navbar'
import { getActiveAccount, setActiveAccount } from '@/data/investorAccount'
import { Navigate } from 'react-router'

const nav = [
  { to: 'kyc', label: 'KYC', icon: ScanFace },
  { to: 'profil', label: 'My Profile', icon: UserRound },
  { to: 'portfolio', label: 'My Portfolio', icon: PieChart },
  { to: 'subscriptions', label: 'My Subscriptions', icon: ClipboardList },
  { to: 'distribusi', label: 'Distribution History', icon: HandCoins },
  { to: 'wallet', label: 'Wallet', icon: Wallet },
  { to: 'secondary-market', label: 'Secondary Market', icon: ArrowLeftRight, soon: true },
]

export type AccountContext = {
  account: ReturnType<typeof getActiveAccount>
  refreshAccount: () => void
  walletConnected: boolean
  setWalletConnected: (v: boolean) => void
}

export function useAccount() {
  return useOutletContext<AccountContext>()
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <ul className="flex flex-col gap-1">
        {nav.map(({ to, label, icon: Icon, soon }) => (
          <li key={to}>
            <NavLink
              to={`/akun/${to}`}
              onClick={onNavigate}
              className={({ isActive }) =>
                `relative flex items-center gap-3.5 rounded-[12px] px-4 py-3 text-[14.5px] transition-colors ${
                  isActive
                    ? 'bg-subtle font-semibold text-ink before:absolute before:inset-y-2.5 before:left-0 before:w-[3px] before:rounded-full before:bg-ink'
                    : 'text-ink-2 hover:bg-subtle/70 hover:text-ink'
                }`
              }
            >
              <Icon className="size-[18px] shrink-0" strokeWidth={1.6} aria-hidden="true" />
              <span>
                {label}
                {soon && <span className="block text-[11.5px] font-normal italic text-ink-3">Coming Soon</span>}
              </span>
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t border-line/80 pt-4">
        <Link
          to="/"
          onClick={() => setActiveAccount(null)}
          className="flex items-center gap-3 rounded-[12px] px-4 py-3 text-[14px] text-ink-2 transition-colors hover:bg-subtle hover:text-danger"
        >
          <LogOut className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
          Logout
        </Link>
      </div>
    </div>
  )
}

export default function AccountLayout() {
  const [account, setAccount] = useState(getActiveAccount)
  const [walletConnected, setWalletConnected] = useState(account?.walletConnected ?? false)
  const refreshAccount = () => setAccount(getActiveAccount())
  const [drawer, setDrawer] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setWalletConnected(account?.walletConnected ?? false)
  }, [account?.profile.email, account?.walletConnected])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  if (!account) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/90 backdrop-blur">
        <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
              aria-label="Buka menu akun"
            >
              <Menu className="size-5" strokeWidth={1.75} />
            </button>
            <Logo />
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <nav className="hidden items-center gap-7 text-[15px] md:flex">
              <Link to="/" className="text-ink-2 hover:text-ink">
                Home
              </Link>
              <Link to="/invest" className="text-ink-2 hover:text-ink">
                Invest
              </Link>
              <Link to="/about" className="text-ink-2 hover:text-ink">
                About
              </Link>
            </nav>
            <Link
              to="/akun/profil"
              className="grid size-10 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white"
              aria-label="Buka My Profile"
            >
              {account.profile.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[272px] shrink-0 border-r border-line/80 bg-surface px-4 py-6 lg:block">
          <Sidebar />
        </aside>

        {drawer && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu akun">
            <button
              type="button"
              className="absolute inset-0 bg-ink/40"
              aria-label="Tutup menu"
              onClick={() => setDrawer(false)}
            />
            <div className="absolute inset-y-0 left-0 flex w-[296px] flex-col bg-surface px-4 py-5 shadow-soft">
              <div className="mb-6 flex items-center justify-between px-2">
                <Logo />
                <button
                  type="button"
                  onClick={() => setDrawer(false)}
                  className="grid size-9 place-items-center rounded-full border border-line"
                  aria-label="Tutup menu"
                >
                  <X className="size-4" strokeWidth={1.75} />
                </button>
              </div>
              <div className="flex-1">
                <Sidebar onNavigate={() => setDrawer(false)} />
              </div>
            </div>
          </div>
        )}

        <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-[1120px]">
            <Outlet context={{ account, refreshAccount, walletConnected, setWalletConnected } satisfies AccountContext} />
          </div>
        </main>
      </div>
    </div>
  )
}
