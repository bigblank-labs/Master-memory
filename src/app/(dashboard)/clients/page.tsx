import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import StatusBadge from '@/components/ui/StatusBadge'
import Link from 'next/link'
import { getSheetData, getLatestMonth, filterByMonth } from '@/lib/sheets'

export default async function ClientsPage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const currentData = filterByMonth(allData, latestMonth)

  return (
    <>
      <TopBar title="Clients" subtitle={`${currentData.length} active clients · ${latestMonth}`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="grid grid-cols-3 gap-4">
          {currentData.map((client) => {
            const profit = client.revenue - client.expenses
            const margin = client.revenue > 0 ? Math.round((profit / client.revenue) * 100) : 0
            return (
              <Link key={client.slug} href={`/clients/${client.slug}`}>
                <div className="rounded-xl p-5 border hover:border-blue-500/30 transition-all cursor-pointer group" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="font-medium text-[15px] group-hover:text-blue-400 transition-colors" style={{ color: 'var(--text)' }}>{client.client}</div>
                      <div className="text-[12px] mt-0.5" style={{ color: 'var(--text2)' }}>{client.units} unit{client.units !== 1 ? 's' : ''}</div>
                    </div>
                    <StatusBadge status={client.status} />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: 'Revenue', value: `${(client.revenue / 1000).toFixed(0)}K` },
                      { label: 'Profit', value: `${(profit / 1000).toFixed(0)}K`, green: true },
                      { label: 'Occ.', value: `${client.occupancy}%` },
                    ].map((kpi) => (
                      <div key={kpi.label}>
                        <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: 'var(--text3)' }}>{kpi.label}</div>
                        <div className="text-[14px] font-medium font-mono" style={{ color: kpi.green ? 'var(--green)' : 'var(--text)' }}>{kpi.value}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'var(--navy3)' }}>
                      <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${client.occupancy}%` }} />
                    </div>
                    <div className="flex items-center gap-0.5">
                      <span className="text-amber-400 text-[11px]">{'★'.repeat(Math.round(client.rating))}</span>
                      <span className="text-[11px] ml-1" style={{ color: 'var(--text2)' }}>{client.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </>
  )
}
