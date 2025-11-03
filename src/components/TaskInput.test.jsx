import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import TaskInput from './TaskInput'

test('calls onAdd with text, due date and priority when submitted', async () => {
  const user = userEvent.setup()
  const onAdd = vi.fn()
  render(<TaskInput onAdd={onAdd} />)

  const input = screen.getByLabelText(/task description/i)
  const date = screen.getByLabelText(/due date/i)
  const select = screen.getByLabelText(/priority/i)
  const button = screen.getByRole('button', { name: /add/i })

  await user.type(input, 'Buy milk')
  await user.type(date, '2025-12-01')
  await user.selectOptions(select, 'High')
  await user.click(button)

  expect(onAdd).toHaveBeenCalledTimes(1)
  expect(onAdd).toHaveBeenCalledWith(expect.objectContaining({ text: 'Buy milk', dueDate: '2025-12-01', priority: 'High' }))
})
