import TopBar from '@/components/layout/TopBar'
import StatusBadge from '@/components/ui/StatusBadge'
import Link from 'next/link'
import { getSheetData, getLatestMonth, filterByMonth } from '@/lib/sheets'

export default async function ListingsPage() {
  const allData = await getSheetData()
  const latestMonth = getLatestMonth(allData)
  const currentData = filterByMonth(allData, latestMonth)

  return (
    <>
      <TopBar title="Listings" subtitle={`${currentData.reduce((s, r) => s + r.units, 0)} total units across ${currentData.length} clients`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="rounded-xl border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="p-5 border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>All listings — {latestMonth}</div>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {currentData.map((row) => (
              <div key={row.slug} className="px-5 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-base" style={{ background: 'var(--navy3)' }}>🏠</div>
                  <div>
                    <Link href={`/clients/${row.slug}`} className="font-medium text-[14px] hover:text-blue-400 transition-colors" style={{ color: 'var(--text)' }}>
                      {row.client}
                    </Link>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--text2)' }}>{row.units} unit{row.units !== 1 ? 's' : ''} · Occ: {row.occupancy}% · ★ {row.rating}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-[13px] font-mono font-medium" style={{ color: 'var(--text)' }}>{(row.revenue / 1000).toFixed(0)}K THB</div>
                    <div className="text-[11px]" style={{ color: 'var(--text2)' }}>revenue</div>
                  </div>
                  <StatusBadge status={row.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
