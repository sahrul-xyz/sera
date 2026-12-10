import { properties } from '@/data/properties'
import { holdings as seedHoldings, investor, subscriptions as seedSubscriptions, wallet } from '@/data/investor'

export type InvestorPurchase = {
  id: string
  series: string
  date: string
  tokens: number
  amount: number
  payment: 'Pending' | 'Payment Confirmed' | 'Payment Failed'
  allocation: 'Allocation Pending' | 'Allocated' | 'Failed' | 'Reconciliation Required'
  tx?: string
  simulated: boolean
}

export type InvestorAccountState = {
  profile: { name: string; email: string }
  credential: string
  kycStatus: 'Not Started' | 'Pending' | 'Approved' | 'Rejected'
  walletConnected: boolean
  walletEligible: boolean
  walletAddress: string
  walletNetwork: string
  holdings: typeof seedHoldings
  history: import('@/data/investor').Subscription[]
  purchases: InvestorPurchase[]
}

type Store = { accounts: InvestorAccountState[]; activeEmail: string | null }
const STORE_KEY = 'sera-investor-accounts'
const ACTIVE_KEY = 'sera-investor-active'

function seededAccount(): InvestorAccountState {
  return {
    profile: { name: investor.name, email: investor.email },
    credential: '8605bfc2025bb1007d645e12f0f3f9f75999e7a34c2517e8292901516cc1cab5',
    kycStatus: investor.kycStatus,
    walletConnected: true,
    walletEligible: true,
    walletAddress: wallet.address,
    walletNetwork: wallet.network,
    holdings: seedHoldings.map((holding) => ({ ...holding })),
    history: seedSubscriptions.map((item) => ({ ...item })),
    purchases: [], 
  }
}

export function loadAccounts(): InvestorAccountState[] {
  try {
    const raw = localStorage.getItem(STORE_KEY)
    if (raw === null) {
      const initial = seededAccount()
      saveAccounts([initial])
      return [initial]
    }
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) && value.every(isAccount) ? value : []
  } catch {
    return []
  }
}

export function saveAccounts(accounts: InvestorAccountState[]) {
  localStorage.setItem(STORE_KEY, JSON.stringify(accounts))
}

export function getAccount(email: string) {
  return loadAccounts().find((account) => account.profile.email === email.toLowerCase()) ?? null
}

export function getActiveAccount() {
  const email = localStorage.getItem(ACTIVE_KEY)
  return email ? getAccount(email) : null
}

export function setActiveAccount(email: string | null) {
  if (email === null) localStorage.removeItem(ACTIVE_KEY)
  else localStorage.setItem(ACTIVE_KEY, email.toLowerCase())
  window.dispatchEvent(new Event('investor-account-changed'))
}

export async function registerAccount(profile: { name: string; email: string; password: string }) {
  const accounts = loadAccounts()
  const email = profile.email.trim().toLowerCase()
  if (accounts.some((account) => account.profile.email === email)) throw new Error('Email sudah terdaftar.')
  const account: InvestorAccountState = {
    profile: { name: profile.name.trim(), email },
    credential: await hashPassword(profile.password),
    kycStatus: 'Not Started',
    walletConnected: false,
    walletEligible: false,
    walletAddress: '',
    walletNetwork: '',
    holdings: [],
    history: [],
    purchases: [],
  }
  saveAccounts([...accounts, account])
  return account
}

export async function authenticate(email: string, password: string) {
  const account = getAccount(email.trim())
  return account && account.credential === await hashPassword(password) ? account : null
}

async function hashPassword(password: string) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`sera-local:${password}`))
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

export function updateAccount(email: string, patch: Partial<InvestorAccountState>) {
  const accounts = loadAccounts()
  const account = accounts.find((item) => item.profile.email === email.toLowerCase())
  if (!account) throw new Error('Akun tidak ditemukan.')
  Object.assign(account, patch)
  saveAccounts(accounts)
  return account
}

export function getRemainingSupply(series: string) {
  const property = properties.find((item) => item.series === series)
  if (!property) return 0
  const accounts = loadAccounts()
  const allocatedHoldings = accounts.flatMap((account) => account.holdings).filter((holding) => holding.series === series).reduce((sum, holding) => sum + holding.tokens, 0)
  const allocatedPurchases = accounts.flatMap((account) => account.purchases).filter((purchase) => purchase.series === series && purchase.allocation === 'Allocated').reduce((sum, purchase) => sum + purchase.tokens, 0)
  return Math.max(0, property.authorizedSupply - allocatedHoldings - allocatedPurchases)
}

export function createPurchase(email: string, series: string, tokens: number) {
  const account = getAccount(email)
  if (!account || account.kycStatus !== 'Approved' || !account.walletConnected || !account.walletEligible) throw new Error('Selesaikan persyaratan akun sebelum membeli token.')
  if (!Number.isInteger(tokens) || tokens < 1) throw new Error('Jumlah token harus bilangan bulat positif.')
  const property = properties.find((item) => item.series === series)
  if (!property) throw new Error('Properti tidak ditemukan.')
  if (tokens > getRemainingSupply(series)) throw new Error('Jumlah token melebihi sisa supply.')
  const purchase: InvestorPurchase = {
    id: `SUB-${series}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    series,
    date: new Date().toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) + ' WIB',
    tokens,
    amount: tokens * property.initialPrice,
    payment: 'Payment Confirmed',
    allocation: 'Allocated',
    simulated: true,
  }
  account.purchases.unshift(purchase)
  saveAccounts(loadAccounts().map((item) => item.profile.email === email.toLowerCase() ? account : item))
  return purchase
}

function isAccount(value: unknown): value is InvestorAccountState {
  if (!value || typeof value !== 'object') return false
  const item = value as InvestorAccountState
  return typeof item.profile?.email === 'string' && typeof item.credential === 'string' && Array.isArray(item.holdings) && Array.isArray(item.history) && Array.isArray(item.purchases)
}
