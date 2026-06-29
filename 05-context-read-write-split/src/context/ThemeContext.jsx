import { createContext, useContext } from 'react'

export const ThemeContext = createContext(null)
export const ThemeValueContext = createContext(null)
export const ThemeActionsContext = createContext(null)

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme missing provider')
  return value
}

export function useThemeValue() {
  const theme = useContext(ThemeValueContext)
  if (theme === null) throw new Error('useThemeValue missing provider')
  return theme
}

export function useThemeActions() {
  const setTheme = useContext(ThemeActionsContext)
  if (!setTheme) throw new Error('useThemeActions missing provider')
  return setTheme
}
