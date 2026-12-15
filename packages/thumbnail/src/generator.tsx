import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve, dirname } from 'node:path'
import satori from 'satori'
import { GEM, GEM_PALETTE } from './gem'
import { resolveColor } from './colors'
import { generateStrata } from './strata'

const __dirname = dirname(fileURLToPath(import.meta.url))
const asset = (name: string) => readFileSync(resolve(__dirname, 'assets', name))

const groteskRegular = asset('space-grotesk-latin-400-normal.woff')
const groteskMedium = asset('space-grotesk-latin-500-normal.woff')
const monoMedium = asset('jetbrains-mono-latin-500-normal.woff')
const logo = dataUri(asset('logo.svg').toString('utf8'))

// Dark theme tokens of packages/ui/src/styles/globals.css.
const color = {
  background: '#0c0f11',
  foreground: '#ecf0f2',
  muted: '#8b979e',
  border: '#232a2e',
  rock: ['#14191c', '#192024', '#1f282d', '#263137'],
}

// Same size as the Open Graph images of ferriskey.rs, autharie.fr, ferristrace.dev.
const WIDTH = 1200
const HEIGHT = 630
const FRAME = 60
const PADDING = 84

// Strata band at the bottom, in 8px pixels like the landing.
const PIXEL = 8
const STRATA_ROWS = 24

// Big gem on the right, in 14px pixels.
const GEM_PIXEL = 14

export interface ThumbnailOptions {
  headline?: string
  title: string
  description?: string
  primaryColor?: string
}

export async function generateThumbnail(options: ThumbnailOptions): Promise<string> {
  const { headline, title, description } = options
  const accent = resolveColor(options.primaryColor)
  const mono = {
    fontFamily: 'JetBrains Mono',
    fontWeight: 500,
    letterSpacing: '0.14em',
    textTransform: 'uppercase' as const,
  }
  const eyebrow = [headline, 'Dart', 'Discord'].filter(Boolean).join(' · ')
  // Keep the text above the crystals: long titles get a smaller size, and a
  // title long enough to need three lines drops the description.
  const titleSize = title.length <= 36 ? 66 : title.length <= 56 ? 56 : 48
  const showDescription = Boolean(description) && title.length <= 56

  const gemWidth = GEM[0].length * GEM_PIXEL
  const gemHeight = GEM.length * GEM_PIXEL
  const gemLeft = WIDTH - FRAME - 80 - gemWidth
  const gemTop = 92

  return satori(
    <div
      style={{
        width: WIDTH,
        height: HEIGHT,
        display: 'flex',
        position: 'relative',
        backgroundColor: color.background,
        fontFamily: 'Space Grotesk',
        color: color.foreground,
      }}
    >
      {/* Glow behind the gem */}
      <div
        style={{
          position: 'absolute',
          left: gemLeft - 220,
          top: gemTop - 200,
          width: gemWidth + 440,
          height: gemHeight + 400,
          backgroundImage: `radial-gradient(circle at center, ${accent}33 0%, ${accent}12 35%, transparent 68%)`,
        }}
      />

      {/* Frame rules, as the site's column */}
      <div style={{ position: 'absolute', left: FRAME, top: 0, width: 1, height: HEIGHT, backgroundColor: color.border }} />
      <div style={{ position: 'absolute', right: FRAME, top: 0, width: 1, height: HEIGHT, backgroundColor: color.border }} />

      <img
        src={strataSvg(title)}
        width={WIDTH}
        height={STRATA_ROWS * PIXEL}
        style={{ position: 'absolute', left: 0, bottom: 0 }}
      />
      <img src={gemSvg()} width={gemWidth} height={gemHeight} style={{ position: 'absolute', left: gemLeft, top: gemTop }} />
      <img src={sparklesSvg(accent)} width={WIDTH} height={HEIGHT} style={{ position: 'absolute', left: 0, top: 0 }} />

      {/* Text column */}
      <div
        style={{
          position: 'absolute',
          left: PADDING,
          top: 50,
          width: 760,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <img src={logo} width={34} height={37} />
          <span style={{ fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em' }}>Mineral</span>
        </div>

        <span style={{ ...mono, marginTop: 44, fontSize: 20, color: accent }}>{eyebrow}</span>
        <div
          style={{
            display: 'block',
            marginTop: 18,
            fontSize: titleSize,
            fontWeight: 500,
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
            lineClamp: 3,
            overflow: 'hidden',
          }}
        >
          {title}
        </div>
        {showDescription && (
          <div
            style={{
              display: 'block',
              marginTop: 20,
              fontSize: 28,
              lineHeight: 1.4,
              color: color.muted,
              lineClamp: 2,
              overflow: 'hidden',
            }}
          >
            {description}
          </div>
        )}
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

function dataUri(svg: string): string {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

/** Stable seed per title, so each page gets its own landscape and rebuilds give the same image. */
function seedOf(text: string): number {
  let hash = 7
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 2147483646
  return hash + 1
}

function pixelColor(key: string): string | undefined {
  if (key.startsWith('rock')) return color.rock[Number(key.slice(4)) - 1]
  return GEM_PALETTE[key]
}

/** The landing's strata (rock bands, crystals, veins) as one SVG of merged pixel runs. */
function strataSvg(title: string): string {
  const columns = WIDTH / PIXEL
  const { pixels } = generateStrata(columns, STRATA_ROWS, seedOf(title))
  const grid = new Map<string, string>()
  for (const [x, y, key] of pixels) {
    const fill = pixelColor(key)
    if (fill) grid.set(`${x},${y}`, fill)
  }

  const rects: string[] = []
  for (let y = 0; y < STRATA_ROWS; y++) {
    let x = 0
    while (x < columns) {
      const fill = grid.get(`${x},${y}`)
      if (!fill) {
        x++
        continue
      }
      let end = x + 1
      while (end < columns && grid.get(`${end},${y}`) === fill) end++
      rects.push(`<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${fill}"/>`)
      x = end
    }
  }

  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${columns} ${STRATA_ROWS}" shape-rendering="crispEdges">${rects.join('')}</svg>`,
  )
}

function gemSvg(): string {
  const rects = GEM.flatMap((row, y) =>
    row.split('').flatMap((key, x) =>
      GEM_PALETTE[key] ? [`<rect x="${x}" y="${y}" width="1" height="1" fill="${GEM_PALETTE[key]}"/>`] : [],
    ),
  )
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GEM[0].length} ${GEM.length}" shape-rendering="crispEdges">${rects.join('')}</svg>`,
  )
}

/** A few pixel sparkles around the gem. */
function sparklesSvg(accent: string): string {
  const sparkles: Array<[number, number, number]> = [
    [880, 120, 8],
    [1068, 210, 6],
    [905, 300, 6],
    [1040, 92, 4],
    [990, 352, 4],
  ]
  const shapes = sparkles
    .map(([x, y, s]) => {
      const h = s / 2
      return `<rect x="${x - h}" y="${y - s * 1.5}" width="${s}" height="${s * 3}" fill="${accent}"/><rect x="${x - s * 1.5}" y="${y - h}" width="${s * 3}" height="${s}" fill="${accent}"/>`
    })
    .join('')
  return dataUri(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" shape-rendering="crispEdges" opacity="0.8">${shapes}</svg>`,
  )
}
