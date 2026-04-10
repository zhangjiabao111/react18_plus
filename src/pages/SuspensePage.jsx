import React from 'react'
import SuspenseDemo from '../components/SuspenseDemo'

function SuspensePage() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Suspense 异步加载</h1>
        <p className="page-description">
          React 18 新特性：学习 Suspense 组件和代码分割，优化应用加载体验
        </p>
      </div>

      <div className="page-content">
        <div className="demo-section">
          <SuspenseDemo />
        </div>

        <div className="explanation-section">
          <h2>知识点详解</h2>
          
          <div className="explanation-card highlight">
            <h3>🆕 React 18 Suspense 增强</h3>
            <p>
              Suspense 让你可以在组件等待异步操作时显示备用内容（如加载指示器），
              React 18 增强了 Suspense 的功能，使其更加稳定和强大。
            </p>
          </div>

          <div className="explanation-card">
            <h3>代码分割 (Code Splitting)</h3>
            <p>
              使用 React.lazy 和动态导入，将应用拆分为更小的代码块，
              只在需要时加载，减少初始加载时间。
            </p>
            <div className="code-example">
              <pre>{`// 传统导入：包含在主包中
import HeavyComponent from './HeavyComponent'

// 懒加载：按需加载
const HeavyComponent = React.lazy(
  () => import('./HeavyComponent')
)`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>Suspense 基础用法</h3>
            <p>
              将懒加载组件包裹在 Suspense 中，
              在组件加载期间显示 fallback 内容。
            </p>
            <div className="code-example">
              <pre>{`import { Suspense } from 'react'

<Suspense fallback={<LoadingSpinner />}>
  <HeavyComponent />
</Suspense>

// 也可以包裹多个组件
<Suspense fallback={<Loading />}>
  <ComponentA />
  <ComponentB />
  <ComponentC />
</Suspense>`}</pre>
            </div>
          </div>

          <div className="explanation-card">
            <h3>错误边界 (Error Boundaries)</h3>
            <p>
              结合错误边界处理懒加载失败的情况，
              提供更好的错误处理体验。
            </p>
            <div className="code-example">
              <pre>{`class ErrorBoundary extends React.Component {
  state = { hasError: false }
  
  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>加载失败，请刷新重试</h1>
    }
    return this.props.children
  }
}

// 使用
<ErrorBoundary>
  <Suspense fallback={<Loading />}>
    <LazyComponent />
  </Suspense>
</ErrorBoundary>`}</pre>
            </div>
          </div>

          <div className="explanation-card tips">
            <h3>💡 最佳实践</h3>
            <ul>
              <li>在路由级别进行代码分割，实现页面级懒加载</li>
              <li>使用有意义的 fallback UI，提升用户体验</li>
              <li>结合错误边界处理加载失败情况</li>
              <li>避免过度分割，保持合理的代码块大小</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SuspensePage
