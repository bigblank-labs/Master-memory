import DashboardClient from '@/components/DashboardClient'
import { getSheetData, getLatestMonth, getPrevMonth, filterByMonth, computeMetrics } from '@/lib/sheets'

export default async function DashboardPage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const prevMonth = getPrevMonth(latestMonth)
  const currentData = filterByMonth(allData, latestMonth)
  const previousData = filterByMonth(allData, prevMonth)
  const metrics = computeMetrics(currentData, previousData)

  return <DashboardClient metrics={metrics} />
}
