'use client'
import { useState, useEffect } from 'react'
import TopBar from '@/components/layout/TopBar'

type Priority = 'high' | 'medium' | 'low'
type TicketStatus = 'open' | 'in-progress' | 'resolved'

interface Ticket {
  id: number
  title: string
  description: string
  client: string
  priority: Priority
  status: TicketStatus
  created: string
  assignee: string
}

const STORAGE_KEY = 'hostflow-tickets'
const PRIORITY_COLORS: Record<Priority, string> = { high: 'var(--red)', medium: 'var(--amber)', low: 'var(--green)' }
const STATUS_STYLES: Record<TicketStatus, string> = {
  open: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  'in-progress': 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  resolved: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
}

const DEFAULT_TICKETS: Ticket[] = [
  { id: 1, title: 'Listing permissions — random edits detected', description: 'Multiple listings edited without authorisation. Audit access controls and restrict.', client: 'All', priority: 'high', status: 'open', created: '2026-04-02', assignee: 'Josh' },
  { id: 2, title: 'Meeth pricing and listing overhaul needed', description: 'Below goal for 3 consecutive months. Full review of photos, copy, and pricing.', client: 'Meeth', priority: 'high', status: 'open', created: '2026-04-02', assignee: 'Ops' },
  { id: 3, title: 'Bebie listing optimisation — title and pricing', description: 'New listing live but not optimised. Update title, adjust pricing, improve description.', client: 'Bebie', priority: 'medium', status: 'in-progress', created: '2026-04-01', assignee: 'Ops' },
  { id: 4, title: 'Danny discount campaign for low season gaps', description: 'Create last-minute deal to fill empty nights in April/May.', client: 'Danny', priority: 'medium', status: 'open', created: '2026-04-01', assignee: 'Ops' },
  { id: 5, title: 'Andy new units onboarding prep', description: 'Photography, listing creation, pricing setup for 2 new Chiang Mai units.', client: 'Andy', priority: 'medium', status: 'in-progress', created: '2026-03-30', assignee: 'Josh' },
  { id: 6, title: 'Zareen Rayong cleaner sourcing', description: 'Find, vet, and sign a cleaning provider in Rayong before unit launch.', client: 'Zareen', priority: 'medium', status: 'in-progress', created: '2026-03-29', assignee: 'Ops' },
  { id: 7, title: 'Review push campaign for Ella', description: 'Automated review request emails after checkout for all Ella units.', client: 'Ella', priority: 'low', status: 'open', created: '2026-03-28', assignee: 'Ops' },
  { id: 8, title: 'CAD Q2 summary report', description: 'Quarterly report — revenue, occupancy, review trends, recommendations.', client: 'CAD', priority: 'low', status: 'open', created: '2026-03-27', assignee: 'Josh' },
]

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loaded, setLoaded] = useState(false)
  const [filter, setFilter] = useState<TicketStatus | 'all'>('all')
  const [editing, setEditing] = useState<Ticket | null>(null)
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    setTickets(stored ? JSON.parse(stored) : DEFAULT_TICKETS)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
  }, [tickets, loaded])

  const addTicket = (t: Omit<Ticket, 'id'>) => {
    setTickets((prev) => [...prev, { ...t, id: Date.now() }])
  }
  const updateTicket = (id: number, u: Partial<Ticket>) => {
    setTickets((prev) => prev.map((t) => t.id === id ? { ...t, ...u } : t))
  }
  const deleteTicket = (id: number) => {
    setTickets((prev) => prev.filter((t) => t.id !== id))
  }

  const filtered = filter === 'all' ? tickets : tickets.filter((t) => t.status === filter)

  return (
    <>
      <TopBar title="Tickets" subtitle={`${tickets.filter((t) => t.status !== 'resolved').length} open tickets`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            {(['all', 'open', 'in-progress', 'resolved'] as const).map((s) => (
              <button key={s} onClick={() => setFilter(s)}
                className={`text-[12px] px-3.5 py-1.5 rounded-full border transition-colors capitalize ${filter === s ? 'text-blue-400 border-blue-500/30 bg-blue-500/10' : 'border-white/10 hover:bg-white/5'}`}
                style={{ color: filter === s ? undefined : 'var(--text2)' }}>
                {s === 'all' ? `All (${tickets.length})` : s}
              </button>
            ))}
          </div>
          <button onClick={() => { setCreating(true); setEditing(null) }} className="text-[12px] px-3.5 py-1.5 rounded-lg font-medium text-white hover:opacity-90" style={{ background: 'var(--accent)' }}>+ New ticket</button>
        </div>

        <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['#', 'Title', 'Client', 'Priority', 'Status', 'Created', 'Assignee', ''].map((h) => (
                  <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase px-4 py-3" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)', background: 'var(--navy2)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-4 py-3.5 text-[12px] font-mono" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>#{ticket.id.toString().padStart(3, '0')}</td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>{ticket.title}</div>
                    {ticket.description && <div className="text-[11px] truncate max-w-xs mt-0.5" style={{ color: 'var(--text3)' }}>{ticket.description}</div>}
                  </td>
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
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => { setEditing(ticket); setCreating(false) }} className="text-[11px] px-2 py-1 rounded-lg border hover:bg-white/5 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Edit</button>
                      <button onClick={() => deleteTicket(ticket.id)} className="opacity-0 group-hover:opacity-100 text-[11px] px-2 py-1 rounded-lg border hover:bg-red-500/10 transition-all text-red-400" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="px-5 py-8 text-center text-[13px]" style={{ color: 'var(--text3)' }}>No tickets found.</div>}
        </div>
      </div>

      {/* Modal */}
      {(editing || creating) && (
        <TicketModal ticket={editing} onClose={() => { setEditing(null); setCreating(false) }} onSave={(data) => {
          if (editing) updateTicket(editing.id, data)
          else addTicket(data as Omit<Ticket, 'id'>)
          setEditing(null); setCreating(false)
        }} />
      )}
    </>
  )
}

