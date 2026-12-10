import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Check } from 'lucide-react'
import TextField from '@/components/ui/TextField'
import AuthShell from './AuthShell'
import { registerAccount, setActiveAccount } from '@/data/investorAccount'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Errors = Partial<Record<'name' | 'email' | 'password' | 'confirm' | 'agree' | 'account', string>>

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [agree, setAgree] = useState(false)
  const [errors, setErrors] = useState<Errors>({})

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Nama wajib diisi.'
    if (!emailPattern.test(form.email)) next.email = 'Masukkan alamat email yang valid.'
    if (form.password.length < 8) next.password = 'Password minimal 8 karakter.'
    if (form.confirm !== form.password || !form.confirm) next.confirm = 'Konfirmasi password tidak sama.'
    if (!agree) next.agree = 'Anda perlu menyetujui ketentuan untuk melanjutkan.'
    if (Object.keys(next).length === 0) {
      try {
        const account = await registerAccount(form)
        setActiveAccount(account.profile.email)
        navigate('/akun/kyc')
        return
      } catch {
        next.account = 'Email sudah terdaftar.'
      }
    }
    setErrors(next)
  }

  return (
    <AuthShell>
      <h1 className="text-[34px] font-bold tracking-[-0.03em]">Buat akun SERA</h1>
      <p className="mt-2 text-[15px] text-ink-2">
        Setelah mendaftar, lengkapi KYC dan hubungkan wallet untuk mulai berinvestasi. Akun disimpan di browser ini; jangan gunakan password yang dipakai di layanan lain.
      </p>

      {errors.account && <p role="alert" className="mt-4 text-[13px] text-danger">{errors.account}</p>}
      <form onSubmit={submit} noValidate className="mt-9 space-y-5">
        <TextField label="Nama lengkap" autoComplete="name" placeholder="Nama sesuai identitas" value={form.name} onChange={set('name')} error={errors.name} />
        <TextField label="Email" type="email" autoComplete="email" placeholder="nama@email.com" value={form.email} onChange={set('email')} error={errors.email} />
        <TextField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimal 8 karakter"
          value={form.password}
          onChange={set('password')}
          error={errors.password}
        />
        <TextField
          label="Konfirmasi password"
          type="password"
          autoComplete="new-password"
          placeholder="Ulangi password"
          value={form.confirm}
          onChange={set('confirm')}
          error={errors.confirm}
        />

        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[13.5px] leading-relaxed text-ink-2">
            <span className="relative mt-0.5">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                className="peer size-5 cursor-pointer appearance-none rounded-[6px] border border-line bg-surface checked:border-ink checked:bg-ink"
              />
              <Check
                className="pointer-events-none absolute inset-0 m-auto size-3.5 text-white opacity-0 peer-checked:opacity-100"
                strokeWidth={3}
                aria-hidden="true"
              />
            </span>
            Saya memahami bahwa token SERA merepresentasikan hak ekonomi per properti dan tidak menjanjikan return maupun
            likuiditas.
          </label>
          {errors.agree && <p className="mt-1.5 pl-8 text-[12.5px] text-danger">{errors.agree}</p>}
        </div>

        <button
          type="submit"
          className="h-12 w-full rounded-full bg-ink text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
        >
          Register
        </button>
      </form>

      <p className="mt-8 text-center text-[14px] text-ink-2">
        Sudah punya akun?{' '}
        <Link to="/login" className="font-semibold text-ink underline-offset-4 hover:underline">
          Login
        </Link>
      </p>
    </AuthShell>
  )
}
