import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'

export default function CommunityPage() {
  return (
    <>
      <TopBar title="Community" subtitle="Hostflow host network" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Members', value: '—', sub: 'Launching soon' },
            { label: 'Active posts', value: '—', sub: 'Facebook Group' },
            { label: 'Launch date', value: 'This week', sub: 'Apr 7–11' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-5 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold mb-0.5" style={{ color: 'var(--text)' }}>{kpi.value}</div>
              <div className="text-[12px]" style={{ color: 'var(--text3)' }}>{kpi.sub}</div>
            </div>
          ))}
        </div>
        <Card title="Community overview">
          <div className="text-center py-12">
            <div className="text-4xl mb-4">👥</div>
            <div className="text-[15px] font-medium mb-2" style={{ color: 'var(--text)' }}>Community launching this week</div>
            <div className="text-[13px]" style={{ color: 'var(--text2)' }}>Facebook Group setup in progress. Member onboarding flow coming Apr 20.</div>
          </div>
        </Card>
      </div>
    </>
  )
}
