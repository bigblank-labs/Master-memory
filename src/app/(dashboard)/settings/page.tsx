'use client'
import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)
  const [name, setName] = useState('Josh Kwon')
  const [email, setEmail] = useState('josh@hostflow.co')
  const [currency, setCurrency] = useState('THB')
  const [notifications, setNotifications] = useState(true)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <>
      <TopBar title="Settings" subtitle="Account and system preferences" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="max-w-2xl space-y-6">

          {/* Profile */}
          <div className="rounded-xl border p-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="text-[13px] font-medium mb-5" style={{ color: 'var(--text)' }}>Profile</div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold text-white" style={{ background: 'linear-gradient(135deg, var(--accent), #7c3aed)' }}>JW</div>
              <div>
                <div className="font-medium" style={{ color: 'var(--text)' }}>{name}</div>
                <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Master account</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Full name', value: name, setter: setName },
                { label: 'Email address', value: email, setter: setEmail },
              ].map(({ label, value, setter }) => (
                <div key={label}>
                  <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{label}</label>
                  <input
                    type="text"
                    value={value}
                    onChange={(e) => setter(e.target.value)}
                    className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
                    style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Data source */}
          <div className="rounded-xl border p-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="text-[13px] font-medium mb-5" style={{ color: 'var(--text)' }}>Data source</div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Google Sheet ID', placeholder: 'NEXT_PUBLIC_SHEET_ID', mono: true },
                { label: 'Google API Key', placeholder: 'GOOGLE_API_KEY', mono: true },
              ].map(({ label, placeholder, mono }) => (
                <div key={label}>
                  <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{label}</label>
                  <input
                    type="password"
                    placeholder={placeholder}
                    className={`w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors ${mono ? 'font-mono' : ''}`}
                    style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}
                  />
                </div>
              ))}
            </div>
            <p className="text-[12px] mt-3" style={{ color: 'var(--text3)' }}>Configure via environment variables in Vercel. See README for setup guide.</p>
          </div>

          {/* Preferences */}
          <div className="rounded-xl border p-6" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="text-[13px] font-medium mb-5" style={{ color: 'var(--text)' }}>Preferences</div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[13px]" style={{ color: 'var(--text)' }}>Default currency</div>
                  <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Used across all displays</div>
                </div>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="rounded-lg px-3 py-2 text-[13px] border outline-none"
                  style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}
                >
                  <option>THB</option>
                  <option>USD</option>
                  <option>EUR</option>
                </select>
              </div>
              <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                <div>
                  <div className="text-[13px]" style={{ color: 'var(--text)' }}>Email notifications</div>
                  <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Alerts for at-risk clients</div>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`w-11 h-6 rounded-full transition-colors relative ${notifications ? 'bg-blue-500' : 'bg-gray-600'}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${notifications ? 'left-5.5 translate-x-0.5' : 'left-0.5'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Save */}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-lg text-[13px] font-medium text-white transition-all"
              style={{ background: saved ? 'var(--green)' : 'var(--accent)' }}
            >
              {saved ? '✓ Saved' : 'Save changes'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
