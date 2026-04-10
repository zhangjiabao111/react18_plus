import React, { useState } from 'react'

function AutomaticBatching() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState('')
  const [renderCount, setRenderCount] = useState(0)

  // 用于统计渲染次数
  React.useEffect(() => {
    setRenderCount(prev => prev + 1)
  })

  const handleMultipleUpdates = () => {
    // React 18 自动批处理: 这些更新会被合并为一次渲染
    setCount(c => c + 1)
    setText('更新于: ' + new Date().toLocaleTimeString())
  }

  const handleTimeoutUpdate = () => {
    // 即使在 setTimeout 中，React 18 也会自动批处理
    setTimeout(() => {
      setCount(c => c + 1)
      setText('Timeout 更新于: ' + new Date().toLocaleTimeString())
    }, 100)
  }

  return (
    <div className="demo-card">
      <h2>自动批处理 (Automatic Batching)</h2>
      <p className="description">React 18 新特性: 自动批处理多个状态更新</p>
      
      <div className="demo-content">
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '1.2rem', marginBottom: '8px' }}>
            计数: {count}
          </div>
          <div style={{ color: '#666', marginBottom: '8px' }}>
            {text || '点击按钮更新状态'}
          </div>
          <div style={{ fontSize: '0.85rem', color: '#999' }}>
            渲染次数: {renderCount}
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={handleMultipleUpdates}>
            同步批量更新
          </button>
          <button onClick={handleTimeoutUpdate}>
            setTimeout 批量更新
          </button>
        </div>
        
        <div style={{ 
          marginTop: '16px', 
          padding: '12px', 
          background: '#e8f5e9', 
          borderRadius: '6px',
          fontSize: '0.9rem'
        }}>
          <strong>说明:</strong> React 18 会自动批处理多个状态更新，
          即使在 setTimeout、Promise 或原生事件处理程序中也是如此。
          这减少了不必要的重新渲染次数。
        </div>
      </div>
      
      <div className="code-block">
{`// React 18 自动批处理
setTimeout(() => {
  setCount(c => c + 1)  // 不会立即重新渲染
  setText('new text')    // 不会立即重新渲染
  // 两者合并为一次重新渲染
}, 1000)`}
      </div>
    </div>
  )
}

export default AutomaticBatching
