'use client'
import { useState } from 'react'
import { Task, TaskPriority, TaskStatus } from '@/types'

const PRIORITIES: TaskPriority[] = ['urgent', 'high', 'medium', 'low']
const STATUSES: TaskStatus[] = ['todo', 'in-progress', 'done', 'blocked']

const PRIORITY_COLORS: Record<TaskPriority, string> = {
  urgent: 'var(--red)', high: 'var(--amber)', medium: 'var(--accent)', low: 'var(--text3)',
}
const PRIORITY_BADGE: Record<TaskPriority, string> = {
  urgent: 'bg-red-500/10 text-red-400 border-red-500/20',
  high: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  medium: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  low: 'bg-white/5 text-gray-400 border-white/10',
}
const STATUS_BADGE: Record<TaskStatus, string> = {
  todo: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  'in-progress': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  done: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  blocked: 'bg-red-500/10 text-red-400 border-red-500/20',
}

interface Props {
  tasks: Task[]
  onAdd: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  onUpdate: (id: string, updates: Partial<Task>) => void
  onDelete: (id: string) => void
}

function formatDeadline(dl: string) {
  const d = new Date(dl)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

function isOverdue(dl: string, status: TaskStatus) {
  return status !== 'done' && new Date(dl) < new Date()
}

export default function TaskManager({ tasks, onAdd, onUpdate, onDelete }: Props) {
  const [filter, setFilter] = useState<'all' | TaskStatus>('all')
  const [editing, setEditing] = useState<Task | null>(null)
  const [creating, setCreating] = useState(false)

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)
  const sorted = [...filtered].sort((a, b) => {
    const pi = PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority)
    if (pi !== 0) return pi
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
  })

  return (
    <div className="rounded-xl border" style={{ background: 'var(--card)', borderColor: 'var(--border)' }}>
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3">
          <span className="text-[13px] font-medium" style={{ color: 'var(--text)' }}>Task manager</span>
          <span className="text-[11px] px-2 py-0.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-300">
            {tasks.filter((t) => t.status !== 'done').length} open
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Filters */}
          {(['all', ...STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-[11px] px-2.5 py-1 rounded-full border capitalize transition-colors ${filter === s ? 'border-blue-500/30 bg-blue-500/10 text-blue-400' : 'border-white/10 hover:bg-white/5'}`}
              style={{ color: filter === s ? undefined : 'var(--text2)' }}
            >
              {s === 'all' ? `All (${tasks.length})` : s}
            </button>
          ))}
          <button
            onClick={() => { setCreating(true); setEditing(null) }}
            className="ml-2 text-[12px] px-3 py-1.5 rounded-lg font-medium text-white transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent)' }}
          >
            + New task
          </button>
        </div>
      </div>

      {/* Task list */}
      <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
        {sorted.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer group"
            onClick={() => { setEditing(task); setCreating(false) }}
          >
            {/* Checkbox */}
            <button
              onClick={(e) => { e.stopPropagation(); onUpdate(task.id, { status: task.status === 'done' ? 'todo' : 'done' }) }}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors ${task.status === 'done' ? 'bg-emerald-500 border-emerald-500' : 'border-white/20 hover:border-white/40'}`}
            >
              {task.status === 'done' && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3}><polyline points="20 6 9 17 4 12"/></svg>}
            </button>

            {/* Priority dot */}
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: PRIORITY_COLORS[task.priority] }} />

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className={`text-[13px] truncate ${task.status === 'done' ? 'line-through opacity-50' : ''}`} style={{ color: 'var(--text)' }}>
                {task.title}
              </div>
              {task.description && (
                <div className="text-[11px] truncate mt-0.5" style={{ color: 'var(--text3)' }}>{task.description}</div>
              )}
            </div>

            {/* Client tag */}
            {task.client && (
              <span className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0" style={{ background: 'var(--navy3)', color: 'var(--text2)' }}>{task.client}</span>
            )}

            {/* Assignee */}
            <span className="text-[11px] flex-shrink-0 w-10" style={{ color: 'var(--text2)' }}>{task.assignee}</span>

            {/* Deadline */}
            <span className="text-[11px] font-mono flex-shrink-0 w-24 text-right" style={{ color: isOverdue(task.deadline, task.status) ? 'var(--red)' : 'var(--text2)' }}>
              {new Date(task.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
            </span>

            {/* Status badge */}
            <span className={`text-[10px] px-2 py-0.5 rounded-full border capitalize flex-shrink-0 w-20 text-center ${STATUS_BADGE[task.status]}`}>
              {task.status}
            </span>

            {/* Delete */}
            <button
              onClick={(e) => { e.stopPropagation(); onDelete(task.id) }}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300 flex-shrink-0"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
            </button>
          </div>
        ))}
        {sorted.length === 0 && (
          <div className="px-5 py-8 text-center text-[13px]" style={{ color: 'var(--text3)' }}>No tasks found.</div>
        )}
      </div>

      {/* Edit / Create modal */}
      {(editing || creating) && (
        <TaskModal
          task={editing}
          onClose={() => { setEditing(null); setCreating(false) }}
          onSave={(data) => {
            if (editing) {
              onUpdate(editing.id, data)
            } else {
              onAdd(data as Omit<Task, 'id' | 'createdAt' | 'updatedAt'>)
            }
            setEditing(null)
            setCreating(false)
          }}
          onDelete={editing ? () => { onDelete(editing.id); setEditing(null) } : undefined}
        />
      )}
    </div>
  )
}

