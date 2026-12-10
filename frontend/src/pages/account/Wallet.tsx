import { useState } from 'react'
import { Check, Copy, ShieldAlert, Wallet as WalletIcon } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { wallet } from '@/data/investor'
import { updateAccount } from '@/data/investorAccount'
import { useAccount } from '@/layouts/AccountLayout'

export default function Wallet() {
  const { account, refreshAccount, walletConnected, setWalletConnected } = useAccount()
  const accountHoldings = account?.holdings ?? []
  const [copied, setCopied] = useState(false)
  const walletView = account ? { address: account.walletAddress, short: account.walletAddress ? `${account.walletAddress.slice(0, 6)}…${account.walletAddress.slice(-4)}` : '', network: account.walletNetwork } : wallet

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(walletView.address)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader title="Wallet" description="Status wallet pada halaman ini tersimpan lokal dan tidak terhubung ke wallet eksternal." />

      {walletConnected ? (
        <section className="rounded-[24px] border border-line/70 bg-surface p-6 shadow-soft sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid size-14 place-items-center rounded-[16px] bg-subtle">
                <WalletIcon className="size-6" strokeWidth={1.6} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[13px] text-ink-3">Wallet tersimpan di browser</p>
                <p className="mt-0.5 text-[22px] font-bold tracking-[-0.02em]">{walletView.short}</p>
              </div>
            </div>
            <Badge label="Tersimpan lokal" tone="neutral" />
          </div>

          <div className="mt-8 rounded-[16px] bg-subtle p-5">
            <p className="text-[12.5px] text-ink-3">Alamat wallet</p>
            <div className="mt-2 flex items-center gap-2">
              <p className="min-w-0 flex-1 break-all font-mono text-[14px]">{walletView.address}</p>
              <button
                type="button"
                onClick={copy}
                className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-surface hover:bg-hover"
                aria-label="Salin alamat wallet"
              >
                {copied ? <Check className="size-4 text-success" strokeWidth={2} /> : <Copy className="size-4" strokeWidth={1.75} />}
              </button>
            </div>
          </div>

          <dl className="mt-6 grid gap-px overflow-hidden rounded-[16px] border border-line/70 bg-line/70 text-[14px] sm:grid-cols-3">
            <div className="bg-surface px-5 py-4">
              <dt className="text-ink-3">Jaringan</dt>
              <dd className="mt-1 font-semibold">{walletView.network}</dd>
            </div>
            <div className="bg-surface px-5 py-4">
              <dt className="text-ink-3">Eligibility</dt>
              <dd className="mt-1">
                <Badge label="Status lokal" tone="neutral" />
              </dd>
            </div>
            <div className="bg-surface px-5 py-4">
              <dt className="text-ink-3">Token series diterima</dt>
              <dd className="mt-1 font-semibold">{accountHoldings.map((h) => h.series).join(', ') || 'Belum ada'}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => { setWalletConnected(false); if (account) updateAccount(account.profile.email, { walletConnected: false, walletEligible: false }); refreshAccount() }}
            className="mt-6 h-11 rounded-full border border-line px-6 text-[14px] font-medium hover:bg-hover"
          >
            Putuskan wallet
          </button>
        </section>
      ) : (
        <section className="rounded-[24px] border border-dashed border-line bg-surface px-6 py-16 text-center sm:py-20">
          <span className="mx-auto grid size-14 place-items-center rounded-[16px] bg-subtle">
            <WalletIcon className="size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="mt-5 text-[20px] font-bold tracking-[-0.02em]">Wallet belum terhubung</p>
          <p className="mx-auto mt-2 max-w-[420px] text-[14.5px] leading-relaxed text-ink-2">
            Hubungkan sekarang untuk melihat alur alokasi. Wallet atau jaringan eksternal tidak dihubungkan maupun diperiksa.
          </p>
          <div className="mt-6 flex justify-center">
            <Badge label="Not Connected" />
          </div>
          <button
            type="button"
            onClick={() => { setWalletConnected(true); if (account) updateAccount(account.profile.email, { walletConnected: true, walletEligible: true, walletAddress: '0x306d4A9e1B27c58F0d3E6b91aC2f7E8d5B0cee67', walletNetwork: 'EVM Network' }); refreshAccount() }}
            className="mt-6 h-12 rounded-full bg-ink px-8 text-[15px] font-medium text-white hover:bg-ink/85"
          >
            Hubungkan Sekarang
          </button>
        </section>
      )}

      <div className="flex items-start gap-3 rounded-[16px] bg-subtle p-5 text-[13.5px] leading-relaxed text-ink-2">
        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-ink" strokeWidth={1.75} aria-hidden="true" />
        <p>
          Status wallet di halaman ini hanya disimpan pada browser. Wallet atau jaringan eksternal tidak diperiksa. Jangan masukkan private key atau seed phrase.
        </p>
      </div>
    </div>
  )
}
