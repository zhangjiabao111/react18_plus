import React, { useState } from 'react'

function TodoList() {
  const [todos, setTodos] = useState([
    { id: 1, text: '学习 React 18', completed: false },
    { id: 2, text: '掌握 Hooks', completed: true },
    { id: 3, text: '构建项目', completed: false }
  ])
  const [inputValue, setInputValue] = useState('')

  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: inputValue,
        completed: false
      }])
      setInputValue('')
    }
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <div className="demo-card">
      <h2>Todo List</h2>
      <p className="description">状态管理和列表渲染示例</p>
      
      <div className="demo-content">
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="添加新任务..."
            style={{ flex: 1, marginBottom: 0 }}
          />
          <button onClick={addTodo}>添加</button>
        </div>
        
        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
              />
              <span style={{ flex: 1 }}>{todo.text}</span>
              <button 
                onClick={() => deleteTodo(todo.id)}
                style={{ 
                  padding: '5px 10px', 
                  fontSize: '0.8rem',
                  background: '#e74c3c'
                }}
              >
                删除
              </button>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="code-block">
{`const [todos, setTodos] = useState([...])
const toggleTodo = (id) => {
  setTodos(todos.map(todo =>
    todo.id === id 
      ? { ...todo, completed: !todo.completed } 
      : todo
  ))
}`}
      </div>
    </div>
  )
}

export default TodoList
