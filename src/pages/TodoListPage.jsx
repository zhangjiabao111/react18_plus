import React from 'react'
import TodoList from '../components/TodoList'

function TodoListPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Todo List 待办事项</h1>
        <p className="page-description">
          通过完整的待办事项应用，学习复杂状态管理和列表渲染
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <TodoList />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card">
            <h3>数组状态管理</h3>
            <p>
              在 React 中管理数组状态需要遵循不可变性原则，
              使用展开运算符或数组方法创建新数组。
            </p>
            <div className="code-example">
              <pre>{`// 添加项目
setTodos([...todos, newTodo])

// 删除项目
setTodos(todos.filter(todo => todo.id !== id))

// 更新项目
setTodos(todos.map(todo => 
  todo.id === id 
    ? { ...todo, completed: !todo.completed }
    : todo
))`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>列表渲染 key 属性</h3>
            <p>
              渲染列表时必须为每个项目提供唯一的 key 属性，
              帮助 React 识别哪些项目发生了变化。
            </p>
            <div className="code-example">
              <pre>{`// ✅ 正确：使用唯一 ID 作为 key
{todos.map(todo => (
  <li key={todo.id}>{todo.text}</li>
))}

// ❌ 错误：使用索引作为 key（可能导致性能问题）
{todos.map((todo, index) => (
  <li key={index}>{todo.text}</li>
))}`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>表单处理</h3>
            <p>
              受控组件是 React 中处理表单的标准方式，
              表单元素的值由 React 状态控制。
            </p>
            <div className="code-example">
              <pre>{`const [inputValue, setInputValue] = useState('')

<input
  type="text"
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
/>`}</pre>
            </div>
          </div>

          <div className="explanation-card tips">
            <h3>💡 最佳实践</h3>
            <ul>
              <li>始终使用唯一标识符作为列表项的 key</li>
              <li>将复杂的更新逻辑提取为单独的函数</li>
              <li>使用对象展开保持不可变性</li>
              <li>考虑使用 useReducer 管理更复杂的状态逻辑</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoListPage
