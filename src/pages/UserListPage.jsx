import React from 'react'
import UserList from '../components/UserList'

function UserListPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>useEffect 数据获取</h1>
        <p className="page-description">
          学习使用 useEffect 处理副作用，模拟真实的数据获取场景
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <UserList />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card">
            <h3>useEffect 基础</h3>
            <p>
              useEffect 用于在函数组件中执行副作用操作，
              如数据获取、订阅、手动修改 DOM 等。
            </p>
            <div className="code-example">
              <pre>{`useEffect(() => {
  // 副作用逻辑
  console.log('组件挂载或更新')
  
  // 清理函数（可选）
  return () => {
    console.log('组件卸载或依赖变化')
  }
}, [dependencies]) // 依赖数组`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>依赖数组的作用</h3>
            <ul>
              <li><strong>[]（空数组）：</strong>只在组件挂载时执行</li>
              <li><strong>[prop, state]：</strong>在依赖项变化时执行</li>
              <li><strong>省略数组：</strong>每次渲染都执行（不推荐）</li>
            </ul>
            <div className="code-example">
              <pre>{`// 只在挂载时执行
useEffect(() => {
  fetchData()
}, [])

// 在 count 变化时执行
useEffect(() => {
  document.title = \`Count: \${count}\`
}, [count])`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>异步数据获取模式</h3>
            <p>
              在 useEffect 中进行 API 调用的标准模式，
              包含加载状态、错误处理和清理逻辑。
            </p>
            <div className="code-example">
              <pre>{`useEffect(() => {
  let isCancelled = false
  
  const fetchData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/data')
      const data = await response.json()
      
      if (!isCancelled) {
        setData(data)
      }
    } catch (error) {
      if (!isCancelled) {
        setError(error.message)
      }
    } finally {
      if (!isCancelled) {
        setLoading(false)
      }
    }
  }
  
  fetchData()
  
  // 清理函数，防止内存泄漏
  return () => {
    isCancelled = true
  }
}, [])`}</pre>
            </div>
          </div>

          <div className="explanation-card tips">
            <h3>💡 最佳实践</h3>
            <ul>
              <li>始终提供依赖数组，避免不必要的执行</li>
              <li>处理异步操作时添加清理逻辑，防止内存泄漏</li>
              <li>使用 loading 和 error 状态提升用户体验</li>
              <li>考虑使用自定义 Hook 封装数据获取逻辑</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserListPage
