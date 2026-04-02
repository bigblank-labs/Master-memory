import { ClientRow } from '@/types'

const COLORS = ['#4f8ef7', '#10b981', '#a78bfa', '#f59e0b', '#ec4899', '#ef4444', '#06b6d4', '#84cc16', '#f97316', '#8b5cf6', '#14b8a6', '#fb923c']

export default function OccupancyBars({ data }: { data: ClientRow[] }) {
  return (
    <div className="flex flex-col gap-3">
      {data.map((row, i) => (
        <div key={row.slug} className="flex items-center gap-2.5">
          <span className="text-[12px] w-14 flex-shrink-0 truncate" style={{ color: 'var(--text2)' }}>
            {row.client}
          </span>
          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--navy3)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${row.occupancy}%`, background: COLORS[i % COLORS.length] }}
            />
          </div>
          <span className="text-[12px] w-8 text-right flex-shrink-0 font-mono" style={{ color: 'var(--text)', fontFamily: 'var(--font-dm-mono)' }}>
            {row.occupancy}%
          </span>
        </div>
      ))}
    </div>
  )
}
