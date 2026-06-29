import { memo } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { useRenderCount } from '../hooks/useRenderCount.js'

function ThemeConsumerBase() {
  const renders = useRenderCount('ThemeConsumer')
  const { theme, setTheme } = useTheme()

  return (
    <div className="panel">
      <h2>ThemeConsumer (memo + Context 구독)</h2>
      <p>
        렌더 횟수: <span className="badge">{renders}</span>
      </p>
      <p>
        현재 theme: <strong>{theme}</strong>
      </p>
      <div className="row">
        <button type="button" onClick={() => setTheme('light')}>
          light
        </button>
        <button type="button" onClick={() => setTheme('dark')}>
          dark
        </button>
      </div>
    </div>
  )
}

// memo로 감싸야 "부모 리렌더로 인한 재렌더"가 차단되고,
// 그 결과 Context value 참조가 바뀔 때만 재렌더된다 → useMemo 효과가 보인다.
export const ThemeConsumer = memo(ThemeConsumerBase)
