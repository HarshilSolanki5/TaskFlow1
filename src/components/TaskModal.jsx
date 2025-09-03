import React, { useState, useEffect } from 'react'

export default function TaskModal({ visible, onClose, onSave, initial={} }){
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  useEffect(()=>{ setTitle(initial.title||''); setDescription(initial.description||'') },[initial])
  if(!visible) return null
  return (
    <div style={{position:'fixed',inset:0,display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(0,0,0,0.5)'}}>
      <div style={{width:420,background:'#071224',padding:18,borderRadius:12}}>
        <h3 style={{marginTop:0}}> {initial.id? 'Edit Task' : 'New Task'} </h3>
        <div className="form-row">
          <label>Title</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} />
        </div>
        <div className="form-row">
          <label>Description</label>
          <textarea className="input" rows={4} value={description} onChange={e=>setDescription(e.target.value)} />
        </div>
        <div style={{Display:'flex',justifyContent:'flex-end',gap:8}}>
          <button className="btn small" onClick={onClose} style={{background:'transparent',border:'1px solid rgba(255,255,255,0.06)'}}>Cancel</button>
          <button className="btn small" onClick={()=>{ if(!title.trim()) return alert('Title required'); onSave({ title:title.trim(), description }); onClose(); }}>Save</button>
        </div>
      </div>
    </div>
  )
}
