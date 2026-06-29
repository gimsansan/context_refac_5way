import { memo } from 'react'
import { useRenderCount } from '../hooks/useRenderCount.js'
import { MainMemo, MainPlain } from './Main.jsx'

function LayoutBase({ memoChildren }) {
  const renders = useRenderCount('Layout')
  const Main = memoChildren ? MainMemo : MainPlain

  return (
    <div className="panel nested">
      <h2>Layout</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
      <Main />
    </div>
  )
}

export const LayoutPlain = LayoutBase
export const LayoutMemo = memo(LayoutBase)
