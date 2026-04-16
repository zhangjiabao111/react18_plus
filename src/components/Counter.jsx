import React, { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  return (
    <div className="demo-card">
      <h2>useState 计数器</h2>
      <p className="description">React 基础 Hook - useState 示例</p>
      
      <div className="demo-content">
        <div className="counter">{count}</div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button onClick={() => setCount(prev => prev - 1)}>减少</button>
          <button onClick={() => setCount(0)}>重置</button>
          <button onClick={() => setCount(prev => prev + 1)}>增加</button>
        </div>
      </div>
      
      <div className="code-block">
{`const [count, setCount] = useState(0)
<button onClick={() => setCount(count + 1)}>
  增加
</button>`}
      </div>
    </div>
  )
}

export default Counter
