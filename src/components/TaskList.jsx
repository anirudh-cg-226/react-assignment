
import { useState } from 'react'

function PriorityBadge({ level }) {
  const colors = { Low: '#6bbf59', Medium: '#f0b429', High: '#e34850' }
  return (
    <span style={{ background: colors[level] || '#ccc', color: 'white', padding: '2px 6px', borderRadius: 6, fontSize: '0.75rem' }}>
      {level}
    </span>
  )
}

function TaskList({ tasks, onDelete, onToggle, onEdit }) {
  const [editing, setEditing] = useState(null)
  const [editText, setEditText] = useState('')

  const startEdit = t => {
    setEditing(t.id)
    setEditText(t.text)
  }

  const submitEdit = id => {
    if (editText.trim()) {
      onEdit(id, { text: editText.trim() })
      setEditing(null)
      setEditText('')
    }
  }

  return (
    <ul className='task-list'>
      {tasks.map(t => (
        <li key={t.id} className={t.completed ? 'done' : ''}>
          <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flex: 1 }}>
            <input type='checkbox' checked={t.completed} onChange={() => onToggle(t.id)} aria-label={`Mark ${t.text} completed`} />
            <div style={{ flex: 1 }}>
              {editing === t.id ? (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input value={editText} onChange={e => setEditText(e.target.value)} />
                  <button onClick={() => submitEdit(t.id)}>Save</button>
                  <button onClick={() => setEditing(null)}>Cancel</button>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span onDoubleClick={() => startEdit(t)} style={{ cursor: 'text' }}>{t.text}</span>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {t.dueDate ? <small style={{ color: '#666' }}>{t.dueDate}</small> : null}
                    <PriorityBadge level={t.priority} />
                  </div>
                </div>
              )}
            </div>
          </div>
          <button onClick={() => onDelete(t.id)} aria-label={`Delete ${t.text}`}>✕</button>
        </li>
      ))}
    </ul>
  )
}

export default TaskList
