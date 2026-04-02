'use client'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { ClientRow } from '@/types'

function getColor(rating: number) {
  if (rating >= 4.7) return '#10b981'
  if (rating >= 4.5) return '#f59e0b'
  return '#ef4444'
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg px-3 py-2 text-[12px] border" style={{ background: 'var(--card2)', borderColor: 'var(--border)', color: 'var(--text)' }}>
      <div className="font-medium">{label}</div>
      <div className="mt-0.5" style={{ color: 'var(--text2)' }}>Rating: <span className="text-white font-medium">{payload[0].value}</span></div>
    </div>
  )
}

export default function ReviewScoresChart({ data }: { data: ClientRow[] }) {
  const chartData = data.map((r) => ({ name: r.client, rating: r.rating }))

  return (
    <ResponsiveContainer width="100%" minWidth={0} height={180}>
      <BarChart data={chartData} barSize={18}>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.04)" />
        <XAxis dataKey="name" tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis domain={[4, 5]} tick={{ fill: '#8892a4', fontSize: 11 }} axisLine={false} tickLine={false} tickCount={5} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
        <Bar dataKey="rating" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, i) => (
            <Cell key={i} fill={getColor(entry.rating)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
