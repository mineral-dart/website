import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Animates a container's height to follow the active panel.
 * Register each panel with `panelRef(key)`; apply `height` and `animated` to the wrapper.
 */
export function usePanelHeight(active: string) {
  const [height, setHeight] = useState<number>()
  const [animated, setAnimated] = useState(false)
  const panels = useRef<Partial<Record<string, HTMLElement | null>>>({})

  useEffect(() => {
    const panel = panels.current[active]
    if (!panel) return
    const measure = () => setHeight(panel.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(panel)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimated(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const panelRef = useCallback(
    (key: string) => (node: HTMLElement | null) => {
      panels.current[key] = node
    },
    [],
  )

  return { height, animated, panelRef }
}
