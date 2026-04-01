import { useState, useMemo } from 'react'
import './App.css'
import { useTodos } from './hooks/useTodos'
import { useTheme } from './hooks/useTheme'
import TodoInput from './components/TodoInput'
import TodoItem from './components/TodoItem'
import TodoFilter from './components/TodoFilter'
import ThemeToggle from './components/ThemeToggle'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

function sortTodos(todos, sort) {
  return [...todos].sort((a, b) => {
    if (sort === 'priority') return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]
    if (sort === 'due') {
      if (!a.dueDate && !b.dueDate) return 0
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return a.dueDate.localeCompare(b.dueDate)
    }
    return b.createdAt - a.createdAt
  })
}

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } = useTodos()
  const { theme, toggleTheme } = useTheme()
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('created')

  const counts = useMemo(() => ({
    all: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
  }), [todos])

  const visibleTodos = useMemo(() => {
    const filtered = todos.filter(t => {
      if (filter === 'active') return !t.completed
      if (filter === 'completed') return t.completed
      return true
    })
    return sortTodos(filtered, sort)
  }, [todos, filter, sort])

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <div className="header-title">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="logo">
              <rect width="28" height="28" rx="8" fill="var(--accent)"/>
              <path d="M7 9.5h14M7 14h9M7 18.5h11" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h1>Todo</h1>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </header>

        <TodoInput onAdd={addTodo} />

        <TodoFilter
          filter={filter}
          sort={sort}
          onFilterChange={setFilter}
          onSortChange={setSort}
          counts={counts}
          onClearCompleted={clearCompleted}
        />

        <main className="todo-list-wrapper">
          {visibleTodos.length === 0 ? (
            <div className="empty-state">
              {filter === 'completed'
                ? '완료된 할 일이 없습니다.'
                : filter === 'active'
                ? '진행 중인 할 일이 없습니다.'
                : '할 일을 추가해보세요!'}
            </div>
          ) : (
            <ul className="todo-list">
              {visibleTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onUpdate={updateTodo}
                />
              ))}
            </ul>
          )}
        </main>

        {todos.length > 0 && (
          <footer className="app-footer">
            <span>{counts.active}개 남음</span>
            {counts.completed > 0 && (
              <span className="footer-completed">{counts.completed}개 완료</span>
            )}
          </footer>
        )}
      </div>
    </div>
  )
}
