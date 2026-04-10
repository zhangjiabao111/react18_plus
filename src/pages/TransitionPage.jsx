import React from 'react'
import TransitionDemo from '../components/TransitionDemo'

function TransitionPage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Transitions 并发特性</h1>
        <p className="page-description">
          React 18 新特性：使用 useTransition 实现流畅的用户体验，优先处理紧急更新
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <TransitionDemo />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card highlight">
            <h3>🆕 React 18 并发渲染</h3>
            <p>
              useTransition 让你可以将状态更新标记为"非紧急"，
              React 会优先处理紧急更新（如输入响应），同时在后台处理非紧急更新。
            </p>
          </div>

          <div className="explanation-card">
            <h3>为什么需要 Transitions？</h3>
            <p>
              当某个状态更新需要大量计算或渲染时，可能会阻塞用户界面，
              导致输入卡顿。Transitions 允许你区分紧急更新和非紧急更新。
            </p>
            <div className="scenario-example">
              <div className="scenario">
                <h4>紧急更新 (Urgent)</h4>
                <ul>
                  <li>文本输入</li>
                  <li>按钮点击</li>
                  <li>菜单切换</li>
                </ul>
                <p>需要立即响应，保持界面流畅</p>
              </div>
              <div className="scenario">
                <h4>过渡更新 (Transition)</h4>
                <ul>
                  <li>大型列表过滤</li>
                  <li>复杂图表重绘</li>
                  <li>页面内容切换</li>
                </ul>
                <p>可以延迟，优先保证交互响应</p>
              </div>
            </div>
          </div>

          <div className="explanation-card">
            <h3>useTransition 用法</h3>
            <p>
              useTransition 返回一个数组，包含 isPending 状态和 startTransition 函数。
            </p>
            <div className="code-example">
              <pre>{`import { useTransition } from 'react'

const [isPending, startTransition] = useTransition()

// 在事件处理程序中使用
const handleChange = (e) => {
  // 紧急更新：立即响应输入
  setInputValue(e.target.value)
  
  // 过渡更新：标记为非紧急
  startTransition(() => {
    setSearchResults(filterLargeList(e.target.value))
  })
}`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>isPending 状态</h3>
            <p>
              isPending 指示过渡是否正在进行，
              可以用来显示加载状态或禁用按钮。
            </p>
            <div className="code-example">
              <pre>{`const [isPending, startTransition] = useTransition()

return (
  <>
    <input 
      value={value} 
      onChange={handleChange}
      style={{
        opacity: isPending ? 0.8 : 1
      }}
    />
    {isPending && <Spinner />}
    <Results results={results} />
  </>
)`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>useDeferredValue</h3>
            <p>
              另一个并发特性，用于延迟更新某些部分的值，
              类似于 debounce，但由 React 控制。
            </p>
            <div className="code-example">
              <pre>{`import { useDeferredValue } from 'react'

const [text, setText] = useState('')
// 延迟版本的 text，会在紧急更新后更新
const deferredText = useDeferredValue(text)

// 使用 deferredText 渲染大型列表
// 输入保持流畅，列表稍后更新
<SlowList text={deferredText} />`}</pre>
            </div>
          </div>

          <div className="explanation-card tips">
            <h3>💡 使用建议</h3>
            <ul>
              <li>只对耗时的状态更新使用 startTransition</li>
              <li>使用 isPending 提供视觉反馈</li>
              <li>useDeferredValue 适合传递给子组件的延迟值</li>
              <li>不要对所有更新都使用过渡，保持界面响应性</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TransitionPage
