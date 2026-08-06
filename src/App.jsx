import React, { useMemo, useRef, useState, useCallback } from 'react'
import { AgGridReact } from 'ag-grid-react'
import 'ag-grid-community/styles/ag-grid.css'
import 'ag-grid-community/styles/ag-theme-alpine.css'

import employeesRaw from './data/employees.json'
import StatCards from './components/StatCards.jsx'
import DepartmentStrip from './components/DepartmentStrip.jsx'
import ColumnsMenu from './components/ColumnsMenu.jsx'
import {
  DepartmentCell,
  StatusCell,
  PerformanceCell,
  SalaryCell,
  SkillsCell,
  ManagerCell
} from './components/CellRenderers.jsx'
import './App.css'

// Columns hidden by default to keep the initial view uncluttered.
// Anything in here is still reachable through the "Columns" menu.
const DEFAULT_HIDDEN = ['id', 'age', 'hireDate', 'location', 'projectsCompleted']

export default function App() {
  const gridRef = useRef(null)
  const [quickFilter, setQuickFilter] = useState('')
  const [activeDept, setActiveDept] = useState(null)

  const columnDefs = useMemo(
    () => [
      { field: 'id', headerName: 'ID', width: 70, minWidth: 70, filter: 'agNumberColumnFilter', hide: true },
      {
        field: 'firstName',
        headerName: 'Employee',
        minWidth: 210,
        flex: 1.3,
        pinned: 'left',
        valueGetter: (p) => `${p.data.firstName} ${p.data.lastName}`,
        cellRenderer: (p) => (
          <div style={{ lineHeight: 1.3, padding: '4px 0' }}>
            <div style={{ fontWeight: 600 }}>{p.value}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-soft)' }}>{p.data.email}</div>
          </div>
        ),
        filterValueGetter: (p) => `${p.data.firstName} ${p.data.lastName}`
      },
      { field: 'department', headerName: 'Department', minWidth: 150, width: 150, cellRenderer: DepartmentCell },
      { field: 'position', headerName: 'Position', minWidth: 200, flex: 1 },
      { field: 'manager', headerName: 'Manager', minWidth: 170, width: 170, cellRenderer: ManagerCell },
      {
        field: 'salary',
        headerName: 'Salary',
        minWidth: 130,
        width: 130,
        filter: 'agNumberColumnFilter',
        cellRenderer: SalaryCell,
        type: 'rightAligned'
      },
      {
        field: 'performanceRating',
        headerName: 'Performance',
        minWidth: 160,
        width: 160,
        filter: 'agNumberColumnFilter',
        cellRenderer: PerformanceCell
      },
      {
        field: 'projectsCompleted',
        headerName: 'Projects',
        minWidth: 110,
        width: 110,
        filter: 'agNumberColumnFilter',
        type: 'rightAligned',
        hide: true
      },
      { field: 'age', headerName: 'Age', minWidth: 90, width: 90, filter: 'agNumberColumnFilter', type: 'rightAligned', hide: true },
      { field: 'location', headerName: 'Location', minWidth: 140, width: 140, hide: true },
      {
        field: 'hireDate',
        headerName: 'Hire date',
        minWidth: 140,
        width: 140,
        filter: 'agDateColumnFilter',
        valueFormatter: (p) => new Date(p.value).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
        hide: true
      },
      { field: 'skills', headerName: 'Skills', minWidth: 260, flex: 1.4, cellRenderer: SkillsCell, filter: false, sortable: false },
      {
        field: 'isActive',
        headerName: 'Status',
        minWidth: 100,
        width: 100,
        cellRenderer: StatusCell,
        filter: 'agSetColumnFilter',
        filterParams: { values: [true, false], valueFormatter: (p) => (p.value ? 'Active' : 'Inactive') }
      }
    ],
    []
  )

  const defaultColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
      filter: true,
      floatingFilter: true,
      suppressHeaderMenuButton: false,
      suppressFloatingFilterButton: true
    }),
    []
  )

  const toggleableColumns = useMemo(
    () => columnDefs.filter((c) => c.field !== 'firstName').map((c) => ({ field: c.field, headerName: c.headerName, hide: !!c.hide })),
    [columnDefs]
  )

  const [hiddenCols, setHiddenCols] = useState(new Set(DEFAULT_HIDDEN))

  const isExternalFilterPresent = useCallback(() => !!activeDept, [activeDept])
  const doesExternalFilterPass = useCallback((node) => (activeDept ? node.data.department === activeDept : true), [activeDept])

  // Columns keep their own defined widths — the grid scrolls horizontally
  // if needed rather than squeezing every column to fit the viewport.
  const onGridReady = useCallback(() => {}, [])

  const handleToggleColumn = (field) => {
    setHiddenCols((prev) => {
      const next = new Set(prev)
      const willHide = !next.has(field)
      if (willHide) next.add(field)
      else next.delete(field)
      gridRef.current?.api?.setColumnsVisible([field], !willHide)
      return next
    })
  }

  const handleSelectDept = (dept) => {
    setActiveDept(dept)
    // re-run external filter on next tick
    setTimeout(() => gridRef.current?.api?.onFilterChanged(), 0)
  }

  const handleExportCsv = () => {
    gridRef.current?.api?.exportDataAsCsv({
      fileName: 'workforce-export.csv',
      columnKeys: [
        'id',
        'firstName',
        'department',
        'position',
        'manager',
        'salary',
        'performanceRating',
        'projectsCompleted',
        'age',
        'location',
        'hireDate',
        'isActive'
      ]
    })
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <div className="app-eyebrow">FactWise · People Analytics</div>
          <h1 className="app-title">Workforce Dashboard</h1>
        </div>
        <div className="app-header-actions">
          <input
            className="search-input"
            placeholder="Search name, role, skill…"
            value={quickFilter}
            onChange={(e) => setQuickFilter(e.target.value)}
          />
          <ColumnsMenu columns={toggleableColumns} hiddenCols={hiddenCols} onToggle={handleToggleColumn} />
          <button className="btn-export" onClick={handleExportCsv}>
            Export CSV
          </button>
        </div>
      </header>

      <DepartmentStrip employees={employeesRaw} activeDept={activeDept} onSelect={handleSelectDept} />

      <StatCards employees={activeDept ? employeesRaw.filter((e) => e.department === activeDept) : employeesRaw} />

      <div className="ag-theme-alpine wf-grid grid-wrap" style={{ overflowX: 'auto' }}>
        <AgGridReact
          ref={gridRef}
          rowData={employeesRaw}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          quickFilterText={quickFilter}
          isExternalFilterPresent={isExternalFilterPresent}
          doesExternalFilterPass={doesExternalFilterPass}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 50]}
          animateRows={true}
          rowSelection="multiple"
          onGridReady={onGridReady}
          domLayout="autoHeight"
        />
      </div>

      <footer className="app-footer">Client-side rendering · AG Grid Community · {employeesRaw.length} records loaded</footer>
    </div>
  )
}
