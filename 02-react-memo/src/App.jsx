import { useState } from 'react'
import { LayoutMemo, LayoutPlain } from './components/Layout.jsx'
import { useRenderCount } from './hooks/useRenderCount.js'

export default function App() {
  const appRenders = useRenderCount('App')
  const [counter, setCounter] = useState(0)
  const [memoEnabled, setMemoEnabled] = useState(false)

  const Layout = memoEnabled ? LayoutMemo : LayoutPlain

  return (
    <div className="app">
      <h1>02 — React.memo (컴포넌트 리렌더 건너뜀)</h1>
      <p className="subtitle">
        부모 App만 리렌더될 때 props가 안 바뀐 자식 트리는 memo로 건너뛸 수 있습니다.
      </p>

      <div className="toggle-group">
        <button
          type="button"
          className={!memoEnabled ? 'active' : ''}
          onClick={() => setMemoEnabled(false)}
        >
          BEFORE — memo 없음
        </button>
        <button
          type="button"
          className={memoEnabled ? 'active' : ''}
          onClick={() => setMemoEnabled(true)}
        >
          AFTER — memo 적용
        </button>
      </div>

      <div className="panel">
        <h2>App</h2>
        <p>
          App 렌더: <span className="badge">{appRenders}</span>
        </p>
        <p>
          counter: <strong>{counter}</strong>
        </p>
        <button type="button" onClick={() => setCounter((c) => c + 1)}>
          counter +1
        </button>
        <p className="hint">
          {memoEnabled
            ? 'memo ON — counter만 바꿀 때 Layout/Main 렌더가 늘지 않아야 합니다.'
            : 'memo OFF — App 리렌더 시 Layout → Main → Panel 전부 함께 리렌더됩니다.'}
        </p>
      </div>

      <Layout memoChildren={memoEnabled} />
    </div>
  )
}
