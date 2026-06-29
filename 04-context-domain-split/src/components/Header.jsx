import { memo } from 'react'
import { useAppContext, useTheme } from '../context/contexts.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function HeaderView({ theme }) {
  const renders = useRenderCount('Header')
  return (
    <div className="panel">
      <h2>Header (theme만 사용)</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <p>theme: {theme}</p>
    </div>
  )
}

export const HeaderBefore = memo(function HeaderBefore() {
  const { theme } = useAppContext()
  return <HeaderView theme={theme} />
})

export const HeaderAfter = memo(function HeaderAfter() {
  const { theme } = useTheme()
  return <HeaderView theme={theme} />
})
