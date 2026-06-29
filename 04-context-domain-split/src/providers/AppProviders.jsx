import { useMemo } from 'react'
import {
  AppContext,
  LocaleContext,
  ThemeContext,
  UserContext,
} from '../context/contexts.jsx'
import { FooterAfter, FooterBefore } from '../components/Footer.jsx'
import { HeaderAfter, HeaderBefore } from '../components/Header.jsx'
import { ProfileAfter, ProfileBefore } from '../components/Profile.jsx'

export function AppProviders({
  split,
  theme,
  setTheme,
  user,
  setUser,
  locale,
  setLocale,
}) {
  const appValue = useMemo(
    () => ({
      theme,
      setTheme,
      user,
      setUser,
      locale,
      setLocale,
    }),
    [theme, user, locale, setTheme, setUser, setLocale],
  )

  const themeValue = useMemo(() => ({ theme, setTheme }), [theme, setTheme])
  const userValue = useMemo(() => ({ user, setUser }), [user, setUser])
  const localeValue = useMemo(() => ({ locale, setLocale }), [locale, setLocale])

  if (split) {
    return (
      <ThemeContext.Provider value={themeValue}>
        <UserContext.Provider value={userValue}>
          <LocaleContext.Provider value={localeValue}>
            <HeaderAfter />
            <ProfileAfter />
            <FooterAfter />
          </LocaleContext.Provider>
        </UserContext.Provider>
      </ThemeContext.Provider>
    )
  }

  return (
    <AppContext.Provider value={appValue}>
      <HeaderBefore />
      <ProfileBefore />
      <FooterBefore />
    </AppContext.Provider>
  )
}
