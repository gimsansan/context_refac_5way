import { useMemo, useState } from 'react'
import { ThemeContext } from '../context/ThemeContext.jsx'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')
  const value = useMemo(() => ({ theme, setTheme }), [theme])

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={theme} className="theme-preview">
        {children}
      </div>
    </ThemeContext.Provider>
  )
}
