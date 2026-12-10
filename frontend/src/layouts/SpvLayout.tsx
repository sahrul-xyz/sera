import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { Building2, ClipboardList, DoorOpen, FileChartColumn, LayoutDashboard, LogOut, Menu, UserRound, WalletCards, X } from 'lucide-react'
import { Logo } from '@/components/Navbar'

const nav = [
  { to: '/spv', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/spv/properties', label: 'Properties', icon: Building2 },
  { to: '/spv/rooms-tenants', label: 'Rooms & Tenants', icon: DoorOpen },
  { to: '/spv/transactions', label: 'Transactions', icon: ClipboardList },
  { to: '/spv/financial-reports', label: 'Financial Reports', icon: FileChartColumn },
  { to: '/spv/distribution', label: 'Distribution', icon: WalletCards },
]

function Sidebar({ close }: { close?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <nav aria-label="Navigasi SPV">
        <ul className="space-y-1">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                onClick={close}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-[12px] px-4 py-3 text-[14px] transition-colors ${isActive ? 'bg-subtle font-semibold text-ink' : 'text-ink-2 hover:bg-subtle hover:text-ink'}`
                }
              >
                <Icon className="size-[18px]" strokeWidth={1.7} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto space-y-1 border-t border-line/80 pt-4">
        <NavLink to="/spv/profile" onClick={close} className={({ isActive }) => `flex items-center gap-3 rounded-[12px] px-4 py-3 text-[14px] ${isActive ? 'bg-subtle font-semibold text-ink' : 'text-ink-2 hover:bg-subtle hover:text-ink'}`}>
          <UserRound className="size-[18px]" strokeWidth={1.7} aria-hidden="true" />My Profile
        </NavLink>
        <NavLink to="/" className="flex items-center gap-3 rounded-[12px] px-4 py-3 text-[14px] text-ink-2 hover:bg-subtle hover:text-ink">
          <LogOut className="size-[18px]" strokeWidth={1.7} aria-hidden="true" />Keluar
        </NavLink>
      </div>
    </div>
  )
}

export default function SpvLayout() {
  const [drawer, setDrawer] = useState(false)

  return (
    <div className="min-h-screen bg-page text-ink">
      <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-line/80 bg-surface px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => setDrawer(true)} className="grid size-10 place-items-center rounded-full border border-line lg:hidden" aria-label="Buka menu SPV">
            <Menu className="size-5" />
          </button>
          <Logo />
          <span className="hidden border-l border-line pl-4 text-[13px] text-ink-3 sm:block">SPV Operations</span>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-ink text-[12px] font-semibold text-white" aria-label="Admin">AD</span>
      </header>

      <div className="mx-auto flex max-w-[1600px]">
        <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[260px] shrink-0 border-r border-line/80 bg-surface p-5 lg:block">
          <Sidebar />
        </aside>
        <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          <div className="mx-auto max-w-[1200px]"><Outlet /></div>
        </main>
      </div>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu SPV">
          <button type="button" className="absolute inset-0 bg-ink/40" aria-label="Tutup menu" onClick={() => setDrawer(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[280px] flex-col bg-surface p-5 shadow-soft">
            <div className="mb-8 flex items-center justify-between"><Logo /><button type="button" onClick={() => setDrawer(false)} className="grid size-9 place-items-center rounded-full border border-line" aria-label="Tutup menu"><X className="size-4" /></button></div>
            <Sidebar close={() => setDrawer(false)} />
          </aside>
        </div>
      )}
    </div>
  )
}
