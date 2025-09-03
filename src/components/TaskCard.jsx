import React from 'react'

export default function TaskCard({ task, onEdit, onDelete }){
  if(!task) return null
  return (
    <div className="task" draggable
      onDragStart={e=>{ e.dataTransfer.setData('text/plain', task.id) }}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <strong>{task.title}</strong>
        <div style={{display:'flex',gap:8}}>
          <button className="small" onClick={onEdit}>Edit</button>
          <button className="small" onClick={onDelete}>Del</button>
        </div>
      </div>
      <div style={{marginTop:6,fontSize:13,color:'var(--muted)'}}>{task.description}</div>
    </div>
  )
}
