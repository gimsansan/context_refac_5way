import { memo } from 'react'
import { useTheme, useThemeActions } from '../context/ThemeContext.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function ResetButtonView({ setTheme }) {
  const renders = useRenderCount('ResetButton')
  return (
    <div className="panel">
      <h2>ResetButton (setTheme만 사용)</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <button type="button" onClick={() => setTheme('light')}>
        theme을 light로 초기화
      </button>
      <p className="hint">
        theme 값은 읽지 않습니다. 분리 후에는 theme이 바뀌어도 이 컴포넌트는 리렌더되지 않아야
        합니다.
      </p>
    </div>
  )
}

export const ResetButtonBefore = memo(function ResetButtonBefore() {
  const { setTheme } = useTheme()
  return <ResetButtonView setTheme={setTheme} />
})

export const ResetButtonAfter = memo(function ResetButtonAfter() {
  const setTheme = useThemeActions()
  return <ResetButtonView setTheme={setTheme} />
})
