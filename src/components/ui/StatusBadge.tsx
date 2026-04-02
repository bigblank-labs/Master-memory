import { ClientStatus } from '@/types'

const BADGE_MAP: Record<ClientStatus, { className: string; label: string }> = {
  'On Track': {
    className: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    label: 'On track',
  },
  Monitor: {
    className: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    label: 'Monitor',
  },
  Scaling: {
    className: 'bg-amber-500/10 text-amber-300 border border-amber-500/20',
    label: 'Scaling',
  },
  'At Risk': {
    className: 'bg-red-500/10 text-red-400 border border-red-500/20',
    label: 'At risk',
  },
  Pending: {
    className: 'bg-blue-500/10 text-blue-300 border border-blue-500/20',
    label: 'Pending',
  },
  New: {
    className: 'bg-blue-500/10 text-blue-300 border border-blue-500/20',
    label: 'New',
  },
}

export default function StatusBadge({ status }: { status: ClientStatus }) {
  const { className, label } = BADGE_MAP[status] ?? BADGE_MAP['Pending']
  return (
    <span className={`inline-flex items-center text-[11px] font-medium px-2 py-0.5 rounded-full ${className}`}>
      {label}
    </span>
  )
}
