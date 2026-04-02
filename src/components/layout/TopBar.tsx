'use client'
import { useState } from 'react'

interface TopBarProps {
  title?: string
  subtitle?: string
  children?: React.ReactNode
}

export default function TopBar({ title = 'Welcome back, Josh', subtitle, children }: TopBarProps) {
  const [query, setQuery] = useState('')

  return (
    <header
      className="flex items-center justify-between px-7 py-[18px] border-b flex-shrink-0"
      style={{ background: 'var(--navy2)', borderColor: 'var(--border)' }}
    >
      <div>
        <h1 className="text-[18px] font-medium" style={{ color: 'var(--text)' }}>
          {title.includes('Josh') ? (
            <>Welcome back, <span style={{ color: 'var(--accent)' }}>Josh 👋</span></>
          ) : (
            title
          )}
        </h1>
        {subtitle && <p className="text-[12px] mt-0.5" style={{ color: 'var(--text2)' }}>{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        {children}
        {/* Search */}
        <div
          className="flex items-center gap-2 rounded-lg px-3 py-1.5 border"
          style={{ background: 'var(--navy3)', borderColor: 'var(--border)' }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth={2}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            placeholder="Search anything..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-transparent border-none outline-none text-[13px] w-40 font-[family-name:var(--font-dm-sans)]"
            style={{ color: 'var(--text)' }}
          />
        </div>
        {/* Bell */}
        <button
          className="w-[34px] h-[34px] rounded-lg border flex items-center justify-center transition-colors hover:bg-white/5"
          style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text2)' }}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </button>
        {/* Avatar */}
        <div className="flex items-center gap-2.5 cursor-pointer">
          <div
            className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[12px] font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, var(--accent), #7c3aed)' }}
          >
            JW
          </div>
          <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>Josh Kwon</span>
        </div>
      </div>
    </header>
  )
}
