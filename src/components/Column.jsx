import React from 'react'
import TaskCard from './TaskCard'
import { format } from 'date-fns'

export default function Column({ id, title, taskIds, tasksMap, onDropOnColumn, onReorderWithin, onEditTask, onDeleteTask }){
  const handleDragOver = (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' }
  const handleDrop = (e) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('text/plain')
    if(!taskId) return
    onDropOnColumn(taskId, id)
  }

  return (
    <div className="column" onDragOver={handleDragOver} onDrop={handleDrop}>
      <h3>{title} <span style={{fontSize:13,opacity:0.7}}>{taskIds.length}</span></h3>
      <div>
        {taskIds.map((tid, idx) => (
          <TaskCard key={tid} task={tasksMap[tid]} onEdit={()=>onEditTask(tid)} onDelete={()=>onDeleteTask(tid)} />
        ))}
      </div>
    </div>
  )
}
