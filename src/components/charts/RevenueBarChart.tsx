'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { ClientRow } from '@/types'

interface Props { data: ClientRow[] }

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg px-3 py-2 text-[12px] border" style={{ background: 'var(--card2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
      <div className="font-medium mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span style={{ color: 'var(--text2)' }}>{p.name}:</span>
          <span className="font-medium">{(p.value / 1000).toFixed(0)}K THB</span>
        </div>
      ))}
    </div>
  )
}

export default function RevenueBarChart({ data }: Props) {
  const chartData = data.map((r) => ({
    name: r.client,
    Revenue: r.revenue,
    Expenses: r.expenses,
    Profit: r.revenue - r.expenses,
  }))

  return (
    <ResponsiveContainer width="100%" height={220} minWidth={0}>
      <BarChart data={chartData} barSize={12} barGap={3}>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="name" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
        <Bar dataKey="Revenue" fill="#4f8ef7" radius={[3, 3, 0, 0]} />
        <Bar dataKey="Expenses" fill="rgba(79,142,247,0.3)" radius={[3, 3, 0, 0]} />
        <Bar dataKey="Profit" fill="#10b981" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
