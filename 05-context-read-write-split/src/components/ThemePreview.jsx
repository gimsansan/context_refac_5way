import { memo } from 'react'
import { useTheme, useThemeValue } from '../context/ThemeContext.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function ThemePreviewView({ theme }) {
  const renders = useRenderCount('ThemePreview')
  return (
    <div className="panel">
      <h2>ThemePreview (theme 읽기)</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <div className="theme-preview" data-theme={theme}>
        현재 theme: <strong>{theme}</strong>
      </div>
    </div>
  )
}

export const ThemePreviewBefore = memo(function ThemePreviewBefore() {
  const { theme } = useTheme()
  return <ThemePreviewView theme={theme} />
})

export const ThemePreviewAfter = memo(function ThemePreviewAfter() {
  const theme = useThemeValue()
  return <ThemePreviewView theme={theme} />
})
