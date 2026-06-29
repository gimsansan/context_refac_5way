import { useRenderCount } from '../hooks/useRenderCount.js'

export function PanelPlain() {
  const renders = useRenderCount('Panel')
  return (
    <div className="panel nested">
      <h2>Panel</h2>
      <p>
        렌더: <span className="badge">{renders}</span>
      </p>
    </div>
  )
}

export const PanelMemo = PanelPlain
// Panel is simple leaf - memo on Main/Layout is enough; keep Panel as shared
