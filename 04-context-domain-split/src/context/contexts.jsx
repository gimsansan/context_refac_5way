import { createContext, useContext } from 'react'

export const AppContext = createContext(null)
export const ThemeContext = createContext(null)
export const UserContext = createContext(null)
export const LocaleContext = createContext(null)

export function useAppContext() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppContext missing provider')
  return value
}

export function useTheme() {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme missing provider')
  return value
}

export function useUser() {
  const value = useContext(UserContext)
  if (!value) throw new Error('useUser missing provider')
  return value
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale missing provider')
  return value
}
