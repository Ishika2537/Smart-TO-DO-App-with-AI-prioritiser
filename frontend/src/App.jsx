import { useState, useEffect, useMemo } from 'react'
import { Sparkles } from 'lucide-react'
import TaskInput from './components/TaskInput'
import FilterBar from './components/FilterBar'
import TaskList from './components/TaskList'

const API = 'http://localhost:8000/api'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  const loadTasks = async () => {
    const res = await fetch(`${API}/tasks`)
    const data = await res.json()
    setTasks(data)
    setLoading(false)
  }

  useEffect(() => { loadTasks() }, [])

  const addTask = async (title) => {
    const res = await fetch(`${API}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    })
    const newTask = await res.json()
    setTasks(prev => [newTask, ...prev])
  }

  const toggleTask = async (id) => {
    const res = await fetch(`${API}/tasks/${id}`, { method: 'PATCH' })
    const updated = await res.json()
    setTasks(prev => prev.map(t => t.id === id ? updated : t))
  }

  const deleteTask = async (id) => {
    await fetch(`${API}/tasks/${id}`, { method: 'DELETE' })
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const counts = useMemo(() => ({
    all: tasks.length,
    urgent: tasks.filter(t => t.priority === 'urgent').length,
    normal: tasks.filter(t => t.priority === 'normal').length,
    low: tasks.filter(t => t.priority === 'low').length,
  }), [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'all') return tasks
    return tasks.filter(t => t.priority === filter)
  }, [tasks, filter])

  return (
    <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '3rem 1.5rem' }}>
      <div style={{ width: '100%', maxWidth: 560 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10, background: 'var(--accent-glow)',
            border: '1px solid var(--accent)', display: 'flex',
            alignItems: 'center', justifyContent: 'center'
          }}>
            <Sparkles size={16} color="var(--accent-light)" />
          </div>
          <h1 style={{ fontFamily: 'Sora, sans-serif', fontSize: '1.4rem', fontWeight: 700 }}>
            Smart To-Do
          </h1>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          Add a task — AI automatically labels its priority.
        </p>

        <div style={{ marginBottom: '1.25rem' }}>
          <TaskInput onAdd={addTask} />
        </div>

        <div style={{ marginBottom: '1.25rem' }}>
          <FilterBar active={filter} onChange={setFilter} counts={counts} />
        </div>

        {loading ? (
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', textAlign: 'center', padding: '2rem 0' }}>
            Loading tasks...
          </p>
        ) : (
          <TaskList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />
        )}
      </div>
    </div>
  )
}
