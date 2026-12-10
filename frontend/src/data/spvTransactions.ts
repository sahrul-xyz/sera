export type SpvTransaction = {
  id: string
  propertyId: string
  period: string
  date: string
  type: 'income' | 'expense'
  category: string
  amount: number
  status: 'Received' | 'Pending'
}

const STORAGE_KEY = 'sera-spv-transactions'
const initialTransactions: SpvTransaction[] = [
  { id: 'initial-kos001-rent', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'income', category: 'Rental Payments', amount: 15_000_000, status: 'Received' },
  { id: 'initial-kos001-electricity', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Listrik', amount: 800_000, status: 'Received' },
  { id: 'initial-kos001-water', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Air', amount: 300_000, status: 'Received' },
  { id: 'initial-kos001-internet', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Internet', amount: 350_000, status: 'Received' },
  { id: 'initial-kos001-cleaning', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Kebersihan', amount: 500_000, status: 'Received' },
  { id: 'initial-kos001-repairs', propertyId: 'PROP-001', period: '2026-11', date: '2026-11-30', type: 'expense', category: 'Perbaikan', amount: 400_000, status: 'Received' },
]

export function loadSpvTransactions(): SpvTransaction[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTransactions))
      return initialTransactions
    }
    const rows: unknown = JSON.parse(stored)
    return Array.isArray(rows) && rows.every(isSpvTransaction) ? rows : []
  } catch {
    return []
  }
}

export function saveSpvTransactions(rows: SpvTransaction[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(rows))
}

export function summarizeSpvTransactions(rows: SpvTransaction[], propertyId?: string, period?: string) {
  const filtered = rows.filter((row) =>
    (!propertyId || row.propertyId === propertyId) &&
    (!period || row.period === period),
  )
  const income = filtered.filter((row) => row.type === 'income' && row.status === 'Received').reduce((sum, row) => sum + row.amount, 0)
  const expenses = filtered.filter((row) => row.type === 'expense' && row.status === 'Received')
  const directExpenses = expenses.filter((row) => !['Shared', 'Maintenance Reserve', 'Management Fee'].includes(row.category)).reduce((sum, row) => sum + row.amount, 0)
  const sharedExpenses = expenses.filter((row) => row.category === 'Shared').reduce((sum, row) => sum + row.amount, 0)
  const maintenanceReserve = expenses.filter((row) => row.category === 'Maintenance Reserve').reduce((sum, row) => sum + row.amount, 0)
  const managementFee = expenses.filter((row) => row.category === 'Management Fee').reduce((sum, row) => sum + row.amount, 0)
  return { income, directExpenses, sharedExpenses, maintenanceReserve, managementFee, distributionPool: Math.max(0, income - directExpenses - sharedExpenses - maintenanceReserve - managementFee) }
}

function isSpvTransaction(row: unknown): row is SpvTransaction {
  if (!row || typeof row !== 'object') return false
  const transaction = row as Record<string, unknown>
  return typeof transaction.id === 'string' &&
    typeof transaction.propertyId === 'string' &&
    /^\d{4}-\d{2}$/.test(String(transaction.period)) &&
    /^\d{4}-\d{2}-\d{2}$/.test(String(transaction.date)) &&
    (transaction.type === 'income' || transaction.type === 'expense') &&
    typeof transaction.category === 'string' &&
    typeof transaction.amount === 'number' && Number.isFinite(transaction.amount) && transaction.amount > 0 &&
    (transaction.status === 'Received' || transaction.status === 'Pending')
}
