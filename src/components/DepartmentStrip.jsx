import React from 'react'
import { DEPT_COLORS } from './CellRenderers.jsx'

export default function DepartmentStrip({ employees, activeDept, onSelect }) {
  const total = employees.length
  const counts = {}
  employees.forEach((e) => {
    counts[e.department] = (counts[e.department] || 0) + 1
  })
  const depts = Object.keys(counts).sort((a, b) => counts[b] - counts[a])

  return (
    <div className="dept-strip">
      <div className="dept-strip-bar">
        {depts.map((d) => {
          const pct = (counts[d] / total) * 100
          const isDimmed = activeDept && activeDept !== d
          return (
            <button
              key={d}
              className="dept-strip-segment"
              style={{
                width: `${pct}%`,
                background: DEPT_COLORS[d],
                opacity: isDimmed ? 0.28 : 1
              }}
              onClick={() => onSelect(activeDept === d ? null : d)}
              title={`${d}: ${counts[d]} people (${pct.toFixed(0)}%)`}
            />
          )
        })}
      </div>
      <div className="dept-strip-legend">
        {depts.map((d) => (
          <button
            key={d}
            className="dept-legend-item"
            onClick={() => onSelect(activeDept === d ? null : d)}
            style={{ opacity: activeDept && activeDept !== d ? 0.4 : 1 }}
          >
            <span className="dept-legend-dot" style={{ background: DEPT_COLORS[d] }} />
            {d}
            <span className="dept-legend-count">{counts[d]}</span>
          </button>
        ))}
        {activeDept && (
          <button className="dept-legend-clear" onClick={() => onSelect(null)}>
            Clear filter ×
          </button>
        )}
      </div>
    </div>
  )
}
