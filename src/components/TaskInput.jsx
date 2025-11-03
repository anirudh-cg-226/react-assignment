
import { useState } from 'react'

function TaskInput({ onAdd }) {
  const [text, setText] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [priority, setPriority] = useState('Medium')

  const submit = e => {
    e.preventDefault()
    if (text.trim()) {
      onAdd({ text: text.trim(), dueDate, priority })
      setText('')
      setDueDate('')
      setPriority('Medium')
    }
  }

  return (
    <form onSubmit={submit} className='task-input' aria-label='Add task form'>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder='Add task...'
        aria-label='Task description'
      />
      <input type='date' value={dueDate} onChange={e => setDueDate(e.target.value)} aria-label='Due date' />
      <select value={priority} onChange={e => setPriority(e.target.value)} aria-label='Priority'>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <button type='submit'>Add</button>
    </form>
  )
}

export default TaskInput
