import { useState } from 'react'
import { Trash2 } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import PageHeader from '@/components/ui/PageHeader'
import { properties, rupiah } from '@/data/properties'
import { loadSpvTransactions, saveSpvTransactions, type SpvTransaction } from '@/data/spvTransactions'

const now = new Date()
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
const month = today.slice(0, 7)
const expenseCategories = ['Listrik', 'Air', 'Internet', 'Kebersihan', 'Perbaikan', 'Operasional lainnya', 'Shared', 'Maintenance Reserve', 'Management Fee']

export default function Transactions() {
  const [rows, setRows] = useState<SpvTransaction[]>(loadSpvTransactions)
  const [type, setType] = useState<'income' | 'expense'>('income')
  const [propertyId, setPropertyId] = useState(properties[0]?.propertyId ?? '')
  const [period, setPeriod] = useState(month)
  const [date, setDate] = useState(today)
  const [category, setCategory] = useState('Rental Payments')
  const [amount, setAmount] = useState('')
  const [status, setStatus] = useState<'Received' | 'Pending'>('Received')
  const [error, setError] = useState('')

  const persist = (next: SpvTransaction[]) => {
    saveSpvTransactions(next)
    setRows(next)
    window.dispatchEvent(new Event('spv-transactions-updated'))
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = Number(amount)
    if (!propertyId || !/^\d{4}-(0[1-9]|1[0-2])$/.test(period) || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !category.trim() || !Number.isFinite(value) || value <= 0) {
      setError('Lengkapi semua kolom dengan nilai yang valid.')
      return
    }
    const transaction: SpvTransaction = { id: crypto.randomUUID(), propertyId, period, date, type, category: type === 'income' ? 'Rental Payments' : category, amount: value, status }
    persist([transaction, ...rows])
    setAmount('')
    setError('')
  }
  const remove = (id: string) => persist(rows.filter((row) => row.id !== id))

  return (
    <div className="space-y-6">
      <PageHeader title="Transactions" description="Catat pembayaran sewa dan pengeluaran properti." />
      <form onSubmit={submit} className="grid gap-4 rounded-[18px] border border-line/70 bg-surface p-5 shadow-soft sm:grid-cols-2 xl:grid-cols-4">
        <fieldset className="sm:col-span-2 xl:col-span-4">
          <legend className="mb-2 text-[13px] font-semibold">Jenis transaksi</legend>
          <div className="flex gap-2"><button type="button" aria-pressed={type === 'income'} onClick={() => { setType('income'); setCategory('Rental Payments') }} className={`rounded-full border px-4 py-2 text-[13px] ${type === 'income' ? 'border-ink bg-ink text-white' : 'border-line hover:bg-subtle'}`}>Rental Payments</button><button type="button" aria-pressed={type === 'expense'} onClick={() => { setType('expense'); setCategory(expenseCategories[0]) }} className={`rounded-full border px-4 py-2 text-[13px] ${type === 'expense' ? 'border-ink bg-ink text-white' : 'border-line hover:bg-subtle'}`}>Expenses & Maintenance</button></div>
        </fieldset>
        <label className="text-[12px] font-medium text-ink-3">Properti<select required value={propertyId} onChange={(event) => setPropertyId(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink">{properties.map((property) => <option key={property.propertyId} value={property.propertyId}>{property.series} · {property.name}</option>)}</select></label>
        <label className="text-[12px] font-medium text-ink-3">Periode<input required type="month" value={period} onChange={(event) => setPeriod(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink" /></label>
        <label className="text-[12px] font-medium text-ink-3">Tanggal pembayaran<input required type="date" value={date} onChange={(event) => setDate(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink" /></label>
        {type === 'expense' && <label className="text-[12px] font-medium text-ink-3">Kategori<select required value={category} onChange={(event) => setCategory(event.target.value)} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink">{expenseCategories.map((value) => <option key={value}>{value}</option>)}</select></label>}
        <label className="text-[12px] font-medium text-ink-3">Nominal<input required type="number" min="1" step="1" value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="numeric" placeholder="Masukkan nominal" className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink" /></label>
        <label className="text-[12px] font-medium text-ink-3">Status<select value={status} onChange={(event) => setStatus(event.target.value as 'Received' | 'Pending')} className="mt-1.5 h-11 w-full rounded-[10px] border border-line bg-surface px-3 text-[14px] text-ink"><option value="Received">Received</option><option value="Pending">Pending</option></select></label>
        <div className="flex items-end"><button type="submit" className="h-11 rounded-full bg-ink px-6 text-[14px] font-medium text-white hover:bg-ink/85">Simpan transaksi</button></div>
        {error && <p role="alert" className="text-[13px] text-danger sm:col-span-2 xl:col-span-4">{error}</p>}
      </form>

      <section className="space-y-3">
        <h2 className="text-[19px] font-bold">Riwayat transaksi</h2>
        <div className="overflow-x-auto rounded-[18px] border border-line/70 bg-surface shadow-soft"><table className="w-full min-w-[760px] text-left text-[13px]"><thead className="bg-subtle text-[11px] uppercase tracking-[0.08em] text-ink-3"><tr>{['Jenis', 'Properti', 'Periode', 'Tanggal', 'Kategori', 'Nominal', 'Status', ''].map((label) => <th key={label} className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead><tbody className="divide-y divide-line/70">{rows.map((row) => <tr key={row.id}><td className="px-4 py-4">{row.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</td><td className="px-4 py-4">{properties.find((property) => property.propertyId === row.propertyId)?.series}</td><td className="px-4 py-4">{row.period}</td><td className="px-4 py-4">{row.date}</td><td className="px-4 py-4">{row.category}</td><td className="px-4 py-4 font-medium tabular-nums">{rupiah(row.amount)}</td><td className="px-4 py-4"><Badge label={row.status} /></td><td className="px-4 py-4"><button type="button" onClick={() => remove(row.id)} aria-label={`Hapus transaksi ${row.id}`} className="grid size-8 place-items-center rounded-full hover:bg-subtle"><Trash2 className="size-4" /></button></td></tr>)}{rows.length === 0 && <tr><td colSpan={8} className="px-4 py-10 text-center text-ink-3">Belum ada transaksi.</td></tr>}</tbody></table></div>
      </section>
    </div>
  )
}
