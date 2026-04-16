import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Sidebar() {
  const location = useLocation()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const navItems = [
    { path: '/', label: '首页', icon: '🏠', description: '项目概览和学习路线' },
    { 
      path: '/counter', 
      label: 'useState', 
      icon: '🔢', 
      description: '状态管理基础',
      category: '基础 Hooks'
    },
    { 
      path: '/todolist', 
      label: 'TodoList', 
      icon: '📝', 
      description: '列表状态管理',
      category: '基础 Hooks'
    },
    { 
      path: '/userlist', 
      label: 'useEffect', 
      icon: '👥', 
      description: '副作用处理',
      category: '基础 Hooks'
    },
    { 
      path: '/batching', 
      label: '自动批处理', 
      icon: '⚡', 
      description: '性能优化特性',
      category: 'React 18 新特性'
    },
    { 
      path: '/suspense', 
      label: 'Suspense', 
      icon: '⏳', 
      description: '异步加载体验',
      category: 'React 18 新特性'
    },
    { 
      path: '/transition', 
      label: 'Transition', 
      icon: '🔄', 
      description: '并发渲染特性',
      category: 'React 18 新特性'
    },
  ]

  const groupedItems = navItems.reduce((acc, item) => {
    const category = item.category || '导航'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(item)
    return acc
  }, {})

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <Link to="/" className="sidebar-brand">
          <span className="brand-icon">⚛️</span>
          {!isCollapsed && <span className="brand-text">React 18 学习</span>}
        </Link>
        <button 
          className="toggle-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
          title={isCollapsed ? '展开侧边栏' : '收起侧边栏'}
        >
          {isCollapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="sidebar-nav">
        {Object.entries(groupedItems).map(([category, items]) => (
          <div key={category} className="nav-section">
            {!isCollapsed && (
              <div className="nav-section-title">{category}</div>
            )}
            <ul className="nav-menu">
              {items.map(item => (
                <li 
                  key={item.path} 
                  className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <Link to={item.path} className="nav-link">
                    <span className="nav-icon">{item.icon}</span>
                    {!isCollapsed && (
                      <div className="nav-content">
                        <span className="nav-label">{item.label}</span>
                        <span className="nav-desc">{item.description}</span>
                      </div>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {!isCollapsed && (
        <div className="sidebar-footer">
          <div className="progress-section">
            <div className="progress-title">学习进度</div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '0%' }}></div>
            </div>
            <div className="progress-text">0 / 6 示例完成</div>
          </div>
          <div className="tips-section">
            <div className="tips-icon">💡</div>
            <div className="tips-text">
              点击左侧菜单开始学习 React 18 的核心概念
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}

export default Sidebar
