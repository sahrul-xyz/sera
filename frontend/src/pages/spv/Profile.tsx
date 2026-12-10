import { Link } from 'react-router'
import { LogOut } from 'lucide-react'
import PageHeader from '@/components/ui/PageHeader'

export default function Profile() {
  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" description="Informasi akun operasional." />
      <section className="flex flex-wrap items-center gap-5 rounded-[20px] border border-line/70 bg-surface p-6 shadow-soft sm:p-8">
        <span className="grid size-16 place-items-center rounded-full bg-ink text-[20px] font-semibold text-white">AD</span>
        <div className="min-w-0 flex-1"><h2 className="text-[20px] font-semibold">SPV Operations</h2><p className="text-[14px] text-ink-2">admin@gmail.com</p></div>
        <Link to="/" className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-[13px] font-medium hover:bg-subtle"><LogOut className="size-4" aria-hidden="true" />Keluar</Link>
      </section>
    </div>
  )
}
