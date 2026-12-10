import type { PropertyStatus, Strategy } from './properties'

export type Filters = {
  area: string
  status: PropertyStatus | 'all'
  strategy: Strategy | 'all'
}

export const emptyFilters: Filters = { area: 'all', status: 'all', strategy: 'all' }

export function toSearchParams(f: Filters) {
  const params = new URLSearchParams()
  if (f.area !== 'all') params.set('wilayah', f.area)
  if (f.strategy !== 'all') params.set('strategi', f.strategy)
  if (f.status !== 'all') params.set('status', f.status)
  const q = params.toString()
  return q ? `?${q}` : ''
}

export function fromSearchParams(params: URLSearchParams): Filters {
  return {
    area: params.get('wilayah') ?? 'all',
    strategy: (params.get('strategi') as Filters['strategy']) ?? 'all',
    status: (params.get('status') as Filters['status']) ?? 'all',
  }
}
