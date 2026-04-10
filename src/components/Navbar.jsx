import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: '首页', icon: '🏠' },
    { path: '/counter', label: 'useState', icon: '🔢' },
    { path: '/todolist', label: 'TodoList', icon: '📝' },
    { path: '/userlist', label: 'useEffect', icon: '👥' },
    { path: '/batching', label: '自动批处理', icon: '⚡' },
    { path: '/suspense', label: 'Suspense', icon: '⏳' },
    { path: '/transition', label: 'Transition', icon: '🔄' },
  ]

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">
          <span className="logo">⚛️</span>
          <span>React 18 Demo</span>
        </Link>
      </div>
      
      <ul className="nav-menu">
        {navItems.map(item => (
          <li key={item.path} className={location.pathname === item.path ? 'active' : ''}>
            <Link to={item.path}>
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navbar
