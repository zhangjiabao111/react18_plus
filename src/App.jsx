import React from 'react'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import UserList from './components/UserList'
import AutomaticBatching from './components/AutomaticBatching'
import SuspenseDemo from './components/SuspenseDemo'
import TransitionDemo from './components/TransitionDemo'

function App() {
  return (
    <div className="app">
      <header>
        <h1>React 18 学习 Demo</h1>
        <p>探索 React 18 的新特性和核心概念</p>
      </header>
      
      <div className="demo-grid">
        <Counter />
        <TodoList />
        <UserList />
        <AutomaticBatching />
        <SuspenseDemo />
        <TransitionDemo />
      </div>
    </div>
  )
}

export default App
