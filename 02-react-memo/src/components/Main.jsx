import { memo } from 'react'
import { useRenderCount } from '../hooks/useRenderCount.js'
import { PanelPlain } from './Panel.jsx'

function MainBase() {
  const renders = useRenderCount('Main')
  return (
    <div className="panel nested">
      <h2>Main</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <PanelPlain />
    </div>
  )
}

export const MainPlain = MainBase
export const MainMemo = memo(MainBase)
