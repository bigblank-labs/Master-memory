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

export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low'
export type TaskStatus = 'todo' | 'in-progress' | 'done' | 'blocked'

export interface Task {
  id: string
  title: string
  description: string
  priority: TaskPriority
  status: TaskStatus
  deadline: string // ISO date
  assignee: string
  client?: string
  createdAt: string
  updatedAt: string
}

export interface Listing {
  id: string
  name: string
  client: string
  platform: 'airbnb' | 'booking' | 'other'
  icalUrl: string
  location: string
  units: number
  status: 'active' | 'inactive' | 'pending'
}

export interface LeadEntry {
  id: string
  name: string
  source: string
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost'
  value: number
  notes: string
  createdAt: string
  updatedAt: string
}
