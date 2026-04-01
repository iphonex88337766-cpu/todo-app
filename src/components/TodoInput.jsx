import { useState } from 'react'

const PRIORITIES = [
  { value: 'low', label: '낮음', color: 'var(--priority-low)' },
  { value: 'medium', label: '보통', color: 'var(--priority-medium)' },
  { value: 'high', label: '높음', color: 'var(--priority-high)' },
]

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')
  const [expanded, setExpanded] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onAdd({ text, priority, dueDate })
    setText('')
    setPriority('medium')
    setDueDate('')
    setExpanded(false)
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          className="todo-text-input"
          type="text"
          placeholder="새 할 일 추가... (Enter로 저장)"
          value={text}
          onChange={e => setText(e.target.value)}
          onFocus={() => setExpanded(true)}
          autoComplete="off"
        />
        <button
          type="button"
          className={`expand-btn ${expanded ? 'active' : ''}`}
          onClick={() => setExpanded(v => !v)}
          title="옵션 펼치기"
          aria-label="옵션 펼치기"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d={expanded ? 'M3 10l5-5 5 5' : 'M3 6l5 5 5-5'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button type="submit" className="add-btn" disabled={!text.trim()}>
          추가
        </button>
      </div>

      {expanded && (
        <div className="input-options">
          <div className="option-group">
            <label className="option-label">우선순위</label>
            <div className="priority-selector">
              {PRIORITIES.map(p => (
                <button
                  key={p.value}
                  type="button"
                  className={`priority-btn ${priority === p.value ? 'selected' : ''}`}
                  style={{ '--p-color': p.color }}
                  onClick={() => setPriority(p.value)}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="option-group">
            <label className="option-label" htmlFor="due-date-input">마감일</label>
            <input
              id="due-date-input"
              type="date"
              className="date-input"
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
          </div>
        </div>
      )}
    </form>
  )
}
