import React, { useState } from 'react'
import Column from './Column'
import TaskModal from './TaskModal'
import { useTaskStore } from '../stores/useTaskStore'

const columnMeta = [{ id:'todo', title:'To Do' }, { id:'inprogress', title:'In Progress' }, { id:'done', title:'Done' }]

export default function Board(){
  const columns = useTaskStore(s => s.columns)
  const tasks = useTaskStore(s => s.tasks)
  const addTask = useTaskStore(s => s.addTask)
  const moveTask = useTaskStore(s => s.moveTask)
  const updateTask = useTaskStore(s => s.updateTask)
  const deleteTask = useTaskStore(s => s.deleteTask)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const openNew = (colId)=>{ setEditingId({ mode:'new', colId }); setModalOpen(true) }
  const openEdit = (id)=>{ setEditingId({ mode:'edit', id }); setModalOpen(true) }

  const handleSave = (payload)=>{
    if(editingId.mode === 'new') addTask(editingId.colId, payload)
    else if(editingId.mode === 'edit') updateTask(editingId.id, payload)
  }

  const handleDropOnColumn = (taskId, toCol) => {
    // find source col
    const srcCol = Object.keys(columns).find(k => columns[k].includes(taskId))
    if(!srcCol) return
    if(srcCol === toCol) return
    moveTask(srcCol, toCol, taskId, 0)
  }

  const handleDelete = (id)=> deleteTask(id)

  return (
    <div>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        {columnMeta.map(c=> (
          <div key={c.id} style={{display:'flex',flexDirection:'column',gap:8}}>
            <button className="btn small" onClick={()=>openNew(c.id)}>+ Add to {c.title}</button>
          </div>
        ))}
      </div>

      <div className="board">
        {columnMeta.map(col=> (
          <Column key={col.id} id={col.id} title={col.title} taskIds={columns[col.id]} tasksMap={tasks}
            onDropOnColumn={handleDropOnColumn}
            onEditTask={(tid)=>openEdit(tid)}
            onDeleteTask={(tid)=>handleDelete(tid)} />
        ))}
      </div>

      <TaskModal visible={modalOpen} onClose={()=>setModalOpen(false)} onSave={handleSave} initial={editingId && editingId.mode==='edit' ? tasks[editingId.id] : {}} />

    </div>
  )
}
