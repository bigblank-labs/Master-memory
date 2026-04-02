export type ClientStatus = 'On Track' | 'Monitor' | 'Scaling' | 'At Risk' | 'Pending' | 'New'

export interface ClientRow {
  client: string
  slug: string
  month: string
  revenue: number
  expenses: number
  units: number
  occupancy: number
  rating: number
  goal: string
  status: ClientStatus
  notes: string
  actions: string
}

export interface MetricSummary {
  totalRevenue: number
  netProfit: number
  avgOccupancy: number
  avgRating: number
  activeUnits: number
  revenueDelta: number
  profitDelta: number
  occupancyDelta: number
  ratingDelta: number
  unitsDelta: number
}

export interface ActionItem {
  id: string
  priority: 'red' | 'amber' | 'green' | 'grey'
  text: string
  meta: string
  client?: string
}
