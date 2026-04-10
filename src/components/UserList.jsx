import React, { useState, useEffect } from 'react'

function UserList() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // 模拟 API 调用
    const fetchUsers = async () => {
      try {
        setLoading(true)
        // 模拟网络延迟
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // 模拟数据
        const mockUsers = [
          { id: 1, name: '张三', email: 'zhangsan@example.com' },
          { id: 2, name: '李四', email: 'lisi@example.com' },
          { id: 3, name: '王五', email: 'wangwu@example.com' },
          { id: 4, name: '赵六', email: 'zhaoliu@example.com' },
        ]
        
        setUsers(mockUsers)
        setLoading(false)
      } catch (err) {
        setError('加载用户数据失败')
        setLoading(false)
      }
    }

    fetchUsers()
  }, []) // 空依赖数组表示只在组件挂载时执行

  if (loading) {
    return (
      <div className="demo-card">
        <h2>用户列表</h2>
        <p className="description">useEffect 数据获取示例</p>
        <div className="demo-content">
          <div className="loading">加载中...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="demo-card">
        <h2>用户列表</h2>
        <p className="description">useEffect 数据获取示例</p>
        <div className="demo-content">
          <div className="error">{error}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="demo-card">
      <h2>用户列表</h2>
      <p className="description">useEffect 数据获取示例</p>
      
      <div className="demo-content">
        <div className="user-list">
          {users.map(user => (
            <div key={user.id} className="user-item">
              <div className="user-avatar">
                {user.name.charAt(0)}
              </div>
              <div>
                <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                <div style={{ fontSize: '0.85rem', color: '#666' }}>
                  {user.email}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="code-block">
{`useEffect(() => {
  const fetchUsers = async () => {
    const response = await fetch('/api/users')
    const data = await response.json()
    setUsers(data)
  }
  fetchUsers()
}, [])`}
      </div>
    </div>
  )
}

export default UserList
