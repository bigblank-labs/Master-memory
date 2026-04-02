const COLOR_MAP = {
  red: '#ef4444',
  amber: '#f59e0b',
  green: '#10b981',
  grey: '#4a5568',
}

interface ActionItemProps {
  priority: 'red' | 'amber' | 'green' | 'grey'
  text: string
  meta: string
}

export default function ActionItemRow({ priority, text, meta }: ActionItemProps) {
  return (
    <div className="flex items-start gap-2.5 py-2.5 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
      <div
        className="w-2 h-2 rounded-full flex-shrink-0 mt-1"
        style={{ background: COLOR_MAP[priority] }}
      />
      <div>
        <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text)' }}>{text}</div>
        <div className="text-[11px] mt-0.5" style={{ color: 'var(--text2)' }}>{meta}</div>
      </div>
    </div>
  )
}
