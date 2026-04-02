import { ClientRow } from '@/types'
import { SAMPLE_DATA } from '@/data/sample'

const SHEET_ID = process.env.NEXT_PUBLIC_SHEET_ID
const API_KEY = process.env.GOOGLE_API_KEY
const RANGE = 'Sheet1!A2:K'

export async function getSheetData(): Promise<ClientRow[]> {
  // If no Google Sheets credentials, return sample data
  if (!SHEET_ID || !API_KEY) {
    return SAMPLE_DATA
  }

  try {
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`
    const res = await fetch(url, {
      next: { revalidate: 300 }, // 5 min cache
    })

    if (!res.ok) {
      console.warn('Google Sheets fetch failed, using sample data')
      return SAMPLE_DATA
    }

    const json = await res.json()
    const rows: string[][] = json.values ?? []

    return rows.map((row) => ({
      client: row[0] ?? '',
      slug: (row[0] ?? '').toLowerCase().replace(/\s+/g, '-'),
      month: row[1] ?? '',
      revenue: parseFloat(row[2]) || 0,
      expenses: parseFloat(row[3]) || 0,
      units: parseInt(row[4]) || 0,
      occupancy: parseFloat(row[5]) || 0,
      rating: parseFloat(row[6]) || 0,
      goal: row[7] ?? '',
      status: (row[8] as ClientRow['status']) ?? 'Pending',
      notes: row[9] ?? '',
      actions: row[10] ?? '',
    }))
  } catch (err) {
    console.warn('Sheets error, using sample data:', err)
    return SAMPLE_DATA
  }
}

export function getLatestMonth(data: ClientRow[]): string {
  const months = [...new Set(data.map((r) => r.month))].sort().reverse()
  return months[0] ?? ''
}

export function getPrevMonth(current: string): string {
  const [year, month] = current.split('-').map(Number)
  const d = new Date(year, month - 2, 1)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export function filterByMonth(data: ClientRow[], month: string): ClientRow[] {
  return data.filter((r) => r.month === month)
}

export function computeMetrics(current: ClientRow[], previous: ClientRow[]) {
  const sum = (arr: ClientRow[], key: keyof ClientRow) =>
    arr.reduce((acc, r) => acc + (Number(r[key]) || 0), 0)
  const avg = (arr: ClientRow[], key: keyof ClientRow) =>
    arr.length ? sum(arr, key) / arr.length : 0
  const delta = (cur: number, prev: number) =>
    prev === 0 ? 0 : Math.round(((cur - prev) / prev) * 100)

  const totalRevenue = sum(current, 'revenue')
  const prevRevenue = sum(previous, 'revenue')
  const netProfit = totalRevenue - sum(current, 'expenses')
  const prevProfit = prevRevenue - sum(previous, 'expenses')
  const avgOcc = Math.round(avg(current, 'occupancy'))
  const prevOcc = Math.round(avg(previous, 'occupancy'))
  const avgRating = Math.round(avg(current, 'rating') * 10) / 10
  const prevRating = Math.round(avg(previous, 'rating') * 10) / 10
  const activeUnits = sum(current, 'units')
  const prevUnits = sum(previous, 'units')

  return {
    totalRevenue,
    netProfit,
    avgOccupancy: avgOcc,
    avgRating,
    activeUnits,
    revenueDelta: delta(totalRevenue, prevRevenue),
    profitDelta: delta(netProfit, prevProfit),
    occupancyDelta: avgOcc - prevOcc,
    ratingDelta: Math.round((avgRating - prevRating) * 10) / 10,
    unitsDelta: activeUnits - prevUnits,
  }
}
