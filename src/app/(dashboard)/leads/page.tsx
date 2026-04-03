'use client'
import { useState, useEffect } from 'react'
import TopBar from '@/components/layout/TopBar'
import { LeadEntry } from '@/types'
import { DEFAULT_LEADS } from '@/data/sample'

const STORAGE_KEY = 'hostflow-leads'
const STAGES = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'] as const
const STAGE_COLORS: Record<string, string> = {
  new: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  contacted: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  qualified: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  proposal: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  won: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  lost: 'bg-red-500/10 text-red-400 border-red-500/20',
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<LeadEntry[]>([])
  const [loaded, setLoaded] = useState(false)
  const [editing, setEditing] = useState<LeadEntry | null>(null)
  const [creating, setCreating] = useState(false)
  const [view, setView] = useState<'pipeline' | 'table'>('pipeline')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    setLeads(stored ? JSON.parse(stored) : DEFAULT_LEADS)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(leads))
  }, [leads, loaded])

  const addLead = (l: Omit<LeadEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString()
    setLeads((prev) => [...prev, { ...l, id: `ld${Date.now()}`, createdAt: now, updatedAt: now }])
  }
  const updateLead = (id: string, u: Partial<LeadEntry>) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, ...u, updatedAt: new Date().toISOString() } : l))
  }
  const deleteLead = (id: string) => setLeads((prev) => prev.filter((l) => l.id !== id))

  const totalValue = leads.filter((l) => !['lost'].includes(l.status)).reduce((s, l) => s + l.value, 0)
  const wonValue = leads.filter((l) => l.status === 'won').reduce((s, l) => s + l.value, 0)

  return (
    <>
      <TopBar title="Leads pipeline" subtitle={`${leads.filter((l) => !['won', 'lost'].includes(l.status)).length} active leads`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total pipeline value', value: `${(totalValue / 1000).toFixed(0)}K THB` },
            { label: 'Won revenue', value: `${(wonValue / 1000).toFixed(0)}K THB`, green: true },
            { label: 'Active leads', value: leads.filter((l) => !['won', 'lost'].includes(l.status)).length },
            { label: 'Conversion rate', value: leads.length > 0 ? `${Math.round((leads.filter((l) => l.status === 'won').length / leads.length) * 100)}%` : '—' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-4 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold" style={{ color: kpi.green ? 'var(--green)' : 'var(--text)' }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        {/* View toggle + add button */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {(['pipeline', 'table'] as const).map((v) => (
              <button key={v} onClick={() => setView(v)}
                className={`text-[12px] px-3.5 py-1.5 rounded-full border capitalize transition-colors ${view === v ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' : 'border-white/10 hover:bg-white/5'}`}
                style={{ color: view === v ? undefined : 'var(--text2)' }}>
                {v}
              </button>
            ))}
          </div>
          <button onClick={() => { setCreating(true); setEditing(null) }} className="text-[12px] px-3.5 py-1.5 rounded-lg font-medium text-white hover:opacity-90" style={{ background: 'var(--accent)' }}>+ New lead</button>
        </div>

        {/* Pipeline view */}
        {view === 'pipeline' ? (
          <div className="grid grid-cols-6 gap-3">
            {STAGES.filter((s) => s !== 'lost').map((stage) => {
              const stageLeads = leads.filter((l) => l.status === stage)
              return (
                <div key={stage} className="rounded-xl border p-3" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border capitalize ${STAGE_COLORS[stage]}`}>{stage}</span>
                    <span className="text-[11px]" style={{ color: 'var(--text3)' }}>{stageLeads.length}</span>
                  </div>
                  <div className="space-y-2">
                    {stageLeads.map((lead) => (
                      <div key={lead.id} onClick={() => { setEditing(lead); setCreating(false) }}
                        className="rounded-lg p-3 border cursor-pointer hover:border-blue-500/30 transition-colors"
                        style={{ background: 'var(--navy3)', borderColor: 'var(--border)' }}>
                        <div className="text-[13px] font-medium mb-1" style={{ color: 'var(--text)' }}>{lead.name}</div>
                        <div className="text-[11px] mb-1.5" style={{ color: 'var(--text2)' }}>{lead.source}</div>
                        <div className="text-[12px] font-mono" style={{ color: 'var(--accent)' }}>{(lead.value / 1000).toFixed(0)}K THB</div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
            {/* Lost column */}
            <div className="rounded-xl border p-3 opacity-60" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border capitalize ${STAGE_COLORS.lost}`}>lost</span>
                <span className="text-[11px]" style={{ color: 'var(--text3)' }}>{leads.filter((l) => l.status === 'lost').length}</span>
              </div>
              {leads.filter((l) => l.status === 'lost').map((lead) => (
                <div key={lead.id} onClick={() => { setEditing(lead); setCreating(false) }}
                  className="rounded-lg p-3 border cursor-pointer hover:border-blue-500/30 transition-colors mb-2"
                  style={{ background: 'var(--navy3)', borderColor: 'var(--border)' }}>
                  <div className="text-[13px] font-medium mb-1 line-through" style={{ color: 'var(--text)' }}>{lead.name}</div>
                  <div className="text-[11px]" style={{ color: 'var(--text3)' }}>{lead.source}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Table view */
          <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {['Name', 'Source', 'Status', 'Value', 'Notes', 'Updated', ''].map((h) => (
                    <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase px-4 py-3" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)', background: 'var(--navy2)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/[0.02] group">
                    <td className="px-4 py-3.5 text-[13px] font-medium" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>{lead.name}</td>
                    <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{lead.source}</td>
                    <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize ${STAGE_COLORS[lead.status]}`}>{lead.status}</span>
                    </td>
                    <td className="px-4 py-3.5 text-[12px] font-mono" style={{ color: 'var(--accent)', borderBottom: '1px solid var(--border)' }}>{(lead.value / 1000).toFixed(0)}K</td>
                    <td className="px-4 py-3.5 text-[12px] max-w-xs truncate" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{lead.notes}</td>
                    <td className="px-4 py-3.5 text-[11px]" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)' }}>{new Date(lead.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</td>
                    <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                      <div className="flex gap-1.5">
                        <button onClick={() => { setEditing(lead); setCreating(false) }} className="text-[11px] px-2 py-1 rounded-lg border hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Edit</button>
                        <button onClick={() => deleteLead(lead.id)} className="opacity-0 group-hover:opacity-100 text-[11px] px-2 py-1 rounded-lg border hover:bg-red-500/10 text-red-400" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {(editing || creating) && (
        <LeadModal lead={editing} onClose={() => { setEditing(null); setCreating(false) }} onSave={(data) => {
          if (editing) updateLead(editing.id, data)
          else addLead(data as Omit<LeadEntry, 'id' | 'createdAt' | 'updatedAt'>)
          setEditing(null); setCreating(false)
        }} />
      )}
    </>
  )
}

function LeadModal({ lead, onClose, onSave }: { lead: LeadEntry | null; onClose: () => void; onSave: (d: Partial<LeadEntry>) => void }) {
  const [name, setName] = useState(lead?.name ?? '')
  const [source, setSource] = useState(lead?.source ?? '')
  const [status, setStatus] = useState(lead?.status ?? 'new')
  const [value, setValue] = useState(lead?.value?.toString() ?? '')
  const [notes, setNotes] = useState(lead?.notes ?? '')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-lg rounded-2xl border p-6 mx-4" style={{ background: 'var(--card)', borderColor: 'var(--border)' }} onClick={(e) => e.stopPropagation()}>
        <h2 className="text-[16px] font-medium mb-5" style={{ color: 'var(--text)' }}>{lead ? 'Edit lead' : 'New lead'}</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} autoFocus className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Source</label>
              <input value={source} onChange={(e) => setSource(e.target.value)} placeholder="Instagram, Referral..." className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Stage</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as LeadEntry['status'])} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Value (THB)</label>
              <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 font-mono" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
          </div>
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Notes</label>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 resize-none" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
        </div>
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <button onClick={onClose} className="text-[12px] px-4 py-2 rounded-lg border hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Cancel</button>
          <button onClick={() => { if (name.trim()) onSave({ name, source, status, value: parseInt(value) || 0, notes }) }} className="text-[12px] px-4 py-2 rounded-lg font-medium text-white hover:opacity-90" style={{ background: 'var(--accent)' }}>{lead ? 'Save' : 'Create'}</button>
        </div>
      </div>
    </div>
  )
}
