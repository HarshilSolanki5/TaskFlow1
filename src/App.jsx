import React, { useState } from 'react'
import Board from './components/Board'
import { useTaskStore } from './stores/useTaskStore'
import { exportCSV } from './utils/csv'

export default function App(){
  const reset = useTaskStore(s=>s.reset)
  const tasks = useTaskStore(s=>s.tasks)
  const columns = useTaskStore(s=>s.columns)
  const [query, setQuery] = useState('')

  const handleExport = ()=>{
    const csv = exportCSV(tasks)
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'taskflow-tasks.csv'; a.click(); URL.revokeObjectURL(url)
  }

  const handleImport = (e)=>{
    const f = e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = () => { alert('CSV import is not implemented in this starter — you can parse and add tasks via useTaskStore.addTask.') }
    reader.readAsText(f)
  }

  return (
    <div className="app">
      <div className="header">
        <div className="logo"><h1>TaskFlow</h1><div style={{color:'var(--muted)'}}>Light Kanban</div></div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <input className="search" placeholder="Search tasks..." value={query} onChange={e=>setQuery(e.target.value)} />
          <div className="controls">
            <button className="btn small" onClick={handleExport}>Export CSV</button>
            <label className="btn small" style={{cursor:'pointer'}}>
              Import
              <input type="file" accept=".csv" onChange={handleImport} style={{display:'none'}} />
            </label>
            <button className="btn small" onClick={()=>{ if(confirm('Reset all data?')) reset() }}>Reset</button>
          </div>
        </div>
      </div>

      <Board />

      <div className="footer">Built with React + Vite • Local persistence via Zustand persist</div>
    </div>
  )
}
