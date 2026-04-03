'use client'
import { useState, useEffect } from 'react'
import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import { Listing } from '@/types'
import { DEFAULT_LISTINGS } from '@/data/sample'

const STORAGE_KEY = 'hostflow-listings'
const PLATFORM_ICONS: Record<string, string> = { airbnb: '🏡', booking: '🏨', other: '🔗' }
const STATUS_BADGE: Record<string, string> = {
  active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  inactive: 'bg-red-500/10 text-red-400 border-red-500/20',
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
}

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loaded, setLoaded] = useState(false)
  const [editing, setEditing] = useState<Listing | null>(null)
  const [filter, setFilter] = useState<string>('all')

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    setListings(stored ? JSON.parse(stored) : DEFAULT_LISTINGS)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(listings))
  }, [listings, loaded])

  const updateListing = (id: string, updates: Partial<Listing>) => {
    setListings((prev) => prev.map((l) => l.id === id ? { ...l, ...updates } : l))
  }

  const clients = ['all', ...new Set(listings.map((l) => l.client))]
  const filtered = filter === 'all' ? listings : listings.filter((l) => l.client === filter)

  return (
    <>
      <TopBar title="Listings" subtitle={`${listings.length} listings across ${new Set(listings.map((l) => l.client)).size} clients`} />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        {/* KPI strip */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total listings', value: listings.length },
            { label: 'Active', value: listings.filter((l) => l.status === 'active').length },
            { label: 'With iCal synced', value: listings.filter((l) => l.icalUrl).length },
            { label: 'Pending setup', value: listings.filter((l) => l.status === 'pending').length },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-4 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold" style={{ color: 'var(--text)' }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        {/* Client filter */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          {clients.map((c) => (
            <button key={c} onClick={() => setFilter(c)}
              className={`text-[11px] px-3 py-1 rounded-full border capitalize transition-colors ${filter === c ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' : 'border-white/10 hover:bg-white/5'}`}
              style={{ color: filter === c ? undefined : 'var(--text2)' }}>
              {c === 'all' ? `All (${listings.length})` : c}
            </button>
          ))}
        </div>

        {/* Listings table */}
        <div className="rounded-xl border overflow-hidden" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
          <table className="w-full border-collapse">
            <thead>
              <tr>
                {['Listing', 'Client', 'Platform', 'Location', 'Status', 'iCal sync', ''].map((h) => (
                  <th key={h} className="text-left text-[11px] font-medium tracking-widest uppercase px-4 py-3" style={{ color: 'var(--text3)', borderBottom: '1px solid var(--border)', background: 'var(--navy2)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((listing) => (
                <tr key={listing.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3.5 text-[13px]" style={{ color: 'var(--text)', borderBottom: '1px solid var(--border)' }}>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base">{PLATFORM_ICONS[listing.platform]}</span>
                      <span className="font-medium">{listing.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{listing.client}</td>
                  <td className="px-4 py-3.5 text-[12px] capitalize" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{listing.platform}</td>
                  <td className="px-4 py-3.5 text-[12px]" style={{ color: 'var(--text2)', borderBottom: '1px solid var(--border)' }}>{listing.location}</td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border capitalize ${STATUS_BADGE[listing.status]}`}>{listing.status}</span>
                  </td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    {listing.icalUrl ? (
                      <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />Synced
                      </span>
                    ) : (
                      <span className="text-[11px]" style={{ color: 'var(--text3)' }}>Not connected</span>
                    )}
                  </td>
                  <td className="px-4 py-3.5" style={{ borderBottom: '1px solid var(--border)' }}>
                    <button onClick={() => setEditing(listing)} className="text-[11px] px-2.5 py-1 rounded-lg border hover:bg-white/5 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit modal */}
      {editing && (
        <ListingModal listing={editing} onClose={() => setEditing(null)} onSave={(updates) => { updateListing(editing.id, updates); setEditing(null) }} />
      )}
    </>
  )
}

function ListingModal({ listing, onClose, onSave }: { listing: Listing; onClose: () => void; onSave: (u: Partial<Listing>) => void }) {
  const [icalUrl, setIcalUrl] = useState(listing.icalUrl)
  const [status, setStatus] = useState(listing.status)
  const [platform, setPlatform] = useState(listing.platform)
  const [name, setName] = useState(listing.name)
  const [location, setLocation] = useState(listing.location)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative w-full max-w-lg rounded-2xl border p-6 mx-4" style={{ background: 'var(--card)', borderColor: 'var(--border)' }} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[16px] font-medium" style={{ color: 'var(--text)' }}>Edit listing</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-white/5" style={{ color: 'var(--text2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Listing name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Platform</label>
              <select value={platform} onChange={(e) => setPlatform(e.target.value as Listing['platform'])} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="airbnb">Airbnb</option>
                <option value="booking">Booking.com</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as Listing['status'])} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Location</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>iCalendar URL</label>
            <input value={icalUrl} onChange={(e) => setIcalUrl(e.target.value)} placeholder="https://www.airbnb.com/calendar/ical/..." className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 font-mono" style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            <p className="text-[11px] mt-1.5" style={{ color: 'var(--text3)' }}>Paste the iCal export URL from Airbnb or Booking.com. This syncs booking data and occupancy automatically.</p>
          </div>
          {icalUrl && (
            <div className="rounded-lg p-3 border" style={{ background: 'var(--navy3)', borderColor: 'var(--border)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[12px] font-medium" style={{ color: 'var(--text)' }}>iCal connected</span>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--text2)' }}>Calendar data will sync every 15 minutes. Occupancy rates and booking status are derived from calendar events.</p>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-2 mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          <button onClick={onClose} className="text-[12px] px-4 py-2 rounded-lg border hover:bg-white/5" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Cancel</button>
          <button onClick={() => onSave({ name, platform, status, location, icalUrl })} className="text-[12px] px-4 py-2 rounded-lg font-medium text-white hover:opacity-90" style={{ background: 'var(--accent)' }}>Save</button>
        </div>
      </div>
    </div>
  )
}
