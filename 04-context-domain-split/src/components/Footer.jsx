import { memo } from 'react'
import { useAppContext, useLocale } from '../context/contexts.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function FooterView({ locale }) {
  const renders = useRenderCount('Footer')
  return (
    <div className="panel">
      <h2>Footer (locale만 사용)</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <p>locale: {locale}</p>
    </div>
  )
}

export const FooterBefore = memo(function FooterBefore() {
  const { locale } = useAppContext()
  return <FooterView locale={locale} />
})

export const FooterAfter = memo(function FooterAfter() {
  const { locale } = useLocale()
  return <FooterView locale={locale} />
})
