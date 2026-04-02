interface CardProps {
  title?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export default function Card({ title, action, children, className = '' }: CardProps) {
  return (
    <div
      className={`rounded-xl p-5 border ${className}`}
      style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
    >
      {(title || action) && (
        <div className="flex items-center justify-between mb-4">
          {title && (
            <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>
              {title}
            </span>
          )}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}
