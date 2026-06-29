import { useTheme } from '../context/ThemeContext.jsx'

export function Layout() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="panel">
      <h2>Layout (UI만 담당)</h2>
      <p>
        현재 theme: <span className="badge">{theme}</span>
      </p>
      <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        theme 토글
      </button>
    </div>
  )
}
