import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  const features = [
    {
      path: '/counter',
      title: 'useState 计数器',
      description: '学习 React 最基础的状态管理 Hook，掌握状态更新和事件处理。',
      icon: '🔢',
      tags: ['Hook', '基础']
    },
    {
      path: '/todolist',
      title: 'Todo List',
      description: '通过待办事项列表演练复杂状态管理、列表渲染和表单处理。',
      icon: '📝',
      tags: ['列表', '表单']
    },
    {
      path: '/userlist',
      title: 'useEffect 数据获取',
      description: '学习使用 useEffect 进行副作用处理，模拟 API 数据获取。',
      icon: '👥',
      tags: ['Effect', '异步']
    },
    {
      path: '/batching',
      title: '自动批处理',
      description: 'React 18 新特性：了解自动批处理如何优化性能，减少不必要的渲染。',
      icon: '⚡',
      tags: ['React 18', '性能']
    },
    {
      path: '/suspense',
      title: 'Suspense',
      description: 'React 18 新特性：学习异步组件加载和优雅加载状态处理。',
      icon: '⏳',
      tags: ['React 18', '懒加载']
    },
    {
      path: '/transition',
      title: 'Transitions',
      description: 'React 18 新特性：使用 useTransition 实现并发更新，提升用户体验。',
      icon: '🔄',
      tags: ['React 18', '并发']
    }
  ]

  return (
    <div className="home-page">
      <section className="hero">
        <h1>React 18 学习之旅</h1>
        <p className="subtitle">
          通过 6 个精心设计的交互示例，从基础到进阶，全面掌握 React 18 的核心概念和新特性
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">6</span>
            <span className="stat-label">交互示例</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">React 18 新特性</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">实践驱动</span>
          </div>
        </div>
      </section>

      <section className="features-grid">
        <h2>学习内容</h2>
        <div className="grid">
          {features.map((feature, index) => (
            <Link to={feature.path} key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <div className="feature-tags">
                {feature.tags.map((tag, i) => (
                  <span key={i} className="tag">{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="react18-features">
        <h2>React 18 新特性概览</h2>
        <div className="features-list">
          <div className="feature-item">
            <div className="feature-number">01</div>
            <div className="feature-content">
              <h4>自动批处理 (Automatic Batching)</h4>
              <p>React 18 自动将多个状态更新合并为一次重新渲染，提升应用性能。</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-number">02</div>
            <div className="feature-content">
              <h4>Suspense 增强</h4>
              <p>改进的 Suspense 组件，更好的异步加载体验和错误处理。</p>
            </div>
          </div>
          <div className="feature-item">
            <div className="feature-number">03</div>
            <div className="feature-content">
              <h4>并发渲染 (Concurrent Rendering)</h4>
              <p>使用 useTransition 和 useDeferredValue 实现更流畅的用户体验。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="get-started">
        <h2>开始学习</h2>
        <p>点击下方按钮，从第一个示例开始你的 React 18 学习之旅！</p>
        <Link to="/counter" className="btn-primary">
          开始第一个示例 →
        </Link>
      </section>
    </div>
  )
}

export default Home
