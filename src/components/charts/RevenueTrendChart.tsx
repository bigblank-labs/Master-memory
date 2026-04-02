'use client'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { ClientRow } from '@/types'

const LINE_COLORS = ['#4f8ef7', '#10b981', '#a78bfa', '#f59e0b', '#ec4899', '#ef4444', '#06b6d4', '#84cc16', '#f97316', '#8b5cf6', '#14b8a6', '#fb923c']

const MONTH_LABELS: Record<string, string> = {
  '2026-02': 'Feb',
  '2026-03': 'Mar',
  '2026-04': 'Apr',
}

interface Props { data: ClientRow[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg px-3 py-2 text-[12px] border" style={{ background: 'var(--card2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
      <div className="font-medium mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: 'var(--text2)' }}>{p.name}:</span>
          <span className="font-medium">{(p.value / 1000).toFixed(0)}K</span>
        </div>
      ))}
    </div>
  )
}

export default function RevenueTrendChart({ data }: Props) {
  const months = [...new Set(data.map((r) => r.month))].sort()
  const clients = [...new Set(data.map((r) => r.client))]

  const chartData = months.map((month) => {
    const row: Record<string, string | number> = { month: MONTH_LABELS[month] ?? month }
    clients.forEach((client) => {
      const match = data.find((r) => r.month === month && r.client === client)
      if (match) row[client] = match.revenue
    })
    return row
  })

  return (
    <ResponsiveContainer width="100%" minWidth={0} height={180}>
      <LineChart data={chartData}>
        <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis dataKey="month" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
        <Tooltip content={<CustomTooltip />} />
        {clients.map((client, i) => (
          <Line
            key={client}
            type="monotone"
            dataKey={client}
            stroke={LINE_COLORS[i % LINE_COLORS.length]}
            strokeWidth={2}
            dot={{ r: 3, fill: LINE_COLORS[i % LINE_COLORS.length] }}
            activeDot={{ r: 5 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
