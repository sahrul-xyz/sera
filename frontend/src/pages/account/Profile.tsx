import { useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Check } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import TextField from '@/components/ui/TextField'
import { updateAccount } from '@/data/investorAccount'
import { useAccount } from '@/layouts/AccountLayout'

function Card({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-[20px] border border-line/70 bg-surface p-6 sm:p-8">
      <h2 className="text-[17px] font-semibold">{title}</h2>
      {description && <p className="mt-1 text-[13.5px] text-ink-2">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function Profile() {
  const { account, refreshAccount, walletConnected } = useAccount()
  const [name, setName] = useState(account?.profile.name ?? '')
  const [phone, setPhone] = useState('')
  const [saved, setSaved] = useState(false)

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (account) updateAccount(account.profile.email, { profile: { ...account.profile, name } })
    refreshAccount()
    setSaved(true)
    window.setTimeout(() => setSaved(false), 2400)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" description="Kelola informasi akun dan keamanan Anda." />

      <div className="flex flex-wrap items-center gap-5 rounded-[24px] border border-line/70 bg-surface p-6 shadow-soft sm:p-8">
        <span className="grid size-16 place-items-center rounded-full bg-ink text-[20px] font-semibold text-white">{name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[22px] font-bold tracking-[-0.02em]">{name}</p>
          <p className="text-[14px] text-ink-2">{account?.profile.email}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/akun/wallet" className="rounded-full"><Badge label={walletConnected ? 'Wallet Connected' : 'Wallet Not Connected'} tone={walletConnected ? 'success' : 'neutral'} /></Link>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card title="Informasi akun">
          <form onSubmit={save} className="space-y-4">
            <TextField label="Nama lengkap" value={name} onChange={(e) => setName(e.target.value)} />
            <TextField label="Email" value={account?.profile.email ?? ''} readOnly hint="Email digunakan untuk login dan tidak dapat diubah." />
            <TextField label="Nomor telepon" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <div className="flex items-center gap-3 pt-2">
              <button type="submit" className="h-11 rounded-full bg-ink px-6 text-[14px] font-medium text-white hover:bg-ink/85">
                Simpan perubahan
              </button>
              {saved && (
                <span className="inline-flex items-center gap-1.5 text-[13.5px] text-success" role="status">
                  <Check className="size-4" strokeWidth={2} aria-hidden="true" />
                  Perubahan disimpan
                </span>
              )}
            </div>
          </form>
        </Card>

        <Card title="Keamanan" description="Gunakan password yang kuat dan tidak dipakai di layanan lain.">
          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <TextField label="Password saat ini" type="password" autoComplete="current-password" />
            <TextField label="Password baru" type="password" autoComplete="new-password" hint="Minimal 8 karakter." />
            <button type="submit" className="h-11 rounded-full border border-line px-6 text-[14px] font-medium hover:bg-hover">
              Ubah password
            </button>
          </form>
        </Card>


      </div>
    </div>
  )
}
