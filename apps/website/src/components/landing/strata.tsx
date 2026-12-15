import { useEffect, useRef } from 'react'
import { GEM_PALETTE } from '@explainer/ui/lib/gem'
import { generateStrata } from '../../lib/landing/strata'

const PIXEL = 8
const SEED = 42

function rockColors(): string[] {
  const style = getComputedStyle(document.documentElement)
  return [1, 2, 3, 4].map((n) => style.getPropertyValue(`--color-rock-${n}`).trim())
}

export function Strata() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const layer = document.createElement('canvas')
    let sparkles: Array<[number, number]> = []
    let frame = 0

    const paint = () => {
      const width = Math.ceil(canvas.clientWidth / PIXEL)
      const height = Math.ceil(canvas.clientHeight / PIXEL)
      if (width === 0 || height === 0) return
      canvas.width = layer.width = width
      canvas.height = layer.height = height
      const layerContext = layer.getContext('2d')
      if (!layerContext) return

      const rock = rockColors()
      const strata = generateStrata(width, height, SEED)
      sparkles = strata.sparkles
      for (const [x, y, color] of strata.pixels) {
        layerContext.fillStyle = color.startsWith('rock') ? rock[Number(color.slice(4)) - 1] : GEM_PALETTE[color]
        layerContext.fillRect(x, y, 1, 1)
      }
      render(0)
    }

    const render = (time: number) => {
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(layer, 0, 0)
      if (reduceMotion.matches) return
      sparkles.forEach(([x, y], index) => {
        const level = Math.sin(time / 600 + index * 2.3)
        if (level <= 0.8) return
        context.fillStyle = '#FFFFFF'
        context.fillRect(x, y, 1, 1)
        if (level <= 0.93) return
        context.fillStyle = 'rgba(255,255,255,.75)'
        context.fillRect(x - 1, y, 1, 1)
        context.fillRect(x + 1, y, 1, 1)
        context.fillRect(x, y - 1, 1, 1)
        context.fillRect(x, y + 1, 1, 1)
      })
    }

    const tick = (time: number) => {
      render(time)
      frame = requestAnimationFrame(tick)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      if (reduceMotion.matches) render(0)
      else frame = requestAnimationFrame(tick)
    }

    paint()
    start()

    const resize = new ResizeObserver(paint)
    resize.observe(canvas)
    const theme = new MutationObserver(paint)
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    reduceMotion.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      theme.disconnect()
      reduceMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-[220px] w-full border-t border-border [image-rendering:pixelated]"
    />
  )
}
