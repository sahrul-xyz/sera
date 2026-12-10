import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[560px] flex-col items-center px-5 py-32 text-center">
      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-3">404</p>
      <h1 className="mt-3 text-[34px] font-bold tracking-[-0.03em]">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-[15px] text-ink-2">Halaman yang Anda cari tidak tersedia atau telah dipindahkan.</p>
      <Link to="/" className="mt-8 rounded-full bg-ink px-6 py-3 text-[14.5px] font-medium text-white hover:bg-ink/85">
        Kembali ke Home
      </Link>
    </div>
  )
}
