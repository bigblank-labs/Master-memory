import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import RevenueBarChart from '@/components/charts/RevenueBarChart'
import RevenueTrendChart from '@/components/charts/RevenueTrendChart'
import { getSheetData, getLatestMonth, getPrevMonth, filterByMonth, computeMetrics } from '@/lib/sheets'

export default async function FinancePage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const prevMonth = getPrevMonth(latestMonth)
  const currentData = filterByMonth(allData, latestMonth)
  const previousData = filterByMonth(allData, prevMonth)
  const metrics = computeMetrics(currentData, previousData)

  const totalExpenses = currentData.reduce((s, r) => s + r.expenses, 0)
  const topClient = [...currentData].sort((a, b) => (b.revenue - b.expenses) - (a.revenue - a.expenses))[0]
  const margin = metrics.totalRevenue > 0 ? Math.round((metrics.netProfit / metrics.totalRevenue) * 100) : 0

  return (
    <>
      <TopBar title="Finance" subtitle="Portfolio financial overview" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        {/* Top KPIs */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {[
            { label: 'Total revenue', value: `${(metrics.totalRevenue / 1000).toFixed(0)}K THB`, delta: `${metrics.revenueDelta > 0 ? '+' : ''}${metrics.revenueDelta}% vs last month` },
            { label: 'Total expenses', value: `${(totalExpenses / 1000).toFixed(0)}K THB` },
            { label: 'Net profit', value: `${(metrics.netProfit / 1000).toFixed(0)}K THB`, green: true, delta: `${metrics.profitDelta > 0 ? '+' : ''}${metrics.profitDelta}%` },
            { label: 'Avg margin', value: `${margin}%` },
            { label: 'Top performer', value: topClient?.client ?? '—', sub: topClient ? `${((topClient.revenue - topClient.expenses) / 1000).toFixed(0)}K profit` : '' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-5 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold tracking-tight" style={{ color: kpi.green ? 'var(--green)' : 'var(--text)' }}>{kpi.value}</div>
              {kpi.delta && <div className="text-[11px] mt-1" style={{ color: 'var(--text3)' }}>{kpi.delta}</div>}
              {kpi.sub && <div className="text-[11px] mt-1" style={{ color: 'var(--text3)' }}>{kpi.sub}</div>}
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card title="Revenue vs expenses by client">
            <RevenueBarChart data={currentData} />
          </Card>
          <Card title="Revenue trend (3 months)">
            <RevenueTrendChart data={allData} />
          </Card>
        </div>

        {/* Client P&L table */}
        <div className="rounded-xl border p-5" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="text-[13px] font-medium mb-4" style={{ color: 'var(--text)' }}>Client P&L — {latestMonth}</div>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Client', 'Revenue', 'Expenses', 'Profit', 'Margin %', 'Units', 'Rev/Unit'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase pb-2.5 pr-4" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...currentData].sort((a, b) => (b.revenue - b.expenses) - (a.revenue - a.expenses)).map((row) => {
                const profit = row.revenue - row.expenses
                const m = row.revenue > 0 ? Math.round((profit / row.revenue) * 100) : 0
                const revPerUnit = row.units > 0 ? Math.round(row.revenue / row.units / 1000) : 0
                return (
                  <tr key={row.slug} className="hover:bg-white/[0.02]">
                    <td className="py-3 pr-4 text-[13px] font-medium" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.client}</td>
                    <td className="py-3 pr-4 text-[12px] font-mono" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{(row.revenue / 1000).toFixed(0)}K</td>
                    <td className="py-3 pr-4 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{(row.expenses / 1000).toFixed(0)}K</td>
                    <td className="py-3 pr-4 text-[12px] font-mono font-medium" style={{ color: 'var(--green)', borderBottom: '1px solid var(--border)' }}>{(profit / 1000).toFixed(0)}K</td>
                    <td className="py-3 pr-4 text-[13px]" style={{ color: m >= 50 ? 'var(--green)' : m >= 40 ? 'var(--text)' : 'var(--amber)', borderBottom: '1px solid var(--border)' }}>{m}%</td>
                    <td className="py-3 pr-4 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.units}</td>
                    <td className="py-3 pr-4 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{revPerUnit}K</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
