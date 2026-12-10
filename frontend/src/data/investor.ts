export type Tone = 'success' | 'warning' | 'danger' | 'neutral' | 'info'

export const investor = {
  name: 'Rina Pratama',
  email: 'rina.pratama@email.com',
  phone: '+62 812 3456 7890',
  joined: '3 Mei 2026',
  kycStatus: 'Approved' as const,
}

export const wallet = {
  address: '0x306d4A9e1B27c58F0d3E6b91aC2f7E8d5B0cee67',
  short: '0x306d…ee67',
  network: 'EVM Network',
}

export type Holding = {
  series: string
  tokens: number
  eligibleSupply: number
  allocatedAt: string
}

export const holdings: Holding[] = [
  { series: 'KOS001', tokens: 1_000, eligibleSupply: 10_000, allocatedAt: '20 Mei 2026' },
  { series: 'KOS002', tokens: 800, eligibleSupply: 8_000, allocatedAt: '22 Mei 2026' },
  { series: 'KOS003', tokens: 900, eligibleSupply: 9_000, allocatedAt: '27 Mei 2026' },
]

export type PaymentStatus = 'Pending' | 'Payment Confirmed' | 'Payment Failed'
export type AllocationStatus = 'Allocation Pending' | 'Allocated' | 'Failed' | 'Reconciliation Required'

export type Subscription = {
  id: string
  series: string
  date: string
  tokens: number
  amount: number
  payment: PaymentStatus
  allocation: AllocationStatus
  tx?: string
}

export const subscriptions: Subscription[] = [
  {
    id: 'SUB-KOS004-0012',
    series: 'KOS004',
    date: '7 Des 2026, 14.20 WIB',
    tokens: 200,
    amount: 20_000_000,
    payment: 'Pending',
    allocation: 'Allocation Pending',
  },
  {
    id: 'SUB-KOS003-0031',
    series: 'KOS003',
    date: '18 Nov 2026, 09.05 WIB',
    tokens: 100,
    amount: 12_500_000,
    payment: 'Payment Confirmed',
    allocation: 'Reconciliation Required',
    tx: '0x5be1…09af',
  },
  {
    id: 'SUB-KOS001-0027',
    series: 'KOS001',
    date: '2 Okt 2026, 16.42 WIB',
    tokens: 50,
    amount: 6_000_000,
    payment: 'Payment Failed',
    allocation: 'Failed',
  },
  {
    id: 'SUB-KOS003-0002',
    series: 'KOS003',
    date: '25 Mei 2026, 10.12 WIB',
    tokens: 900,
    amount: 112_500_000,
    payment: 'Payment Confirmed',
    allocation: 'Allocated',
    tx: '0xa41c…7d3e',
  },
  {
    id: 'SUB-KOS002-0003',
    series: 'KOS002',
    date: '20 Mei 2026, 13.30 WIB',
    tokens: 800,
    amount: 88_000_000,
    payment: 'Payment Confirmed',
    allocation: 'Allocated',
    tx: '0x92d0…b18c',
  },
  {
    id: 'SUB-KOS001-0001',
    series: 'KOS001',
    date: '14 Mei 2026, 08.55 WIB',
    tokens: 1_000,
    amount: 120_000_000,
    payment: 'Payment Confirmed',
    allocation: 'Allocated',
    tx: '0x8f2a…c41d',
  },
]

export type DistributionStatus = 'Paid' | 'Approved' | 'Calculated'

export type Distribution = {
  period: string
  series: string
  recordDate: string
  pool: number
  eligibleSupply: number
  tokens: number
  amount: number
  status: DistributionStatus
}

export const distributions: Distribution[] = [
  { period: 'Q3 2026', series: 'KOS001', recordDate: '30 Sep 2026', pool: 42_840_000, eligibleSupply: 10_000, tokens: 1_000, amount: 4_284_000, status: 'Approved' },
  { period: 'Q3 2026', series: 'KOS002', recordDate: '30 Sep 2026', pool: 34_538_400, eligibleSupply: 8_000, tokens: 800, amount: 3_453_840, status: 'Approved' },
  { period: 'Q3 2026', series: 'KOS003', recordDate: '30 Sep 2026', pool: 38_016_000, eligibleSupply: 9_000, tokens: 900, amount: 3_801_600, status: 'Calculated' },
  { period: 'Q2 2026', series: 'KOS001', recordDate: '30 Jun 2026', pool: 40_698_000, eligibleSupply: 10_000, tokens: 1_000, amount: 4_069_800, status: 'Paid' },
  { period: 'Q2 2026', series: 'KOS002', recordDate: '30 Jun 2026', pool: 32_811_480, eligibleSupply: 8_000, tokens: 800, amount: 3_281_148, status: 'Paid' },
  { period: 'Q2 2026', series: 'KOS003', recordDate: '30 Jun 2026', pool: 36_115_200, eligibleSupply: 9_000, tokens: 900, amount: 3_611_520, status: 'Paid' },
]

export const statusTone: Record<string, Tone> = {
  Approved: 'success',
  Allocated: 'success',
  'Payment Confirmed': 'success',
  Paid: 'success',
  Connected: 'success',
  Operating: 'success',
  Pending: 'warning',
  'Allocation Pending': 'warning',
  Calculated: 'info',
  'Conversion Planning': 'warning',
  'Not Started': 'neutral',
  'Not Connected': 'neutral',
  Rejected: 'danger',
  Failed: 'danger',
  'Payment Failed': 'danger',
  Ineligible: 'danger',
  'Reconciliation Required': 'danger',
}
