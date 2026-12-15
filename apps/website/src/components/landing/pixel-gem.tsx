import { GEM, GEM_PALETTE } from '../../lib/landing/strata'

export function PixelGem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 9 13"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
    >
      {GEM.flatMap((row, y) =>
        row.split('').flatMap((key, x) =>
          GEM_PALETTE[key] ? [<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={GEM_PALETTE[key]} />] : [],
        ),
      )}
    </svg>
  )
}
