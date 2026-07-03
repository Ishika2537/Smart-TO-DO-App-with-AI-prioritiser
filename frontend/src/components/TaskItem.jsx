import { Check, Trash2 } from 'lucide-react'

const PRIORITY_STYLES = {
  urgent: { color: 'var(--urgent)', bg: 'var(--urgent-bg)', label: 'Urgent' },
  normal: { color: 'var(--normal)', bg: 'var(--normal-bg)', label: 'Normal' },
  low:    { color: 'var(--low)', bg: 'var(--low-bg)', label: 'Low' },
}

export default function TaskItem({ task, onToggle, onDelete }) {
  const style = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.normal

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '0.75rem',
      padding: '0.85rem 1rem',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      opacity: task.completed ? 0.55 : 1,
      transition: 'opacity 0.2s'
    }}>
      <button
        onClick={() => onToggle(task.id)}
        style={{
          width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
          border: `1.5px solid ${task.completed ? 'var(--accent)' : 'var(--border)'}`,
          background: task.completed ? 'var(--accent)' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        {task.completed && <Check size={12} color="#fff" />}
      </button>

      <span style={{
        flex: 1, fontSize: '0.88rem', color: 'var(--text)',
        textDecoration: task.completed ? 'line-through' : 'none'
      }}>
        {task.title}
      </span>

      <span style={{
        fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.6rem',
        borderRadius: 999, color: style.color, background: style.bg,
        flexShrink: 0, textTransform: 'uppercase', letterSpacing: '0.03em'
      }}>
        {style.label}
      </span>

      <button
        onClick={() => onDelete(task.id)}
        style={{
          width: 28, height: 28, borderRadius: 8, flexShrink: 0,
          background: 'transparent', display: 'flex',
          alignItems: 'center', justifyContent: 'center'
        }}
        onMouseOver={e => e.currentTarget.style.background = 'var(--urgent-bg)'}
        onMouseOut={e => e.currentTarget.style.background = 'transparent'}
      >
        <Trash2 size={14} color="var(--text-dim)" />
      </button>
    </div>
  )
}
