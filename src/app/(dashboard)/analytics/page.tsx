import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import RevenueTrendChart from '@/components/charts/RevenueTrendChart'
import ReviewScoresChart from '@/components/charts/ReviewScoresChart'
import RevenueBarChart from '@/components/charts/RevenueBarChart'
import OccupancyBars from '@/components/charts/OccupancyBars'
import { getSheetData, getLatestMonth, filterByMonth } from '@/lib/sheets'

export default async function AnalyticsPage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const currentData = filterByMonth(allData, latestMonth)

  const totalRevenue = currentData.reduce((s, r) => s + r.revenue, 0)
  const totalProfit = currentData.reduce((s, r) => s + (r.revenue - r.expenses), 0)
  const avgOcc = Math.round(currentData.reduce((s, r) => s + r.occupancy, 0) / currentData.length)

  return (
    <>
      <TopBar title="Analytics" subtitle="Portfolio performance overview" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total portfolio revenue', value: `${(totalRevenue / 1000).toFixed(0)}K THB` },
            { label: 'Total portfolio profit', value: `${(totalProfit / 1000).toFixed(0)}K THB`, green: true },
            { label: 'Avg portfolio occupancy', value: `${avgOcc}%` },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-5 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[28px] font-semibold tracking-tight" style={{ color: kpi.green ? 'var(--green)' : 'var(--text)' }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card title="Revenue trend (3 months)">
            <RevenueTrendChart data={allData} />
          </Card>
          <Card title="Revenue vs expenses by client">
            <RevenueBarChart data={currentData} />
          </Card>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card title="Occupancy % by client">
            <OccupancyBars data={currentData} />
          </Card>
          <Card title="Review scores by client">
            <ReviewScoresChart data={currentData} />
          </Card>
        </div>
      </div>
    </>
  )
}
