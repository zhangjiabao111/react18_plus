import React from 'react'
import Counter from '../components/Counter'

function CounterPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>useState 计数器</h1>
        <p className="page-description">
          学习 React 最基础的 Hook - useState，掌握状态管理和事件处理
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <Counter />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card">
            <h3>什么是 useState？</h3>
            <p>
              useState 是 React 中最基础的 Hook，用于在函数组件中添加状态。
              它返回一个数组，包含当前状态值和更新该状态的函数。
            </p>
            <div className="code-example">
              <pre>{`const [count, setCount] = useState(0)

// count: 当前状态值 (初始值为 0)
// setCount: 用于更新 count 的函数`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>状态更新规则</h3>
            <ul>
              <li><strong>不可变性：</strong>不要直接修改状态，而是使用 setState 函数</li>
              <li><strong>异步更新：</strong>状态更新是异步的，可能在批量处理后执行</li>
              <li><strong>函数式更新：</strong>当新状态依赖于旧状态时，使用函数形式</li>
            </ul>
            <div className="code-example">
              <pre>{`// ❌ 错误：直接修改状态
count = count + 1

// ✅ 正确：使用 setState
setCount(count + 1)

// ✅ 更好：使用函数式更新（基于前一个状态）
setCount(prevCount => prevCount + 1)`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>常见使用场景</h3>
            <ul>
              <li>表单输入值管理</li>
              <li>开关状态控制（显示/隐藏）</li>
              <li>计数器、评分等数值状态</li>
              <li>列表数据管理</li>
            </ul>
          </div>

          <div className="explanation-card tips">
            <h3>💡 最佳实践</h3>
            <ul>
              <li>将相关状态组合成对象，或拆分为独立的 useState</li>
              <li>避免在渲染过程中调用 setState（会导致无限循环）</li>
              <li>使用函数式更新当新状态依赖于旧状态时</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CounterPage
