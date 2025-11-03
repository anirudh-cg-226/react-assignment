import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskList from './TaskList'

const sampleTasks = [
  { id: 1, text: 'First', completed: false, dueDate: '2025-10-10', priority: 'Low' },
  { id: 2, text: 'Second', completed: true, dueDate: '', priority: 'High' },
]

test('renders tasks and responds to toggle and delete', async () => {
  const user = userEvent.setup()
  const onToggle = vi.fn()
  const onDelete = vi.fn()
  const onEdit = vi.fn()

  render(<TaskList tasks={sampleTasks} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />)

  expect(screen.getByText('First')).toBeInTheDocument()
  expect(screen.getByText('Second')).toBeInTheDocument()

  const checkbox = screen.getAllByRole('checkbox')[0]
  await user.click(checkbox)
  expect(onToggle).toHaveBeenCalledWith(1)

  const deleteButtons = screen.getAllByRole('button', { name: /delete/i })
  if (deleteButtons.length) {
    await user.click(deleteButtons[0])
    expect(onDelete).toHaveBeenCalled()
  }
})
