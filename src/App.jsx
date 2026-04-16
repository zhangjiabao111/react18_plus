import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Home from './pages/Home'
import CounterPage from './pages/CounterPage'
import TodoListPage from './pages/TodoListPage'
import UserListPage from './pages/UserListPage'
import BatchingPage from './pages/BatchingPage'
import SuspensePage from './pages/SuspensePage'
import TransitionPage from './pages/TransitionPage'

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed)
  }

  return (
    <div className={`app-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={handleToggleSidebar}
      />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/counter" element={<CounterPage />} />
          <Route path="/todolist" element={<TodoListPage />} />
          <Route path="/userlist" element={<UserListPage />} />
          <Route path="/batching" element={<BatchingPage />} />
          <Route path="/suspense" element={<SuspensePage />} />
          <Route path="/transition" element={<TransitionPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
