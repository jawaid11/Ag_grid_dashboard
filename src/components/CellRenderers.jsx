import React from 'react'

export const DEPT_COLORS = {
  Engineering: 'var(--dept-engineering)',
  Marketing: 'var(--dept-marketing)',
  Sales: 'var(--dept-sales)',
  HR: 'var(--dept-hr)',
  Finance: 'var(--dept-finance)'
}

export function DepartmentCell({ value }) {
  const color = DEPT_COLORS[value] || 'var(--ink-soft)'
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontWeight: 500 }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      {value}
    </span>
  )
}

export function StatusCell({ value }) {
  const active = value === true
  return (
    <span
      style={{
        display: 'inline-flex',
        justifyContent: 'center',
        width: 'auto',
        margin: '-8px',
        minWidth: 86,
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        background: active ? 'var(--accent-soft)' : 'var(--alert-soft)',
        color: active ? 'var(--accent)' : 'var(--alert)',
        boxSizing: 'border-box'
      }}
    >
      {active ? 'Active' : 'Inactive'}
    </span>
  )
}

export function PerformanceCell({ value }) {
  const pct = Math.min(100, (value / 5) * 100)
  const tone = value >= 4.4 ? 'var(--accent)' : value >= 4.0 ? '#B08A2E' : 'var(--alert)'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: '100%' }}>
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, width: 28 }}>{value.toFixed(1)}</span>
      <div style={{ flex: 1, height: 5, background: 'var(--line-soft)', borderRadius: 3, overflow: 'hidden', maxWidth: 70 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: tone, borderRadius: 3 }} />
      </div>
    </div>
  )
}

export function SalaryCell({ value }) {
  return (
    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--ink)' }}>
      ${value.toLocaleString('en-US')}
    </span>
  )
}

export function SkillsCell({ value }) {
  if (!value) return null
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'center', height: '80%', overflow: 'hidden', marginTop: 4 }}>
      {value.slice(0, 2).map((s) => (
        <span
          key={s}
          style={{
            fontSize: 11,
            padding: '2px 8px',
            borderRadius: 12,
            background: '#F1F3F4',
            color: 'var(--ink-soft)',
            whiteSpace: 'nowrap'
          }}
        >
          {s}
        </span>
      ))}
      {value.length > 2 && (
        <span style={{ fontSize: 11, color: 'var(--ink-soft)' }}>+{value.length - 2}</span>
      )}
    </div>
  )
}

export function ManagerCell({ value }) {
  if (!value) {
    return <span style={{ color: 'var(--ink-soft)', fontStyle: 'italic', fontSize: 12.5 }}>— none —</span>
  }
  return <span>{value}</span>
}
