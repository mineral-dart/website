import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
import satori from 'satori'
import { resolveColor } from './colors'

const __dirname = dirname(fileURLToPath(import.meta.url))
const asset = (name: string) => readFileSync(resolve(__dirname, 'assets', name))

const groteskRegular = asset('space-grotesk-latin-400-normal.woff')
const groteskMedium = asset('space-grotesk-latin-500-normal.woff')
const monoMedium = asset('jetbrains-mono-latin-500-normal.woff')
const logo = `data:image/svg+xml;base64,${asset('logo.svg').toString('base64')}`

// Dark theme tokens of packages/ui/src/styles/globals.css.
const color = {
  background: '#0c0f11',
  foreground: '#ecf0f2',
  muted: '#8b979e',
  border: '#232a2e',
}

const WIDTH = 960
const HEIGHT = 540
// Same framed column as the site: vertical rules and two horizontal bands.
const GUTTER = 56
const BAND = 64

export interface ThumbnailOptions {
  headline?: string
  title: string
  description?: string
  primaryColor?: string
}

export async function generateThumbnail(options: ThumbnailOptions): Promise<string> {
  const { headline, title, description } = options
  const accent = resolveColor(options.primaryColor)
  const mono = { fontFamily: 'JetBrains Mono', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase' as const }

  return satori(
    <div
      style={{
        width: WIDTH,
        height: HEIGHT,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: color.background,
        fontFamily: 'Space Grotesk',
        color: color.foreground,
        position: 'relative',
      }}
    >
      {/* Frame rules */}
      <div style={{ position: 'absolute', left: GUTTER, top: 0, width: 1, height: HEIGHT, backgroundColor: color.border }} />
      <div style={{ position: 'absolute', right: GUTTER, top: 0, width: 1, height: HEIGHT, backgroundColor: color.border }} />
      <div style={{ position: 'absolute', left: 0, top: BAND, width: WIDTH, height: 1, backgroundColor: color.border }} />
      <div style={{ position: 'absolute', left: 0, bottom: BAND, width: WIDTH, height: 1, backgroundColor: color.border }} />

      {/* Top band: brand and section */}
      <div
        style={{
          height: BAND,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `0 ${GUTTER + 28}px`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={logo} width={26} height={28} />
          <span style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em' }}>Mineral</span>
        </div>
        {headline && <span style={{ ...mono, fontSize: 15, color: accent }}>{headline}</span>}
      </div>

      {/* Body */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: `0 ${GUTTER + 28}px`,
        }}
      >
        <div
          style={{
            display: 'block',
            fontSize: 58,
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
            lineClamp: 3,
            overflow: 'hidden',
          }}
        >
          {title}
        </div>
        {description && (
          <div
            style={{
              display: 'block',
              marginTop: 24,
              fontSize: 24,
              lineHeight: 1.45,
              color: color.muted,
              lineClamp: 2,
              overflow: 'hidden',
            }}
          >
            {description}
          </div>
        )}
      </div>

      {/* Bottom band */}
      <div
        style={{
          height: BAND,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: `0 ${GUTTER + 28}px`,
        }}
      >
        <span style={{ ...mono, fontSize: 14, color: color.muted }}>Taillé en Dart</span>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 10, height: 10, backgroundColor: accent }} />
          <div style={{ width: 10, height: 10, backgroundColor: accent, opacity: 0.55 }} />
          <div style={{ width: 10, height: 10, backgroundColor: accent, opacity: 0.25 }} />
        </div>
      </div>
    </div>,
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: 'Space Grotesk', data: groteskRegular, weight: 400 },
        { name: 'Space Grotesk', data: groteskMedium, weight: 500 },
        { name: 'JetBrains Mono', data: monoMedium, weight: 500 },
      ],
    },
  )
}
