import TopBar from '@/components/layout/TopBar'
import MetricCard from '@/components/ui/MetricCard'
import Card from '@/components/ui/Card'
import ClientTable from '@/components/ui/ClientTable'
import ActionItemRow from '@/components/ui/ActionDot'
import RevenueBarChart from '@/components/charts/RevenueBarChart'
import OccupancyBars from '@/components/charts/OccupancyBars'
import RevenueTrendChart from '@/components/charts/RevenueTrendChart'
import ReviewScoresChart from '@/components/charts/ReviewScoresChart'
import ListingHealthDonut from '@/components/charts/ListingHealthDonut'
import { getSheetData, getLatestMonth, getPrevMonth, filterByMonth, computeMetrics } from '@/lib/sheets'
import { ACTION_ITEMS, DIGITAL_PIPELINE } from '@/data/sample'

function fmtK(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(0)}K THB` : `${n} THB`
}

export default async function DashboardPage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const prevMonth = getPrevMonth(latestMonth)
  const currentData = filterByMonth(allData, latestMonth)
  const previousData = filterByMonth(allData, prevMonth)
  const metrics = computeMetrics(currentData, previousData)

  const METRIC_CARDS = [
    {
      icon: '💰', label: 'Total revenue', iconBg: 'rgba(79,142,247,0.15)', accentColor: 'var(--accent)',
      value: fmtK(metrics.totalRevenue), delta: metrics.revenueDelta,
    },
    {
      icon: '📈', label: 'Net profit', iconBg: 'rgba(16,185,129,0.15)', accentColor: 'var(--green)',
      value: fmtK(metrics.netProfit), delta: metrics.profitDelta,
    },
    {
      icon: '🏠', label: 'Avg occupancy', iconBg: 'rgba(245,158,11,0.15)', accentColor: 'var(--amber)',
      value: `${metrics.avgOccupancy}%`,
      delta: metrics.occupancyDelta === 0 ? 'Target: 80%' : metrics.occupancyDelta,
    },
    {
      icon: '⭐', label: 'Avg rating', iconBg: 'rgba(167,139,250,0.15)', accentColor: '#a78bfa',
      value: String(metrics.avgRating),
      delta: metrics.ratingDelta === 0 ? 'No change' : metrics.ratingDelta,
    },
    {
      icon: '🔑', label: 'Active units', iconBg: 'rgba(6,182,212,0.15)', accentColor: '#06b6d4',
      value: `${metrics.activeUnits} units`,
      delta: metrics.unitsDelta > 0 ? `↑ +${metrics.unitsDelta} onboarding` : 'Stable',
    },
  ]

  return (
    <>
      <TopBar />
      <div className="flex-1 overflow-y-auto px-7 py-6">

        {/* Filter pills */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {['All clients', 'This month', 'Last month'].map((label, i) => (
            <button key={label} className={`text-[12px] px-3.5 py-1.5 rounded-full border transition-colors ${i === 0 ? 'text-blue-400 border-blue-500/30 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'}`} style={{ color: i === 0 ? undefined : 'var(--text2)' }}>
              {label}
            </button>
          ))}
          <button className="ml-auto text-[12px] px-3.5 py-1.5 rounded-full border transition-colors flex items-center gap-1.5 hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export
          </button>
        </div>

        {/* Metric cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {METRIC_CARDS.map((card) => (
            <MetricCard key={card.label} {...card} />
          ))}
        </div>

        {/* Rev vs Exp chart + Occupancy bars */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-2">
            <Card title="Revenue vs expenses by client" action={<span className="text-[11px] px-2 py-0.5 rounded" style={{ background: 'var(--navy3)', color: 'var(--text2)' }}>April 2026</span>}>
              <RevenueBarChart data={currentData} />
            </Card>
          </div>
          <div>
            <Card title="Occupancy % by client">
              <OccupancyBars data={currentData} />
            </Card>
          </div>
        </div>

        {/* Client table */}
        <div className="rounded-xl border p-5 mb-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>
              Client overview — April 2026
            </span>
            <button className="flex items-center gap-1.5 text-[12px] px-2.5 py-1.5 rounded-lg border transition-colors hover:bg-white/5" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text2)' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filter
            </button>
          </div>
          <div className="overflow-x-auto">
            <ClientTable data={currentData} />
          </div>
        </div>

        {/* Bottom three-column row */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card title="Revenue trend" action={<span className="text-[11px]" style={{ color: 'var(--text2)' }}>3-month</span>}>
            <RevenueTrendChart data={allData} />
          </Card>
          <Card title="Review scores">
            <div className="flex items-center gap-3 mb-3 text-[11px]">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> ≥4.7</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> ≥4.5</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Below</span>
            </div>
            <ReviewScoresChart data={currentData} />
          </Card>
          <Card title="Action items" action={<span className="text-[11px] px-2 py-0.5 rounded-full border border-red-500/20 bg-red-500/10 text-red-400">{ACTION_ITEMS.length} open</span>}>
            {ACTION_ITEMS.map((item) => (
              <ActionItemRow key={item.id} priority={item.priority} text={item.text} meta={item.meta} />
            ))}
          </Card>
        </div>

        {/* Listing health + digital pipeline */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card title="Listing health">
            <ListingHealthDonut data={currentData} />
          </Card>
          <Card title="Digital pipeline">
            {DIGITAL_PIPELINE.map((item) => (
              <ActionItemRow key={item.id} priority={item.priority} text={item.text} meta={item.meta} />
            ))}
          </Card>
        </div>

      </div>
    </>
  )
}
