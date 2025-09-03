// simple CSV export for tasks
export function exportCSV(tasks){
  const rows = [['id','title','description','user','createdAt']]
  Object.values(tasks).forEach(t=> rows.push([t.id, `"${t.title.replace(/"/g,'""') }"`, `"${(t.description||'').replace(/"/g,'""')}"`, t.user, t.createdAt]))
  return rows.map(r=> r.join(',')).join('\n')
}
