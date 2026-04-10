import React, { useState, useTransition } from 'react'

function TransitionDemo() {
  const [isPending, startTransition] = useTransition()
  const [inputValue, setInputValue] = useState('')
  const [list, setList] = useState([])

  const handleChange = (e) => {
    const value = e.target.value
    setInputValue(value)
    
    // 使用 startTransition 标记非紧急更新
    startTransition(() => {
      // 模拟大量计算
      const newList = []
      for (let i = 0; i < 100; i++) {
        newList.push(`${value} - 项目 ${i + 1}`)
      }
      setList(newList)
    })
  }

  return (
    <div className="demo-card">
      <h2>Transitions (并发特性)</h2>
      <p className="description">React 18 新特性: useTransition Hook</p>
      
      <div className="demo-content">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="输入内容..."
          style={{ marginBottom: '16px' }}
        />
        
        {isPending && (
          <div style={{ 
            color: '#667eea', 
            marginBottom: '10px',
            fontSize: '0.9rem'
          }}>
            更新列表中...
          </div>
        )}
        
        <div style={{ 
          maxHeight: '200px', 
          overflowY: 'auto',
          background: 'white',
          borderRadius: '6px',
          padding: '10px'
        }}>
          {list.length > 0 ? (
            list.map((item, index) => (
              <div 
                key={index} 
                style={{ 
                  padding: '5px 0',
                  borderBottom: '1px solid #eee',
                  fontSize: '0.9rem'
                }}
              >
                {item}
              </div>
            ))
          ) : (
            <div style={{ color: '#999', textAlign: 'center' }}>
              输入内容生成列表
            </div>
          )}
        </div>
        
        <div style={{ 
          marginTop: '16px', 
          padding: '12px', 
          background: '#f3e5f5', 
          borderRadius: '6px',
          fontSize: '0.9rem'
        }}>
          <strong>说明:</strong> useTransition 允许你将状态更新标记为
          "非紧急"。这样 React 可以优先处理紧急更新（如输入响应），
          同时在后台处理非紧急更新（如大型列表渲染）。
        </div>
      </div>
      
      <div className="code-block">
{`const [isPending, startTransition] = useTransition()

startTransition(() => {
  // 非紧急更新
  setList(newList)
})

// isPending 指示过渡状态
{isPending && <Spinner />}`}
      </div>
    </div>
  )
}

export default TransitionDemo
