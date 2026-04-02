import TopBar from '@/components/layout/TopBar'
import Card from '@/components/ui/Card'
import ActionItemRow from '@/components/ui/ActionDot'

const MODULES = [
  { id: 1, title: 'Foundations — STR business model', status: 'complete', duration: '45 min' },
  { id: 2, title: 'Listing optimisation & photography', status: 'complete', duration: '60 min' },
  { id: 3, title: 'Dynamic pricing strategies', status: 'complete', duration: '50 min' },
  { id: 4, title: 'Guest communication systems', status: 'in-progress', duration: '55 min' },
  { id: 5, title: 'Cleaning & operations systems', status: 'locked', duration: '40 min' },
  { id: 6, title: 'Scaling from 1 to 10 units', status: 'locked', duration: '65 min' },
  { id: 7, title: 'Financial reporting & KPIs', status: 'locked', duration: '50 min' },
]

const TASKS = [
  { id: 'c1', priority: 'amber' as const, text: 'Masterclass build in progress — Module 4 due Apr 7', meta: 'Due Apr 7 · Josh' },
  { id: 'c2', priority: 'grey' as const, text: 'Record Module 5 walkthrough', meta: 'Due Apr 14 · Josh' },
  { id: 'c3', priority: 'grey' as const, text: 'Upload to community portal', meta: 'Due Apr 20 · Josh' },
]

export default function CoursePage() {
  return (
    <>
      <TopBar title="Hostflow Course" subtitle="STR masterclass — content & progress" />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Modules complete', value: '3 / 7' },
            { label: 'Students enrolled', value: '—' },
            { label: 'Launch target', value: 'Apr 20' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl p-5 border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
              <div className="text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>{kpi.label}</div>
              <div className="text-[24px] font-semibold" style={{ color: 'var(--text)' }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Card title="Course modules">
            <div className="space-y-2">
              {MODULES.map((mod) => (
                <div key={mod.id} className="flex items-center gap-3 py-3 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold flex-shrink-0 ${mod.status === 'complete' ? 'bg-emerald-500/15 text-emerald-400' : mod.status === 'in-progress' ? 'bg-amber-500/15 text-amber-400' : 'bg-white/5 text-gray-500'}`}>
                    {mod.status === 'complete' ? '✓' : mod.status === 'in-progress' ? '●' : mod.id}
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px]" style={{ color: mod.status === 'locked' ? 'var(--text3)' : 'var(--text)' }}>{mod.title}</div>
                    <div className="text-[11px] mt-0.5" style={{ color: 'var(--text3)' }}>{mod.duration}</div>
                  </div>
                  <span className={`text-[11px] capitalize px-2 py-0.5 rounded-full ${mod.status === 'complete' ? 'text-emerald-400 bg-emerald-500/10' : mod.status === 'in-progress' ? 'text-amber-400 bg-amber-500/10' : 'text-gray-500 bg-white/5'}`}>
                    {mod.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Open tasks">
            {TASKS.map((task) => (
              <ActionItemRow key={task.id} priority={task.priority} text={task.text} meta={task.meta} />
            ))}
          </Card>
        </div>
      </div>
    </>
  )
}
