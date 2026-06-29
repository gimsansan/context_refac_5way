import { useRef } from 'react'

export function useRenderCount(label) {
  const count = useRef(0)
  count.current += 1
  console.log(`[render] ${label}: #${count.current}`)
  return count.current
}
