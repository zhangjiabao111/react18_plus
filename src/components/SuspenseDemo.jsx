import React, { Suspense, useState } from 'react'

// 模拟一个懒加载的组件
const LazyComponent = React.lazy(() => 
  new Promise(resolve => {
    setTimeout(() => {
      resolve({
        default: function LazyLoadedComponent() {
          return (
            <div style={{ 
              padding: '20px', 
              background: '#e3f2fd', 
              borderRadius: '8px',
              textAlign: 'center'
            }}>
              <h3>懒加载组件已加载!</h3>
              <p>这个组件是异步加载的</p>
            </div>
          )
        }
      })
    }, 1500) // 模拟 1.5 秒加载时间
  })
)

function SuspenseDemo() {
  const [showLazy, setShowLazy] = useState(false)

  return (
    <div className="demo-card">
      <h2>Suspense 演示</h2>
      <p className="description">React 18 新特性: Suspense 和懒加载</p>
      
      <div className="demo-content">
        <button onClick={() => setShowLazy(!showLazy)}>
          {showLazy ? '隐藏组件' : '加载异步组件'}
        </button>
        
        {showLazy && (
          <Suspense fallback={
            <div style={{ 
              padding: '20px', 
              textAlign: 'center',
              color: '#667eea'
            }}>
              <div>加载中...</div>
              <div style={{ fontSize: '0.85rem', marginTop: '8px' }}>
                组件正在异步加载
              </div>
            </div>
          }>
            <div style={{ marginTop: '16px' }}>
              <LazyComponent />
            </div>
          </Suspense>
        )}
        
        <div style={{ 
          marginTop: '16px', 
          padding: '12px', 
          background: '#fff3e0', 
          borderRadius: '6px',
          fontSize: '0.9rem'
        }}>
          <strong>说明:</strong> Suspense 让你可以在组件加载时显示
          备用内容（如加载指示器），提升用户体验。React 18 增强了
          Suspense 的功能，使其更加稳定和强大。
        </div>
      </div>
      
      <div className="code-block">
{`const LazyComponent = React.lazy(() => import('./Component'))

<Suspense fallback={<Loading />}>
  <LazyComponent />
</Suspense>`}
      </div>
    </div>
  )
}

export default SuspenseDemo
