import React from 'react'
import AutomaticBatching from '../components/AutomaticBatching'

function BatchingPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>自动批处理 (Automatic Batching)</h1>
        <p className="page-description">
          React 18 新特性：了解自动批处理如何优化性能，减少不必要的渲染
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <AutomaticBatching />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card highlight">
            <h3>🆕 React 18 自动批处理</h3>
            <p>
              React 18 引入了自动批处理功能，即使在 setTimeout、Promise、
              原生事件处理程序中，多个状态更新也会被自动合并为一次重新渲染。
            </p>
          </div>

          <div className="explanation-card">
            <h3>React 17 vs React 18</h3>
            <div className="comparison">
              <div className="comparison-item">
                <h4>React 17</h4>
                <ul>
                  <li>只在 React 事件处理程序中批处理</li>
                  <li>setTimeout 中每次 setState 都触发渲染</li>
                  <li>Promise 中每次 setState 都触发渲染</li>
                </ul>
              </div>
              <div className="comparison-item">
                <h4>React 18</h4>
                <ul>
                  <li>在所有情况下自动批处理</li>
                  <li>setTimeout 中合并多次更新</li>
                  <li>Promise 中合并多次更新</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="explanation-card">
            <h3>代码对比</h3>
            <div className="code-example">
              <pre>{`// React 17: 触发 2 次渲染
setTimeout(() => {
  setCount(c => c + 1)  // 渲染 1
  setFlag(f => !f)       // 渲染 2
}, 1000)

// React 18: 只触发 1 次渲染
setTimeout(() => {
  setCount(c => c + 1)  // 不立即渲染
  setFlag(f => !f)       // 不立即渲染
  // 合并为 1 次渲染
}, 1000)`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>如何禁用自动批处理</h3>
            <p>
              在某些特殊场景下，你可能希望立即应用状态更新，
              可以使用 flushSync 强制同步更新。
            </p>
            <div className="code-example">
              <pre>{`import { flushSync } from 'react-dom'

// 强制立即更新，不参与批处理
flushSync(() => {
  setCount(c => c + 1)
})
// 此时 DOM 已更新
console.log(count) // 新值`}</pre>
            </div>
          </div>

          <div className="explanation-card tips">
            <h3>💡 性能优化建议</h3>
            <ul>
              <li>大多数情况下，让 React 自动处理批处理</li>
              <li>只在必要时使用 flushSync（如需要读取最新 DOM）</li>
              <li>自动批处理减少了渲染次数，提升应用性能</li>
              <li>无需修改现有代码，React 18 自动启用</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BatchingPage
