'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const NAV_MAIN = [
  { href: '/', label: 'Dashboard', icon: <GridIcon /> },
  { href: '/clients', label: 'Clients', icon: <UsersIcon /> },
  { href: '/listings', label: 'Listings', icon: <HomeIcon /> },
  { href: '/analytics', label: 'Analytics', icon: <BarIcon /> },
  { href: '/messages', label: 'Messages', icon: <ChatIcon />, badge: 3, badgeColor: 'bg-red-500' },
  { href: '/tickets', label: 'Tickets', icon: <TicketIcon />, badge: 8, badgeColor: 'bg-amber-400 text-black' },
]

const NAV_DIGITAL = [
  { href: '/course', label: 'Hostflow Course', icon: <PulseIcon /> },
  { href: '/community', label: 'Community', icon: <CommunityIcon /> },
  { href: '/ads', label: 'Ads Pipeline', icon: <GlobeIcon /> },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={`flex flex-col flex-shrink-0 border-r transition-all duration-200 ${collapsed ? 'w-16' : 'w-[220px]'}`}
      style={{ background: 'var(--navy2)', borderColor: 'var(--border)' }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-6 border-b" style={{ borderColor: 'var(--border)' }}>
        {!collapsed && (
          <div>
            <div className="text-sm font-semibold tracking-wide" style={{ color: 'var(--text)' }}>
              ⬡ Hostflow
            </div>
            <div className="text-[11px] mt-0.5" style={{ color: 'var(--text2)' }}>
              Operations Dashboard
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto rounded-md p-1 hover:bg-white/5 transition-colors"
          style={{ color: 'var(--text2)' }}
        >
          <ChevronIcon collapsed={collapsed} />
        </button>
      </div>

      {/* Main Nav */}
      <div className="flex flex-col gap-0.5 px-3 pt-5">
        {!collapsed && (
          <span className="text-[10px] font-medium tracking-widest uppercase px-2 mb-1.5" style={{ color: 'var(--text3)' }}>
            Main menu
          </span>
        )}
        {NAV_MAIN.map((item) => {
          const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-normal transition-all group ${
                active ? 'text-blue-400' : 'hover:bg-white/5'
              }`}
              style={{
                background: active ? 'rgba(79,142,247,0.12)' : undefined,
                color: active ? 'var(--accent)' : 'var(--text2)',
              }}
            >
              <span className={`w-4 h-4 flex-shrink-0 ${active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>
                {item.icon}
              </span>
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.badge && (
                <span className={`ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${item.badgeColor} text-white`}>
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </div>

      {/* Digital Nav */}
      <div className="flex flex-col gap-0.5 px-3 pt-5">
        {!collapsed && (
          <span className="text-[10px] font-medium tracking-widest uppercase px-2 mb-1.5" style={{ color: 'var(--text3)' }}>
            Digital
          </span>
        )}
        {NAV_DIGITAL.map((item) => {
          const active = pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] transition-all group hover:bg-white/5"
              style={{ color: active ? 'var(--accent)' : 'var(--text2)' }}
            >
              <span className="w-4 h-4 flex-shrink-0 opacity-70 group-hover:opacity-100">{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
            </Link>
          )
        })}
      </div>

      {/* Bottom */}
      <div className="mt-auto flex flex-col gap-0.5 px-3 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <Link href="/settings" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] hover:bg-white/5 transition-colors group" style={{ color: 'var(--text2)' }}>
          <span className="w-4 h-4 flex-shrink-0 opacity-70 group-hover:opacity-100"><SettingsIcon /></span>
          {!collapsed && 'Settings'}
        </Link>
        <Link href="/api/auth/signout" className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] hover:bg-white/5 transition-colors group" style={{ color: 'var(--text2)' }}>
          <span className="w-4 h-4 flex-shrink-0 opacity-70 group-hover:opacity-100"><LogoutIcon /></span>
          {!collapsed && 'Log out'}
        </Link>
      </div>
    </aside>
  )
}

// Icons
function GridIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
}
function UsersIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}
function HomeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
}
function BarIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
}
function ChatIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
}
function TicketIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
}
function PulseIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
}
function CommunityIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
}
function GlobeIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
}
function SettingsIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
}
function LogoutIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
}
function ChevronIcon({ collapsed }: { collapsed: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={`w-3.5 h-3.5 transition-transform ${collapsed ? 'rotate-180' : ''}`}>
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  )
}
