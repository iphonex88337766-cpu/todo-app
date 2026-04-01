const FILTERS = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행중' },
  { value: 'completed', label: '완료' },
]

const SORTS = [
  { value: 'created', label: '생성순' },
  { value: 'due', label: '마감일순' },
  { value: 'priority', label: '우선순위순' },
]

export default function TodoFilter({ filter, sort, onFilterChange, onSortChange, counts, onClearCompleted }) {
  return (
    <div className="todo-filter">
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            key={f.value}
            className={`filter-tab ${filter === f.value ? 'active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
            <span className="filter-count">{counts[f.value]}</span>
          </button>
        ))}
      </div>
      <div className="filter-actions">
        <select
          className="sort-select"
          value={sort}
          onChange={e => onSortChange(e.target.value)}
          aria-label="정렬 기준"
        >
          {SORTS.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        {counts.completed > 0 && (
          <button className="clear-btn" onClick={onClearCompleted}>
            완료 삭제
          </button>
        )}
      </div>
    </div>
  )
}
