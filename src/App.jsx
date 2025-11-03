
import { useState, useEffect, useMemo } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import FilterButtons from './components/FilterButtons'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks') || '[]')
    } catch (e) {
      return []
    }
  })
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks))
    } catch (e) {
    }
  }, [tasks])

  const addTask = ({ text, dueDate = '', priority = 'Medium' }) =>
    setTasks(prev => [...prev, { id: Date.now(), text, completed: false, dueDate, priority }])

  const deleteTask = id => setTasks(prev => prev.filter(t => t.id !== id))
  const toggleTask = id => setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  const clearCompleted = () => setTasks(prev => prev.filter(t => !t.completed))
  const editTask = (id, updates) => setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updates } : t)))

  const filtered = tasks.filter(
    t => filter === 'all' || (filter === 'completed' && t.completed) || (filter === 'todo' && !t.completed)
  )

  const counts = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  }), [tasks])

  return (
    <div className='container'>
      <h1>Task Manager</h1>
      <p style={{ textAlign: 'center', marginTop: '-0.5rem', color: '#666' }}>
        {counts.todo} remaining • {counts.completed} completed
      </p>

      <TaskInput onAdd={addTask} />
      <FilterButtons current={filter} onChange={setFilter} />
      <TaskList tasks={filtered} onDelete={deleteTask} onToggle={toggleTask} onEdit={editTask} />
      <button className='clear' onClick={clearCompleted} aria-label='Clear completed tasks'>Clear Completed</button>
    </div>
  )
}

export default App
