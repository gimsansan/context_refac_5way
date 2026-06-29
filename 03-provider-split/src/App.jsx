import { Layout } from './components/Layout.jsx'
import { ThemeProvider } from './providers/ThemeProvider.jsx'

export default function App() {
  return (
    <div className="app">
      <h1>03 — Provider 분리 (코드 정리)</h1>
      <p className="subtitle">
        렌더 최적화가 아니라 역할 분리입니다. theme state · useMemo · Provider · data-theme는{' '}
        <code>ThemeProvider.jsx</code>, App은 감싸기만 합니다.
      </p>

      <div className="panel">
        <h2>파일 구조 비교</h2>
        <div className="file-tree">
          <div className="file-box before">
            <h3>BEFORE — App.jsx 한 파일</h3>
            <ul>
              <li>theme state</li>
              <li>useMemo</li>
              <li>Provider</li>
              <li>data-theme</li>
              <li>Layout</li>
            </ul>
          </div>
          <div className="file-box after">
            <h3>AFTER — 분리</h3>
            <ul>
              <li>
                <strong>ThemeProvider.jsx</strong> — state, useMemo, Provider, data-theme
              </li>
              <li>
                <strong>App.jsx</strong> — ThemeProvider로 감싸기만
              </li>
              <li>
                <strong>Layout.jsx</strong> — UI
              </li>
            </ul>
          </div>
        </div>
        <p className="hint">
          동작은 동일합니다. Context 로직이 커지거나 재사용할 때 파일을 나누면 읽기 쉬워집니다.
        </p>
      </div>

      <ThemeProvider>
        <Layout />
      </ThemeProvider>
    </div>
  )
}
