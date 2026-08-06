import React from 'react'

export default function StatCards({ employees }) {
  const total = employees.length
  const active = employees.filter((e) => e.isActive).length
  const avgSalary = total ? employees.reduce((s, e) => s + e.salary, 0) / total : 0
  const avgPerf = total ? employees.reduce((s, e) => s + e.performanceRating, 0) / total : 0

  const stats = [
    { label: 'Headcount', value: total, sub: `${active} active` },
    { label: 'Active rate', value: total ? `${Math.round((active / total) * 100)}%` : '—', sub: `${total - active} inactive` },
    { label: 'Avg. salary', value: `$${Math.round(avgSalary).toLocaleString('en-US')}`, sub: 'per year' },
    { label: 'Avg. performance', value: avgPerf.toFixed(2), sub: 'out of 5.00' }
  ]

  return (
    <div className="stat-row">
      {stats.map((s) => (
        <div className="stat-card" key={s.label}>
          <div className="stat-label">{s.label}</div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-sub">{s.sub}</div>
        </div>
      ))}
    </div>
  )
}
