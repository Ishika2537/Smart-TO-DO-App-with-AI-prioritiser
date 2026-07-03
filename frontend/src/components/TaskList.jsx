import TaskItem from './TaskItem'
import { ClipboardList } from 'lucide-react'

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', padding: '3rem 1rem', gap: '0.75rem',
        color: 'var(--text-dim)'
      }}>
        <ClipboardList size={32} color="var(--text-dim)" />
        <p style={{ fontSize: '0.85rem' }}>No tasks here yet</p>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  )
}
