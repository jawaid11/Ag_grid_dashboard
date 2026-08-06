# Workforce Dashboard

A simple employee dashboard built with React, Vite, and AG Grid.

## Run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build

```bash
npm run build
npm run preview
```

## What it does

- shows employee data in an AG Grid table
- supports search, filters, sorting, and pagination
- shows custom badges for skills, status, and performance
- lets you export the table to CSV
- lets you filter by department using the top strip

## Main files

- `src/App.jsx` — app layout and grid configuration
- `src/components/CellRenderers.jsx` — custom cell badge rendering
- `src/components/DepartmentStrip.jsx` — department filter strip
- `src/components/StatCards.jsx` — summary cards
- `src/data/employees.json` — sample employee data

## Notes

This app runs entirely in the browser and does not use a backend.
