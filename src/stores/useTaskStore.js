import {create} from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuidv4 } from 'uuid'

const initialColumns = { todo: [], inprogress: [], done: [] }

export const useTaskStore = create(persist((set, get) => ({
  columns: initialColumns,
  tasks: {},

  addTask: (colId, { title, description, user }) => {
    const id = uuidv4()
    const task = { id, title, description: description || '', user: user || 'Anonymous', createdAt: Date.now() }
    set(state => ({
      tasks: { ...state.tasks, [id]: task },
      columns: { ...state.columns, [colId]: [id, ...state.columns[colId]] }
    }))
    return id
  },

  updateTask: (id, patch) => set(state => ({ tasks: { ...state.tasks, [id]: { ...state.tasks[id], ...patch } } })),

  deleteTask: (id) => set(state => {
    const newTasks = { ...get().tasks }
    delete newTasks[id]
    const newColumns = Object.fromEntries(Object.entries(get().columns).map(([k, arr]) => [k, arr.filter(x => x !== id)]))
    return { tasks: newTasks, columns: newColumns }
  }),

  moveTask: (fromCol, toCol, taskId, toIndex = 0) => set(state => {
    const fromList = Array.from(state.columns[fromCol])
    const toList = Array.from(state.columns[toCol])
    const idx = fromList.indexOf(taskId)
    if (idx > -1) fromList.splice(idx, 1)
    toList.splice(toIndex, 0, taskId)
    return { columns: { ...state.columns, [fromCol]: fromList, [toCol]: toList } }
  }),

  reorderWithin: (colId, startIndex, endIndex) => set(state => {
    const list = Array.from(state.columns[colId])
    const [removed] = list.splice(startIndex, 1)
    list.splice(endIndex, 0, removed)
    return { columns: { ...state.columns, [colId]: list } }
  }),

  reset: () => set({ columns: initialColumns, tasks: {} })
}), { name: 'taskflow-storage' }))
