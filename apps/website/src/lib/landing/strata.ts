export const GEM: string[] = [
  '...hh....',
  '..haab...',
  '.haabbc..',
  '.habbbcc.',
  'haabbbccd',
  'habbbcccd',
  'aabbbccdd',
  'abbbcccdd',
  'abbccccdd',
  '.bbcccdd.',
  '.bcccdd..',
  '..ccdd...',
  '...cd....',
]

export const GEM_PALETTE: Record<string, string> = {
  h: '#E8FCFF',
  a: '#8BE6F7',
  b: '#38B4D4',
  c: '#0A82B4',
  d: '#05598C',
}

export type StrataPixel = [x: number, y: number, color: string]

export interface Crystal {
  x: number
  base: number
  width: number
  height: number
}

export interface Strata {
  pixels: StrataPixel[]
  sparkles: Array<[number, number]>
  surface: number[]
  crystals: Crystal[]
}

function random(seed: number): () => number {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
}

export function generateStrata(width: number, height: number, seed: number): Strata {
  const rand = random(seed)
  const pixels: StrataPixel[] = []
  const sparkles: Array<[number, number]> = []
  const crystals: Crystal[] = []

  const surface: number[] = []
  const middle = Math.round(height * 0.5)
  let current = middle
  for (let x = 0; x < width; x++) {
    if (rand() < 0.22) current += rand() < 0.5 ? -1 : 1
    current = Math.max(middle - 3, Math.min(middle + 3, current))
    surface.push(current)
  }

  const put = (x: number, y: number, color: string) => {
    if (x >= 0 && x < width && y >= 0 && y < height) pixels.push([x, y, color])
  }

  const groundAt = (x0: number, wd: number, lift: number) => {
    let ground = 0
    for (let c = 0; c < wd; c++) {
      const column = Math.max(0, Math.min(width - 1, x0 + c))
      ground = Math.max(ground, surface[column])
    }
    return ground + lift
  }

  const prism = (x0: number, wd: number, ht: number, lift: number) => {
    const bottom = groundAt(x0, wd, lift)
    const mid = (wd - 1) / 2
    const tip = Math.ceil(wd / 2)
    const top = bottom - ht
    for (let y = top; y <= bottom + 4; y++) {
      const r = y - top
      for (let c = 0; c < wd; c++) {
        if (r < tip && Math.abs(c - mid) > r) continue
        let color = c === 0 ? 'a' : c === wd - 1 ? 'd' : c < mid ? 'b' : c === Math.round(mid) && wd > 3 ? 'b' : 'c'
        if (r < tip) color = c < mid ? 'a' : c > mid ? 'c' : 'b'
        else if (c === 0 && r < tip + 3) color = 'h'
        put(x0 + c, y, color)
      }
    }
    sparkles.push([x0, top + tip])
    crystals.push({ x: x0, base: bottom, width: wd, height: ht })
  }

  const slots = Math.max(5, Math.round(width / 16))
  for (let i = 0; i < slots; i++) {
    const cx = Math.max(4, Math.min(width - 10, Math.floor(((i + 0.5) * width) / slots - 2 + (rand() - 0.5) * 6)))
    const big = rand() < 0.55
    const mh = big ? 9 + Math.floor(rand() * 6) : 5 + Math.floor(rand() * 3)
    const mw = big ? 5 : 3
    if (rand() < 0.7) prism(cx - 3, 3, Math.max(3, mh - 3 - Math.floor(rand() * 3)), 1)
    prism(cx, mw, mh, 0)
    if (rand() < 0.6) prism(cx + mw, 3, Math.max(3, mh - 2 - Math.floor(rand() * 4)), 1)
  }

  for (let x = 0; x < width; x++) {
    for (let y = surface[x]; y < height; y++) {
      const depth = (y - surface[x]) / (height - surface[x])
      let band = Math.min(3, Math.floor(depth * 4 + Math.sin((x + y * 3) * 0.09) * 0.35))
      if (rand() < 0.04) band = Math.min(3, band + 1)
      pixels.push([x, y, `rock${Math.max(0, band) + 1}`])
    }
  }

  const veins = Math.max(3, Math.round(width / 30))
  for (let i = 0; i < veins; i++) {
    const vx = Math.floor(rand() * (width - 4))
    const ground = surface[Math.min(width - 1, vx)]
    const vy = ground + 4 + Math.floor(rand() * Math.max(1, height - ground - 9))
    const vh = 3 + Math.floor(rand() * 2)
    for (let row = 0; row < vh; row++) {
      for (let c = 0; c < 3; c++) {
        if (row === 0 && c !== 1) continue
        put(vx + c, vy + row, c === 0 ? 'a' : c === 1 ? 'b' : 'd')
      }
    }
    sparkles.push([vx + 1, vy])
  }

  return { pixels, sparkles, surface, crystals }
}
