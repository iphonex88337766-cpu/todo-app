import { useState, useRef, useEffect } from 'react'

const PRIORITY_LABELS = { low: '낮음', medium: '보통', high: '높음' }

function formatDate(dateStr) {
  if (!dateStr) return null
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.floor((date - today) / 86400000)

  if (diff < 0) return { text: `${Math.abs(diff)}일 지남`, overdue: true }
  if (diff === 0) return { text: '오늘', today: true }
  if (diff === 1) return { text: '내일', soon: true }
  if (diff <= 3) return { text: `${diff}일 후`, soon: true }
  return {
    text: date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }),
  }
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  function commitEdit() {
    const trimmed = editText.trim()
    if (trimmed && trimmed !== todo.text) {
      onUpdate(todo.id, { text: trimmed })
    } else {
      setEditText(todo.text)
    }
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  const due = formatDate(todo.dueDate)

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''} priority-${todo.priority}`}>
      <div className="todo-item-inner">
        <button
          className="check-btn"
          onClick={() => onToggle(todo.id)}
          aria-label={todo.completed ? '완료 취소' : '완료'}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1.5" fill={todo.completed ? 'currentColor' : 'none'}/>
            {todo.completed && (
              <path d="M5.5 9l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            )}
          </svg>
        </button>

        <div className="todo-content">
          {editing ? (
            <input
              ref={inputRef}
              className="edit-input"
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={handleKeyDown}
            />
          ) : (
            <span
              className="todo-text"
              onDoubleClick={() => !todo.completed && setEditing(true)}
              title="더블클릭으로 수정"
            >
              {todo.text}
            </span>
          )}
          <div className="todo-meta">
            <span className={`priority-badge priority-${todo.priority}`}>
              {PRIORITY_LABELS[todo.priority]}
            </span>
            {due && (
              <span className={`due-badge ${due.overdue ? 'overdue' : due.today ? 'today' : due.soon ? 'soon' : ''}`}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <rect x="1" y="2" width="9" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
                  <path d="M3.5 1v2M7.5 1v2M1 5h9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                </svg>
                {due.text}
              </span>
            )}
          </div>
        </div>

        <div className="todo-actions">
          {!todo.completed && (
            <button
              className="icon-btn edit-action"
              onClick={() => setEditing(true)}
              title="수정"
              aria-label="수정"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9.5 2L12 4.5l-7 7H2.5V9l7-7z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <button
            className="icon-btn delete-action"
            onClick={() => onDelete(todo.id)}
            title="삭제"
            aria-label="삭제"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.7 7.5h6.6L11 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </li>
  )
}
