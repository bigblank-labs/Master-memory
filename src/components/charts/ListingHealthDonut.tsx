'use client'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { ClientRow } from '@/types'

export default function ListingHealthDonut({ data }: { data: ClientRow[] }) {
  const onTrack = data.filter((r) => r.status === 'On Track').length
  const monitor = data.filter((r) => ['Monitor', 'Scaling', 'Pending', 'New'].includes(r.status)).length
  const atRisk = data.filter((r) => r.status === 'At Risk').length
  const total = data.length

  const chartData = [
    { name: 'On Track', value: onTrack, color: '#10b981' },
    { name: 'Monitor', value: monitor, color: '#f59e0b' },
    { name: 'At Risk', value: atRisk, color: '#ef4444' },
  ]

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-36 h-36 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={chartData} cx="50%" cy="50%" innerRadius={48} outerRadius={68} dataKey="value" strokeWidth={0}>
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                return (
                  <div className="rounded-lg px-2.5 py-1.5 text-[12px] border" style={{ background: 'var(--card2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                    {payload[0].name}: {payload[0].value}
                  </div>
                )
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-[22px] font-semibold" style={{ color: 'var(--text)' }}>{total}</span>
          <span className="text-[11px]" style={{ color: 'var(--text2)' }}>Units</span>
        </div>
      </div>
      <div className="flex-1">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center justify-between py-2.5 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--text2)' }}>
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
              {item.name}
            </div>
            <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
