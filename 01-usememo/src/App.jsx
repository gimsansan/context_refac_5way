import { useMemo, useState } from 'react'
import { ThemeContext } from './context/ThemeContext.jsx'
import { ThemeConsumer } from './components/ThemeConsumer.jsx'
import { useRenderCount } from './hooks/useRenderCount.js'

export default function App() {
  const appRenders = useRenderCount('App')
  const [theme, setTheme] = useState('light')
  const [counter, setCounter] = useState(0)
  const [useMemoEnabled, setUseMemoEnabled] = useState(false)

  const memoValue = useMemo(() => ({ theme, setTheme }), [theme])
  const inlineValue = { theme, setTheme }
  const contextValue = useMemoEnabled ? memoValue : inlineValue

  return (
    <div className="app">
      <h1>01 — useMemo (value 참조 안정화)</h1>
      <p className="subtitle">
        ThemeConsumer는 React.memo로 감싸져 있습니다. counter만 바꿀 때 Context value 객체가
        매번 새로 만들어지면(참조 변경) memo여도 ThemeConsumer가 리렌더됩니다. useMemo로 theme이
        같을 때 참조를 유지하면 비로소 건너뜁니다.
      </p>

      <div className="toggle-group">
        <button
          type="button"
          className={!useMemoEnabled ? 'active' : ''}
          onClick={() => setUseMemoEnabled(false)}
        >
          BEFORE — inline value
        </button>
        <button
          type="button"
          className={useMemoEnabled ? 'active' : ''}
          onClick={() => setUseMemoEnabled(true)}
        >
          AFTER — useMemo
        </button>
      </div>

      <div className="panel">
        <h2>App (무관한 state로 리렌더 유발)</h2>
        <p>
          App 렌더: <span className="badge">{appRenders}</span>
        </p>
        <p>
          counter: <strong>{counter}</strong>
        </p>
        <button type="button" onClick={() => setCounter((c) => c + 1)}>
          counter +1 (theme은 그대로)
        </button>
        <p className="hint">
          {useMemoEnabled
            ? 'useMemo ON — counter만 바꿔도 ThemeConsumer 렌더가 늘지 않아야 합니다.'
            : 'useMemo OFF — counter만 바꿔도 ThemeConsumer 렌더가 함께 증가합니다.'}
        </p>
      </div>

      <ThemeContext.Provider value={contextValue}>
        <ThemeConsumer />
      </ThemeContext.Provider>
    </div>
  )
}
