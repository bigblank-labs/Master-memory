'use client'
import Link from 'next/link'
import { useState } from 'react'
import { ClientRow } from '@/types'
import StatusBadge from './StatusBadge'

export default function ClientTable({ data }: { data: ClientRow[] }) {
  const [sortKey, setSortKey] = useState<keyof ClientRow>('revenue')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')

  const sorted = [...data].sort((a, b) => {
    const av = a[sortKey] as number
    const bv = b[sortKey] as number
    return sortDir === 'desc' ? bv - av : av - bv
  })

  const handleSort = (key: keyof ClientRow) => {
    if (key === sortKey) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('desc') }
  }

  const Th = ({ label, field }: { label: string; field?: keyof ClientRow }) => (
    <th
      className="text-left text-[11px] font-medium tracking-widest uppercase pb-2.5 pr-3 cursor-pointer select-none"
      style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}
      onClick={() => field && handleSort(field)}
    >
      {label}
      {field && sortKey === field && (
        <span className="ml-1 opacity-60">{sortDir === 'desc' ? '↓' : '↑'}</span>
      )}
    </th>
  )

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          <Th label="#" />
          <Th label="Client" />
          <Th label="Units" field="units" />
          <Th label="Revenue" field="revenue" />
          <Th label="Expenses" field="expenses" />
          <Th label="Profit" />
          <Th label="Margin %" />
          <Th label="Occ %" field="occupancy" />
          <Th label="Rating" field="rating" />
          <Th label="Goal" />
          <Th label="Status" />
        </tr>
      </thead>
      <tbody>
        {sorted.map((row, i) => {
          const profit = row.revenue - row.expenses
          const margin = row.revenue > 0 ? Math.round((profit / row.revenue) * 100) : 0
          const stars = Math.round(row.rating)
          return (
            <tr key={row.slug} className="group hover:bg-white/[0.02] transition-colors">
              <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>
                {String(i + 1).padStart(2, '0')}
              </td>
              <td className="py-3 pr-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <Link href={`/clients/${row.slug}`} className="font-medium hover:text-blue-400 transition-colors text-[13px]" style={{ color: 'var(--text)' }}>
                  {row.client}
                </Link>
              </td>
              <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.units}</td>
              <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                {(row.revenue / 1000).toFixed(0)}K
              </td>
              <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>
                {(row.expenses / 1000).toFixed(0)}K
              </td>
              <td className="py-3 pr-3 text-[12px] font-mono font-medium" style={{ color: 'var(--green)', borderBottom: '1px solid var(--border)' }}>
                {(profit / 1000).toFixed(0)}K
              </td>
              <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{margin}%</td>
              <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.occupancy}%</td>
              <td className="py-3 pr-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-1">
                  <span className="text-amber-400 text-[12px] tracking-wide">
                    {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
                  </span>
                  <span className="text-[12px] ml-1" style={{ color: 'var(--text2)' }}>{row.rating}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{row.goal}</td>
              <td className="py-3 pr-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <StatusBadge status={row.status} />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
