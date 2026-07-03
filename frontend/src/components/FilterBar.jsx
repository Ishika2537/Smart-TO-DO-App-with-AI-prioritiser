const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'urgent', label: 'Urgent' },
  { key: 'normal', label: 'Normal' },
  { key: 'low', label: 'Low' },
]

export default function FilterBar({ active, onChange, counts }) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {FILTERS.map(f => {
        const isActive = active === f.key
        return (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            style={{
              padding: '0.4rem 0.85rem',
              borderRadius: 999,
              fontSize: '0.78rem',
              fontWeight: 500,
              border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border)'}`,
              background: isActive ? 'var(--accent-glow)' : 'transparent',
              color: isActive ? 'var(--accent-light)' : 'var(--text-muted)',
              display: 'flex', alignItems: 'center', gap: '0.4rem'
            }}
          >
            {f.label}
            <span style={{
              fontSize: '0.68rem', opacity: 0.8,
              background: isActive ? 'rgba(124,109,250,0.25)' : 'var(--surface2)',
              padding: '0.05rem 0.4rem', borderRadius: 999
            }}>
              {counts[f.key] ?? 0}
            </span>
          </button>
        )
      })}
    </div>
  )
}
