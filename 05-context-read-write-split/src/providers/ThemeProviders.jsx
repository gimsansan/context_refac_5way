import { useMemo } from 'react'
import {
  ThemeActionsContext,
  ThemeContext,
  ThemeValueContext,
} from '../context/ThemeContext.jsx'

export function ThemeProviders({ split, theme, setTheme, children }) {
  const combinedValue = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  if (split) {
    return (
      <ThemeValueContext.Provider value={theme}>
        <ThemeActionsContext.Provider value={setTheme}>
          {children}
        </ThemeActionsContext.Provider>
      </ThemeValueContext.Provider>
    )
  }

  return <ThemeContext.Provider value={combinedValue}>{children}</ThemeContext.Provider>
}
