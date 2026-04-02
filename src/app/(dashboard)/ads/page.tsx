import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import ActionItemRow from '@/components/ui/ActionDot'
import { DIGITAL_PIPELINE } from '@/data/sample'

export default function AdsPage() {
  return (
    <>
      <TopBar title="Ads Pipeline" subtitle="Meta & digital marketing tracker" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="grid grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Campaigns live', value: '0', sub: 'Go live Apr 11' },
            { label: 'Ad spend', value: '—', sub: 'Budget TBC' },
            { label: 'Leads', value: '—', sub: 'Post-launch' },
            { label: 'Conversion', value: '—', sub: 'Post-launch' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-5 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold mb-0.5" style={{ color: 'var(--text)' }}>{kpi.value}</div>
              <div className="text-[12px]" style={{ color: 'var(--text3)' }}>{kpi.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card title="Digital pipeline">
            {DIGITAL_PIPELINE.map((item) => (
              <ActionItemRow key={item.id} priority={item.priority} text={item.text} meta={item.meta} />
            ))}
          </Card>
          <Card title="Upcoming milestones">
            <div className="space-y-0">
              {[
                { date: 'Apr 7', label: 'Masterclass QC complete' },
                { date: 'Apr 7', label: 'Facebook Group launch' },
                { date: 'Apr 11', label: 'Meta ads go live' },
                { date: 'Apr 20', label: 'Community onboarding flow' },
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-4 py-3 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                  <div className="w-14 text-[11px] font-mono flex-shrink-0" style={{ color: 'var(--accent)' }}>{m.date}</div>
                  <div className="text-[13px]" style={{ color: 'var(--text)' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}
