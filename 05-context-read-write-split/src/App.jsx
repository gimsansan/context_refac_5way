import { useState } from 'react'
import { ResetButtonAfter, ResetButtonBefore } from './components/ResetButton.jsx'
import { ThemePreviewAfter, ThemePreviewBefore } from './components/ThemePreview.jsx'
import { ThemeProviders } from './providers/ThemeProviders.jsx'

export default function App() {
  const [split, setSplit] = useState(false)
  const [theme, setTheme] = useState('dark')

  return (
    <div className="app">
      <h1>05 — Context 분리 (읽기 / 변경)</h1>
      <p className="subtitle">
        {`{ theme, setTheme }`}를 한 Context에 넣으면 theme이 바뀔 때 setTheme만 쓰는 컴포넌트도
        함께 리렌더됩니다. 읽기와 변경을 분리하면 setter-only 소비자는 안 깨어납니다. (소비자는
        모두 React.memo)
      </p>

      <div className="toggle-group">
        <button
          type="button"
          className={!split ? 'active' : ''}
          onClick={() => setSplit(false)}
        >
          BEFORE — Context 1개
        </button>
        <button
          type="button"
          className={split ? 'active' : ''}
          onClick={() => setSplit(true)}
        >
          AFTER — Value / Actions 분리
        </button>
      </div>

      <div className="panel">
        <h2>theme 변경 (ResetButton 렌더 관찰)</h2>
        <button type="button" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
          theme 토글 (light ↔ dark)
        </button>
        <p className="hint">
          {split
            ? '분리 후 — ThemePreview만 렌더 증가, ResetButton은 그대로여야 합니다.'
            : '분리 전 — theme 토글 시 ResetButton 렌더도 함께 증가합니다.'}
        </p>
      </div>

      <ThemeProviders split={split} theme={theme} setTheme={setTheme}>
        {split ? <ThemePreviewAfter /> : <ThemePreviewBefore />}
        {split ? <ResetButtonAfter /> : <ResetButtonBefore />}
      </ThemeProviders>
    </div>
  )
}
