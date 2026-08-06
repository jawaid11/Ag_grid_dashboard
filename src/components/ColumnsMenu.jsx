import React, { useEffect, useRef, useState } from 'react'

export default function ColumnsMenu({ columns, hiddenCols, onToggle }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const visibleCount = columns.filter((c) => !hiddenCols.has(c.field)).length

  return (
    <div className="columns-menu" ref={ref}>
      <button className="btn-columns" onClick={() => setOpen((o) => !o)}>
        Columns <span className="columns-count">{visibleCount + 1}</span>
      </button>
      {open && (
        <div className="columns-panel">
          <div className="columns-panel-title">Show columns</div>
          {columns.map((c) => (
            <label key={c.field} className="columns-panel-item">
              <input type="checkbox" checked={!hiddenCols.has(c.field)} onChange={() => onToggle(c.field)} />
              {c.headerName}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
