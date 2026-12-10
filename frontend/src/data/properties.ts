import kos001 from '@/assets/kos001.jpg'
import kos002 from '@/assets/kos002.jpg'
import kos003 from '@/assets/kos003.jpg'
import kos004 from '@/assets/kos004.jpg'

export type Strategy = 'Buy-to-Rent' | 'Buy-to-Convert'
export type PropertyStatus = 'Operating' | 'Conversion Planning'

export type Property = {
  series: string
  propertyId: string
  name: string
  area: string
  strategy: Strategy
  status: PropertyStatus
  rooms: number
  roomsNote?: string
  rent: number
  rentNote?: string
  occupancy: number
  occupancyNote?: string
  initialPrice: number
  authorizedSupply: number
  fundingTarget: number
  description: string
  image: string
}

// Data properti dari PRD SERA v0.7.
export const properties: Property[] = [
  {
    series: 'KOS001',
    propertyId: 'PROP-001',
    name: 'Kos Jakarta Selatan',
    area: 'Jakarta Selatan',
    strategy: 'Buy-to-Rent',
    status: 'Operating',
    rooms: 20,
    rent: 1_400_000,
    occupancy: 85,
    initialPrice: 120_000,
    authorizedSupply: 10_000,
    fundingTarget: 1_200_000_000,
    description:
      'Kos tiga lantai yang sudah beroperasi di kawasan hunian Jakarta Selatan, dekat area perkantoran dan kampus. Seluruh kamar dilengkapi perabot dasar, kamar mandi dalam, dan pendingin ruangan.',
    image: kos001,
  },
  {
    series: 'KOS002',
    propertyId: 'PROP-002',
    name: 'Kos Jakarta Utara',
    area: 'Jakarta Utara',
    strategy: 'Buy-to-Rent',
    status: 'Operating',
    rooms: 18,
    rent: 1_300_000,
    occupancy: 82,
    initialPrice: 110_000,
    authorizedSupply: 8_000,
    fundingTarget: 880_000_000,
    description:
      'Kos dua lantai yang sudah beroperasi di Jakarta Utara dengan akses mudah ke kawasan industri dan pelabuhan. Ditujukan untuk pekerja yang membutuhkan hunian dekat tempat kerja.',
    image: kos002,
  },
  {
    series: 'KOS003',
    propertyId: 'PROP-003',
    name: 'Kos Jakarta Pusat',
    area: 'Jakarta Pusat',
    strategy: 'Buy-to-Rent',
    status: 'Operating',
    rooms: 16,
    rent: 1_500_000,
    occupancy: 88,
    initialPrice: 125_000,
    authorizedSupply: 9_000,
    fundingTarget: 1_125_000_000,
    description:
      'Kos empat lantai di lahan perkotaan Jakarta Pusat. Lokasinya strategis untuk profesional muda yang bekerja di pusat kota, dengan kamar yang ringkas dan tertata.',
    image: kos003,
  },
  {
    series: 'KOS004',
    propertyId: 'PROP-004',
    name: 'Rumah Konversi Jakarta Timur',
    area: 'Jakarta Timur',
    strategy: 'Buy-to-Convert',
    status: 'Conversion Planning',
    rooms: 16,
    roomsNote: 'rencana',
    rent: 1_200_000,
    rentNote: 'setelah beroperasi',
    occupancy: 80,
    occupancyNote: 'setelah stabilisasi',
    initialPrice: 100_000,
    authorizedSupply: 8_000,
    fundingTarget: 800_000_000,
    description:
      'Rumah tinggal di Jakarta Timur yang direncanakan untuk dikonversi menjadi 16 kamar kos. Properti saat ini dalam tahap Conversion Planning dan belum beroperasi.',
    image: kos004,
  },
]

export const areas = ['Jakarta Selatan', 'Jakarta Utara', 'Jakarta Pusat', 'Jakarta Timur']

export function rupiah(value: number) {
  return `Rp${value.toLocaleString('id-ID')}`
}

export function getProperty(series: string | undefined) {
  return properties.find((p) => p.series.toLowerCase() === series?.toLowerCase())
}

export function shortRupiah(value: number) {
  if (value >= 1_000_000_000) return `Rp${(value / 1_000_000_000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`
  if (value >= 1_000_000) return `Rp${(value / 1_000_000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`
  return rupiah(value)
}
