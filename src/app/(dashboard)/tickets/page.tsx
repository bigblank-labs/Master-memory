'use client'
import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'

type Priority = 'high' | 'medium' | 'low'
type TicketStatus = 'open' | 'in-progress' | 'resolved'

interface Ticket {
  id: number
  title: string
  client: string
  priority: Priority
  status: TicketStatus
  created: string
  assignee: string
}

const TICKETS: Ticket[] = [
  { id: 1, title: 'Listing permissions — random edits detected', client: 'All', priority: 'high', status: 'open', created: 'Apr 2', assignee: 'Josh' },
  { id: 2, title: 'Meeth pricing and listing overhaul needed', client: 'Meeth', priority: 'high', status: 'open', created: 'Apr 2', assignee: 'Ops' },
  { id: 3, title: 'Bebie listing optimisation — title and pricing', client: 'Bebie', priority: 'medium', status: 'in-progress', created: 'Apr 1', assignee: 'Ops' },
  { id: 4, title: 'Danny discount campaign for low season gaps', client: 'Danny', priority: 'medium', status: 'open', created: 'Apr 1', assignee: 'Ops' },
  { id: 5, title: 'Andy new units onboarding prep', client: 'Andy', priority: 'medium', status: 'in-progress', created: 'Mar 30', assignee: 'Josh' },
  { id: 6, title: 'Zareen Rayong cleaner sourcing', client: 'Zareen', priority: 'medium', status: 'in-progress', created: 'Mar 29', assignee: 'Ops' },
  { id: 7, title: 'Review push campaign for Ella', client: 'Ella', priority: 'low', status: 'open', created: 'Mar 28', assignee: 'Ops' },
  { id: 8, title: 'CAD Q2 summary report', client: 'CAD', priority: 'low', status: 'open', created: 'Mar 27', assignee: 'Josh' },
]

const PRIORITY_COLORS: Record<Priority, string> = { high: 'var(--red)', medium: 'var(--amber)', low: 'var(--green)' }
const STATUS_STYLES: Record<TicketStatus, string> = {
  open: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  'in-progress': 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  resolved: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
}

export default function TicketsPage() {
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all')

  const filtered = filter === 'all' ? TICKETS : TICKETS.filter((t) => t.status === filter)

  return (
    <>
      <TopBar title="Tickets" subtitle={`${TICKETS.filter((t) => t.status !== 'resolved').length} open tickets`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-6">
          {(['all', 'open', 'in-progress', 'resolved'] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-[12px] px-3.5 py-1.5 rounded-full border transition-colors capitalize ${filter === s ? 'text-blue-400 border-blue-500/30 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'}`}
              style={{ color: filter === s ? undefined : 'var(--text2)' }}
            >
              {s === 'all' ? `All (${TICKETS.length})` : s}
            </button>
          ))}
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['#', 'Title', 'Client', 'Priority', 'Status', 'Created', 'Assignee'].map((h) => (
                  <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase px-4 py-3" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)', background: 'var(--navy2)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-white/[0.02] transition-colors cursor-pointer">
                  <td className="px-4 py-3.5 text-[12px] font-mono" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>#{ticket.id.toString().padStart(3, '0')}</td>
                  <td className="px-4 py-3.5 text-[13px] font-medium" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{ticket.title}</td>
                  <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{ticket.client}</td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ background: PRIORITY_COLORS[ticket.priority] }} />
                      <span className="text-[12px] capitalize" style={{ color: 'var(--text2)' }}>{ticket.priority}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border capitalize ${STATUS_STYLES[ticket.status]}`}>{ticket.status}</span>
                  </td>
                  <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{ticket.created}</td>
                  <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{ticket.assignee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
