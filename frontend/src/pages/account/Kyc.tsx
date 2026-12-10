import { Check, FileCheck2, ScanFace, ShieldCheck, UserRound } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { updateAccount } from '@/data/investorAccount'
import { useAccount } from '@/layouts/AccountLayout'

const steps = [
  { icon: UserRound, title: 'Data diri', body: 'Nama, tanggal lahir, dan alamat sesuai identitas.' },
  { icon: FileCheck2, title: 'Dokumen identitas', body: 'Foto identitas untuk pencocokan data.' },
  { icon: ScanFace, title: 'Peninjauan', body: 'Status verifikasi identitas.' },
]

export default function Kyc() {
  const { account, refreshAccount } = useAccount()
  const kycStatus = account?.kycStatus ?? 'Not Started'
  const approved = kycStatus === 'Approved'
  return (
    <div className="space-y-8">
      <PageHeader title="KYC" description="Verifikasi identitas diperlukan sebelum melakukan subscription dan menerima alokasi token." />

      <section className="rounded-[24px] border border-line/70 bg-surface p-6 shadow-soft sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="grid size-14 place-items-center rounded-[16px] bg-success/10 text-success">
              <ShieldCheck className="size-7" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] text-ink-3">Status verifikasi</p>
              <div className="mt-1 flex items-center gap-3">
                <p className="text-[24px] font-bold tracking-[-0.02em]">{approved ? 'Terverifikasi' : 'Belum terverifikasi'}</p>
                <Badge label={kycStatus} />
              </div>
              <p className="mt-1 text-[14px] text-ink-2">{approved ? 'Status verifikasi identitas Anda telah disetujui.' : 'Lengkapi verifikasi identitas untuk melanjutkan subscription.'}</p>
            </div>
          </div>
        </div>

        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative rounded-[16px] border border-line/70 p-5">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-[12px] bg-subtle">
                  <Icon className="size-[18px]" strokeWidth={1.6} aria-hidden="true" />
                </span>
                {approved && <span className="grid size-7 place-items-center rounded-full bg-ink text-white"><Check className="size-4" strokeWidth={2.25} aria-label="Selesai" /></span>}
              </div>
              <p className="mt-5 text-[12px] font-medium tabular-nums text-ink-3">Tahap 0{i + 1}</p>
              <p className="mt-0.5 text-[15.5px] font-semibold">{title}</p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-2">{body}</p>
              <p className="mt-4 text-[12.5px] text-ink-3">{approved ? 'Selesai' : 'Menunggu verifikasi'}</p>
            </li>
          ))}
        </ol>
      </section>

      {!approved && <button type="button" onClick={() => { if (account) updateAccount(account.profile.email, { kycStatus: 'Approved' }); refreshAccount() }} className="rounded-full bg-ink px-6 py-3 text-[14px] font-medium text-white hover:bg-ink/85">Verifikasi Sekarang</button>}
      <section className="grid gap-4">
        <div className="rounded-[20px] border border-line/70 bg-surface p-6 sm:p-8">
          <h2 className="text-[17px] font-semibold">Data identitas</h2>
          <dl className="mt-5 divide-y divide-line/70 text-[14px]">
            {[
              ['Nama lengkap', account?.profile.name ?? 'Investor'],
              ['Tanggal lahir', 'Belum diisi'],
              ['Nomor identitas', 'Belum diisi'],
              ['Dokumen', 'Belum diunggah'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3">
                <dt className="text-ink-3">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[12.5px] leading-relaxed text-ink-3">
            Data pribadi disimpan di luar blockchain dengan akses terbatas dan tidak ditampilkan kepada pihak lain.
          </p>
        </div>

      </section>
    </div>
  )
}
