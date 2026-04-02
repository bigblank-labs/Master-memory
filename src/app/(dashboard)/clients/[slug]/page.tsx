import { notFound } from 'next/navigation'
import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import ActionItemRow from '@/components/ui/ActionDot'
import RevenueTrendChart from '@/components/charts/RevenueTrendChart'
import ReviewScoresChart from '@/components/charts/ReviewScoresChart'
import { getSheetData } from '@/lib/sheets'
import { ACTION_ITEMS } from '@/data/sample'

export async function generateStaticParams() {
  const data = await getSheetData()
  const slugs = [...new Set(data.map((r) => r.slug))]
  return slugs.map((slug) => ({ slug }))
}

export default async function ClientPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const allData = await getSheetData()
  const clientRows = allData.filter((r) => r.slug === slug)
  if (!clientRows.length) notFound()

  const latest = clientRows.sort((a, b) => b.month.localeCompare(a.month))[0]
  const profit = latest.revenue - latest.expenses
  const margin = latest.revenue > 0 ? Math.round((profit / latest.revenue) * 100) : 0
  const clientActions = ACTION_ITEMS.filter((a) =>
    !a.client || a.client === 'All' || a.client?.includes(latest.client)
  )

  return (
    <>
      <TopBar title={latest.client} subtitle={`${latest.units} unit${latest.units !== 1 ? 's' : ''} · Last updated ${latest.month}`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">

        {/* Header KPI strip */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {[
            { label: 'Revenue', value: `${(latest.revenue / 1000).toFixed(0)}K THB` },
            { label: 'Expenses', value: `${(latest.expenses / 1000).toFixed(0)}K THB` },
            { label: 'Profit', value: `${(profit / 1000).toFixed(0)}K THB`, green: true },
            { label: 'Margin', value: `${margin}%` },
            { label: 'Occupancy', value: `${latest.occupancy}%` },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-4 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[11px] mb-1" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[22px] font-semibold tracking-tight" style={{ color: kpi.green ? 'var(--green)' : 'var(--text)' }}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Info + Status */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="col-span-2">
            <Card title="Monthly trend">
              <RevenueTrendChart data={clientRows} />
            </Card>
          </div>
          <div>
            <Card title="Client overview">
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[12px]" style={{ color: 'var(--text2)' }}>Status</span>
                  <StatusBadge status={latest.status} />
                </div>
                <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[12px]" style={{ color: 'var(--text2)' }}>Rating</span>
                  <div className="flex items-center gap-1">
                    <span className="text-amber-400 text-[12px]">{'★'.repeat(Math.round(latest.rating))}{'☆'.repeat(5 - Math.round(latest.rating))}</span>
                    <span className="text-[12px]" style={{ color: 'var(--text)' }}>{latest.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[12px]" style={{ color: 'var(--text2)' }}>Goal</span>
                  <span className="text-[12px] font-mono" style={{ color: 'var(--text)' }}>{latest.goal}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[12px]" style={{ color: 'var(--text2)' }}>Units</span>
                  <span className="text-[12px]" style={{ color: 'var(--text)' }}>{latest.units}</span>
                </div>
                <div className="py-2">
                  <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Occupancy</div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--navy3)' }}>
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${latest.occupancy}%` }} />
                    </div>
                    <span className="text-[12px] font-mono" style={{ color: 'var(--text)' }}>{latest.occupancy}%</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Notes + Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card title="Notes">
            {latest.notes ? (
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text2)' }}>{latest.notes}</p>
            ) : (
              <p className="text-[13px]" style={{ color: 'var(--text3)' }}>No notes for this period.</p>
            )}
          </Card>
          <Card title="Action items" action={<span className="text-[11px] px-2 py-0.5 rounded-full border border-amber-500/20 bg-amber-500/10 text-amber-400">{clientActions.length} items</span>}>
            {clientActions.length > 0 ? (
              clientActions.map((item) => (
                <ActionItemRow key={item.id} priority={item.priority} text={item.text} meta={item.meta} />
              ))
            ) : (
              <p className="text-[13px]" style={{ color: 'var(--text3)' }}>No open action items.</p>
            )}
          </Card>
        </div>

        {/* Review scores */}
        <Card title="Review score history">
          <ReviewScoresChart data={clientRows} />
        </Card>

      </div>
    </>
  )
}
