interface MetricCardProps {
  icon: string
  label: string
  value: string
  delta: number | string
  deltaLabel?: string
  accentColor: string
  iconBg: string
}

export default function MetricCard({ icon, label, value, delta, deltaLabel, accentColor, iconBg }: MetricCardProps) {
  const isPositive = typeof delta === 'number' ? delta > 0 : false
  const isNeutral = typeof delta === 'string'
  const deltaColor = isNeutral ? 'var(--text2)' : isPositive ? 'var(--green)' : 'var(--red)'
  const deltaText = isNeutral
    ? delta
    : typeof delta === 'number'
    ? `${delta > 0 ? '↑' : '↓'} ${Math.abs(delta)}% vs last month`
    : ''

  return (
    <div
      className="rounded-xl p-5 relative overflow-hidden border"
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-14 h-14 rounded-es-full opacity-[0.08]"
        style={{ background: accentColor }}
      />
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center text-base mb-3.5"
        style={{ background: iconBg }}
      >
        {icon}
      </div>
      <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{label}</div>
      <div className="text-[26px] font-semibold tracking-tight mb-2" style={{ color: 'var(--text)' }}>
        {value}
      </div>
      <div className="text-[12px] flex items-center gap-1" style={{ color: deltaColor }}>
        {deltaText}
      </div>
    </div>
  )
}
