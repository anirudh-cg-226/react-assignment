
function FilterButtons({ current, onChange }) {
  const filters = ['all', 'todo', 'completed']
  return (
    <div className='filters'>
      {filters.map(f => (
        <button key={f} onClick={() => onChange(f)} className={current === f ? 'active' : ''}>
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}

export default FilterButtons
