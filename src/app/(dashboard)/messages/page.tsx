'use client'
import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'

const MESSAGES = [
  { id: 1, from: 'Andy K.', preview: 'Hey, quick question about the new unit onboarding timeline...', time: '2h ago', unread: true },
  { id: 2, from: 'Joe P.', preview: 'Pricing review done — let me know your thoughts on the Q2 calendar.', time: '5h ago', unread: true },
  { id: 3, from: 'Zareen M.', preview: 'Found a cleaner for the Rayong unit! Starting next week.', time: '1d ago', unread: true },
  { id: 4, from: 'Ops Team', preview: 'Listing permissions audit complete. 3 issues flagged.', time: '1d ago', unread: false },
  { id: 5, from: 'Ella T.', preview: 'Guest left a 5-star review — wanted to share the good news!', time: '2d ago', unread: false },
  { id: 6, from: 'Pati S.', preview: 'Interested in discussing the 3rd unit expansion. When works?', time: '3d ago', unread: false },
]

export default function MessagesPage() {
  const [selected, setSelected] = useState<number | null>(1)

  const selectedMsg = MESSAGES.find((m) => m.id === selected)

  return (
    <>
      <TopBar title="Messages" subtitle={`${MESSAGES.filter((m) => m.unread).length} unread messages`} />
      <div className="flex-1 overflow-hidden flex">
        {/* List */}
        <div className="w-72 border-r flex flex-col flex-shrink-0" style={{ borderColor: 'var(--border)', background: 'var(--navy2)' }}>
          <div className="p-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="flex items-center gap-2 rounded-lg px-3 py-1.5 border" style={{ background: 'var(--navy3)', borderColor: 'var(--border)' }}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth={2}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search messages..." className="bg-transparent border-none outline-none text-[13px] flex-1" style={{ color: 'var(--text)' }} />
            </div>
          </div>
          <div className="overflow-y-auto flex-1">
            {MESSAGES.map((msg) => (
              <div
                key={msg.id}
                onClick={() => setSelected(msg.id)}
                className={`px-4 py-3.5 cursor-pointer border-b transition-colors ${selected === msg.id ? 'bg-blue-500/10' : 'hover:bg-white/[0.03]'}`}
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[13px] ${msg.unread ? 'font-semibold' : 'font-medium'}`} style={{ color: 'var(--text)' }}>{msg.from}</span>
                  <span className="text-[11px]" style={{ color: 'var(--text3)' }}>{msg.time}</span>
                </div>
                <div className={`text-[12px] truncate ${msg.unread ? '' : 'opacity-60'}`} style={{ color: 'var(--text2)' }}>{msg.preview}</div>
                {msg.unread && <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5" />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {selectedMsg ? (
            <>
              <div className="px-6 py-4 border-b" style={{ borderColor: 'var(--border)', background: 'var(--navy2)' }}>
                <div className="font-medium" style={{ color: 'var(--text)' }}>{selectedMsg.from}</div>
                <div className="text-[12px]" style={{ color: 'var(--text2)' }}>{selectedMsg.time}</div>
              </div>
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-2xl">
                  <div className="rounded-2xl rounded-tl-sm p-4 text-[14px] leading-relaxed inline-block" style={{ background: 'var(--card)', color: 'var(--text)' }}>
                    {selectedMsg.preview}
                  </div>
                </div>
              </div>
              <div className="p-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="Type a reply..."
                    className="flex-1 rounded-lg px-4 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
                    style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}
                  />
                  <button className="px-4 py-2.5 rounded-lg text-[13px] font-medium text-white transition-opacity hover:opacity-90" style={{ background: 'var(--accent)' }}>
                    Send
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center" style={{ color: 'var(--text3)' }}>
              Select a message
            </div>
          )}
        </div>
      </div>
    </>
  )
}