function TaskModal({
  task,
  onClose,
  onSave,
  onDelete,
}: {
  task: Task | null
  onClose: () => void
  onSave: (data: Partial<Task>) => void
  onDelete?: () => void
}) {
  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(task?.description ?? '')
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'medium')
  const [status, setStatus] = useState<TaskStatus>(task?.status ?? 'todo')
  const [deadline, setDeadline] = useState(task?.deadline ? task.deadline.slice(0, 16) : '')
  const [assignee, setAssignee] = useState(task?.assignee ?? 'Josh')
  const [client, setClient] = useState(task?.client ?? '')

  const handleSave = () => {
    if (!title.trim()) return
    onSave({ title, description, priority, status, deadline: deadline ? new Date(deadline).toISOString() : new Date().toISOString(), assignee, client: client || undefined })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60" />
      <div
        className="relative w-full max-w-lg rounded-2xl border p-6 mx-4"
        style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[16px] font-medium" style={{ color: 'var(--text)' }}>{task ? 'Edit task' : 'New task'}</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-white/5" style={{ color: 'var(--text2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title..." autoFocus
              className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
              style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Details..."
              className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors resize-none"
              style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>

          {/* Priority + Status row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Priority</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize"
                style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none capitalize"
                style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          {/* Deadline */}
          <div>
            <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Deadline</label>
            <input type="datetime-local" value={deadline} onChange={(e) => setDeadline(e.target.value)}
              className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
              style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
          </div>

          {/* Assignee + Client */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Assignee</label>
              <input value={assignee} onChange={(e) => setAssignee(e.target.value)}
                className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
                style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
            <div>
              <label className="block text-[12px] mb-1.5" style={{ color: 'var(--text2)' }}>Client (optional)</label>
              <input value={client} onChange={(e) => setClient(e.target.value)} placeholder="e.g. Andy"
                className="w-full rounded-lg px-3 py-2.5 text-[13px] border outline-none focus:border-blue-500/50 transition-colors"
                style={{ background: 'var(--navy3)', borderColor: 'var(--border)', color: 'var(--text)' }} />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
          {onDelete ? (
            <button onClick={onDelete} className="text-[12px] text-red-400 hover:text-red-300 transition-colors">Delete task</button>
          ) : <div />}
          <div className="flex items-center gap-2">
            <button onClick={onClose} className="text-[12px] px-4 py-2 rounded-lg border hover:bg-white/5 transition-colors" style={{ borderColor: 'var(--border)', color: 'var(--text2)' }}>Cancel</button>
            <button onClick={handleSave} className="text-[12px] px-4 py-2 rounded-lg font-medium text-white transition-opacity hover:opacity-90" style={{ background: 'var(--accent)' }}>
              {task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
