'use client'
import { useState } from 'react'
import TopBar from '@/components/layout/TopBar'
import MetricCard from '@/components/ui/MetricCard'
import Card from '@/components/ui/Card'
import TaskManager from '@/components/ui/TaskManager'
import { MetricSummary } from '@/types'
import { useTasks } from '@/lib/use-tasks'

function fmtK(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(0)}K THB` : `${n} THB`
}

const PRIORITY_DOT: Record<string, string> = { urgent: 'var(--red)', high: 'var(--amber)', medium: 'var(--accent)', low: 'var(--text3)' }

export default function DashboardClient({ metrics }: { metrics: MetricSummary }) {
  const { tasks, loaded, addTask, updateTask, deleteTask } = useTasks()

  const openTasks = tasks.filter((t) => t.status !== 'done')
  const urgentCount = tasks.filter((t) => t.priority === 'urgent' && t.status !== 'done').length
  const overdue = tasks.filter((t) => t.status !== 'done' && new Date(t.deadline) < new Date()).length

  const METRIC_CARDS = [
    { icon: '💰', label: 'Total revenue', iconBg: 'rgba(79,142,247,0.15)', accentColor: 'var(--accent)', value: fmtK(metrics.totalRevenue), delta: metrics.revenueDelta },
    { icon: '📈', label: 'Net profit', iconBg: 'rgba(16,185,129,0.15)', accentColor: 'var(--green)', value: fmtK(metrics.netProfit), delta: metrics.profitDelta },
    { icon: '🏠', label: 'Avg occupancy', iconBg: 'rgba(245,158,11,0.15)', accentColor: 'var(--amber)', value: `${metrics.avgOccupancy}%`, delta: metrics.occupancyDelta === 0 ? 'Target: 80%' : metrics.occupancyDelta },
    { icon: '⭐', label: 'Avg rating', iconBg: 'rgba(167,139,250,0.15)', accentColor: '#a78bfa', value: String(metrics.avgRating), delta: metrics.ratingDelta === 0 ? 'No change' : metrics.ratingDelta },
    { icon: '🔑', label: 'Active units', iconBg: 'rgba(6,182,212,0.15)', accentColor: '#06b6d4', value: `${metrics.activeUnits} units`, delta: metrics.unitsDelta > 0 ? `↑ +${metrics.unitsDelta} onboarding` : 'Stable' },
  ]

  return (
    <>
      <TopBar />
      <div className="flex-1 overflow-y-auto px-7 py-6">
        {/* Metric cards */}
        <div className="grid grid-cols-5 gap-4 mb-6">
          {METRIC_CARDS.map((card) => (
            <MetricCard key={card.label} {...card} />
          ))}
        </div>

        {/* Task summary strip */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="rounded-xl p-4 border flex items-center gap-3" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(79,142,247,0.15)' }}>📋</div>
            <div>
              <div className="text-[22px] font-semibold" style={{ color: 'var(--text)' }}>{openTasks.length}</div>
              <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Open tasks</div>
            </div>
          </div>
          <div className="rounded-xl p-4 border flex items-center gap-3" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(239,68,68,0.15)' }}>🔥</div>
            <div>
              <div className="text-[22px] font-semibold" style={{ color: urgentCount > 0 ? 'var(--red)' : 'var(--text)' }}>{urgentCount}</div>
              <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Urgent</div>
            </div>
          </div>
          <div className="rounded-xl p-4 border flex items-center gap-3" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg" style={{ background: 'rgba(245,158,11,0.15)' }}>⏰</div>
            <div>
              <div className="text-[22px] font-semibold" style={{ color: overdue > 0 ? 'var(--amber)' : 'var(--text)' }}>{overdue}</div>
              <div className="text-[12px]" style={{ color: 'var(--text2)' }}>Overdue</div>
            </div>
          </div>
        </div>

        {/* Upcoming deadlines - quick glance */}
        <Card title="Upcoming deadlines" className="mb-6" action={<span className="text-[11px]" style={{ color: 'var(--text2)' }}>Next 7 days</span>}>
          <div className="grid grid-cols-1 gap-0">
            {openTasks
              .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
              .slice(0, 5)
              .map((task) => {
                const dl = new Date(task.deadline)
                const isOverdue = dl < new Date()
                const isToday = dl.toDateString() === new Date().toDateString()
                return (
                  <div key={task.id} className="flex items-center gap-3 py-3 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PRIORITY_DOT[task.priority] }} />
                    <span className="text-[13px] flex-1 truncate" style={{ color: 'var(--text)' }}>{task.title}</span>
                    {task.client && <span className="text-[11px] px-2 py-0.5 rounded-full" style={{ background: 'var(--navy3)', color: 'var(--text2)' }}>{task.client}</span>}
                    <span className="text-[11px] font-mono flex-shrink-0" style={{ color: isOverdue ? 'var(--red)' : isToday ? 'var(--amber)' : 'var(--text2)' }}>
                      {isOverdue ? 'Overdue' : isToday ? 'Today' : dl.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                    </span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded capitalize ${task.status === 'in-progress' ? 'bg-amber-500/10 text-amber-400' : task.status === 'blocked' ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-300'}`}>
                      {task.status}
                    </span>
                  </div>
                )
              })}
          </div>
        </Card>

        {/* Full task manager */}
        {loaded && <TaskManager tasks={tasks} onAdd={addTask} onUpdate={updateTask} onDelete={deleteTask} />}
      </div>
    </>
  )
}
