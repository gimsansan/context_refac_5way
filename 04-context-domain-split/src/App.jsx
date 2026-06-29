import { useState } from 'react'
import { AppProviders } from './providers/AppProviders.jsx'

export default function App() {
  const [split, setSplit] = useState(false)
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState('guest')
  const [locale, setLocale] = useState('ko')

  return (
    <div className="app">
      <h1>04 — Context 분리 (도메인별)</h1>
      <p className="subtitle">
        한 AppContext에 theme · user · locale이 섞이면 theme만 바꿔도 전부 리렌더됩니다.
        도메인별 Context로 나누면 해당 값을 쓰는 컴포넌트만 리렌더됩니다.
      </p>

      <div className="toggle-group">
        <button
          type="button"
          className={!split ? 'active' : ''}
          onClick={() => setSplit(false)}
        >
          BEFORE — AppContext 1개
        </button>
        <button
          type="button"
          className={split ? 'active' : ''}
          onClick={() => setSplit(true)}
        >
          AFTER — Theme / User / Locale 분리
        </button>
      </div>

      <div className="panel">
        <h2>상태 변경 (하나씩 눌러보세요)</h2>
        <div className="controls">
          <button type="button" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
            theme 변경
          </button>
          <button type="button" onClick={() => setUser((u) => (u === 'guest' ? 'admin' : 'guest'))}>
            user 변경
          </button>
          <button type="button" onClick={() => setLocale((l) => (l === 'ko' ? 'en' : 'ko'))}>
            locale 변경
          </button>
        </div>
        <p className="hint">
          {split
            ? '분리 후 — theme 변경 시 Header만, user 변경 시 Profile만, locale 변경 시 Footer만 렌더 증가.'
            : '분리 전 — 어떤 값을 바꿔도 Header · Profile · Footer 전부 렌더 증가.'}
        </p>
      </div>

      <AppProviders
        split={split}
        theme={theme}
        setTheme={setTheme}
        user={user}
        setUser={setUser}
        locale={locale}
        setLocale={setLocale}
      />
    </div>
  )
}