function TicketModal({ ticket, onClose, onSave }: { ticket: Ticket | null; onClose: () => void; onSave: (d: Partial<Ticket>) => void }) {
  const [title, setTitle] = useState(ticket?.title ?? '')
  const [description, setDescription] = useState(ticket?.description ?? '')
  const [client, setClient] = useState(ticket?.client ?? '')
  const [priority, setPriority] = useState<Priority>(ticket?.priority ?? 'medium')
  const [status, setStatus] = useState<TicketStatus>(ticket?.status ?? 'open')
  const [assignee, setAssignee] = useState(ticket?.assignee ?? 'Josh')
  const [created, setCreated] = useState(ticket?.created ?? new Date().toISOString().slice(0, 10))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-lg rounded-2xl border p-6 mx-4" style={{ background: 'var(--card)', borderColor: 'var(--border)' }} onClick={(e) => e.stopPropagation()}>
        <h2 className="text-[16px] font-medium mb-5" style={{ color: 'var(--text)' }}>{ticket ? 'Edit ticket' : 'New ticket'}</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 resize-none" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Client</label>
              <input value={client} onChange={(e) => setClient(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as Priority)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                {(['high', 'medium', 'low'] as const).map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as TicketStatus)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                {(['open', 'in-progress', 'resolved'] as const).map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Assignee</label>
              <input value={assignee} onChange={(e) => setAssignee(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Created</label>
              <input type="date" value={created} onChange={(e) => setCreated(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <button onClick={onClose} className="text-[12px] px-4 py-2 rounded-lg border hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Cancel</button>
          <button onClick={() => { if (title.trim()) onSave({ title, description, client, priority, status, assignee, created }) }} className="text-[12px] px-4 py-2 rounded-lg font-medium text-white hover:opacity-90" style={{ background: 'var(--accent)' }}>{ticket ? 'Save' : 'Create'}</button>
        </div>
      </div>
    </div>
  )
}
