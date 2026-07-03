import { useState } from 'react'
import { Plus, Loader } from 'lucide-react'

export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    const title = value.trim()
    if (!title || loading) return
    setLoading(true)
    await onAdd(title)
    setValue('')
    setLoading(false)
  }

  return (
    <div style={{
      display: 'flex', gap: '0.6rem', alignItems: 'center',
      background: 'var(--surface2)', border: '1px solid var(--border)',
      borderRadius: 14, padding: '0.4rem 0.4rem 0.4rem 1rem'
    }}>
      <input
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter') handleSubmit() }}
        placeholder="Add a task — AI will prioritise it..."
        disabled={loading}
        style={{
          flex: 1, background: 'transparent', border: 'none',
          color: 'var(--text)', fontSize: '0.9rem', padding: '0.5rem 0'
        }}
      />
      <button
        onClick={handleSubmit}
        disabled={!value.trim() || loading}
        style={{
          width: 38, height: 38, borderRadius: 10, flexShrink: 0,
          background: value.trim() && !loading ? 'var(--accent)' : 'var(--surface)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}
      >
        {loading
          ? <Loader size={16} color="var(--text-muted)" style={{ animation: 'spin 1s linear infinite' }} />
          : <Plus size={18} color={value.trim() ? '#fff' : 'var(--text-dim)'} />
        }
      </button>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
