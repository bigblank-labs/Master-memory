'use client'
import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import ActionItemRow from '@/components/ui/ActionDot'
import StatusBadge from '@/components/ui/StatusBadge'
import { ACTION_ITEMS } from '@/data/sample'
import { SAMPLE_DATA } from '@/data/sample'

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? 'hostflow2026'

function AdminContent() {
  const latestMonth = '2026-04'
  const currentData = SAMPLE_DATA.filter((r) => r.month === latestMonth)

  return (
    <div className="flex-1 overflow-y-auto px-7 py-6">
      <div className="mb-6 flex items-center gap-3">
        <span className="px-3 py-1 rounded-full text-[11px] font-medium border border-red-500/30 bg-red-500/10 text-red-400">
          Admin view
        </span>
        <span className="text-[12px]" style={{ color: 'var(--text2)' }}>All data — restricted access</span>
      </div>

      {/* All clients */}
      <div className="rounded-xl border p-5 mb-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
        <div className="text-[13px] font-medium mb-4" style={{ color: 'var(--text)' }}>All clients — April 2026</div>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {['Client', 'Units', 'Revenue', 'Expenses', 'Profit', 'Margin', 'Occ%', 'Rating', 'Goal', 'Status', 'Notes', 'Actions'].map((h) => (
                <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase pb-2.5 pr-3" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentData.map((row) => {
              const profit = row.revenue - row.expenses
              const margin = row.revenue > 0 ? Math.round((profit / row.revenue) * 100) : 0
              return (
                <tr key={row.slug} className="hover:bg-white/[0.02]">
                  <td className="py-3 pr-3 font-medium text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.client}</td>
                  <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.units}</td>
                  <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{(row.revenue / 1000).toFixed(0)}K</td>
                  <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{(row.expenses / 1000).toFixed(0)}K</td>
                  <td className="py-3 pr-3 text-[12px] font-mono font-medium" style={{ color: 'var(--green)', borderBottom: '1px solid var(--border)' }}>{(profit / 1000).toFixed(0)}K</td>
                  <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{margin}%</td>
                  <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.occupancy}%</td>
                  <td className="py-3 pr-3 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{row.rating}</td>
                  <td className="py-3 pr-3 text-[12px] font-mono" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{row.goal}</td>
                  <td className="py-3 pr-3" style={{ borderBottom: '1px solid var(--border)' }}><StatusBadge status={row.status} /></td>
                  <td className="py-3 pr-3 text-[12px] max-w-[160px] truncate" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{row.notes}</td>
                  <td className="py-3 pr-3 text-[12px] max-w-[160px] truncate" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{row.actions}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* All action items */}
      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border p-5" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="text-[13px] font-medium mb-4" style={{ color: 'var(--text)' }}>Open action items</div>
          {ACTION_ITEMS.map((item) => (
            <ActionItemRow key={item.id} priority={item.priority} text={item.text} meta={item.meta} />
          ))}
        </div>
        <div className="rounded-xl border p-5" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <div className="text-[13px] font-medium mb-4" style={{ color: 'var(--text)' }}>Open tasks summary</div>
          {[
            { label: 'Immediate / red', count: ACTION_ITEMS.filter((i) => i.priority === 'red').length, color: 'var(--red)' },
            { label: 'This week / amber', count: ACTION_ITEMS.filter((i) => i.priority === 'amber').length, color: 'var(--amber)' },
            { label: 'On track / green', count: ACTION_ITEMS.filter((i) => i.priority === 'green').length, color: 'var(--green)' },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-3 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                <span className="text-[13px]" style={{ color: 'var(--text)' }}>{item.label}</span>
              </div>
              <span className="text-[20px] font-semibold" style={{ color: item.color }}>{item.count}</span>
            </div>
          ))}
          <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
            <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Total open: <strong style={{ color: 'var(--text)' }}>{ACTION_ITEMS.length}</strong></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  if (!authenticated) {
    return (
      <div className="flex-1 flex items-center justify-center" style={{ background: 'var(--navy)' }}>
        <div className="w-full max-w-sm">
          <div className="rounded-2xl border p-8" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="text-center mb-6">
              <div className="text-2xl font-semibold mb-1" style={{ color: 'var(--text)' }}>Admin access</div>
              <div className="text-[13px]" style={{ color: 'var(--text2)' }}>Enter the admin password to continue</div>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg px-4 py-3 text-[14px] border outline-none transition-colors focus:border-blue-500/50"
                style={{ background: 'var(--navy3)', borderColor: error ? 'var(--red)' : 'var(--border)', color: 'var(--text)' }}
                autoFocus
              />
              {error && <p className="text-[12px]" style={{ color: 'var(--red)' }}>Incorrect password. Try again.</p>}
              <button
                type="submit"
                className="w-full rounded-lg py-3 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
                style={{ background: 'var(--accent)' }}
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <TopBar title="Admin" subtitle="Full data access — master view" />
      <AdminContent />
    </>
  )
}
