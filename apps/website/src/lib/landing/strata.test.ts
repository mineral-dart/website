import { describe, expect, it } from 'vitest'
import { generateStrata } from './strata'

describe('generateStrata', () => {
  it('is deterministic for the same seed and size', () => {
    expect(generateStrata(145, 28, 42)).toEqual(generateStrata(145, 28, 42))
  })

  it('differs when the seed differs', () => {
    expect(generateStrata(145, 28, 42)).not.toEqual(generateStrata(145, 28, 7))
  })

  it('stays inside the canvas', () => {
    const { pixels, sparkles } = generateStrata(145, 28, 42)
    for (const [x, y] of [...pixels, ...sparkles]) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThan(145)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThan(28)
    }
  })

  it.each([120, 145, 200, 320, 480])('spreads crystals over the whole width (%i)', (width) => {
    const { crystals } = generateStrata(width, 28, 42)
    const covered = new Set<number>()
    for (const crystal of crystals) {
      for (let c = 0; c < crystal.width; c++) covered.add(crystal.x + c)
    }
    const window = Math.ceil(width * 0.2)
    for (let start = 0; start + window <= width; start++) {
      let hit = false
      for (let x = start; x < start + window; x++) if (covered.has(x)) hit = true
      expect(hit, `no crystal in columns ${start}..${start + window}`).toBe(true)
    }
  })

  it('grows every crystal out of the rock', () => {
    const { crystals, surface } = generateStrata(145, 28, 42)
    expect(crystals.length).toBeGreaterThan(0)
    for (const crystal of crystals) {
      for (let c = 0; c < crystal.width; c++) {
        const column = crystal.x + c
        if (column < 0 || column >= surface.length) continue
        expect(crystal.base).toBeGreaterThanOrEqual(surface[column])
      }
    }
  })

  it('draws crystals first and the rock over their bases', () => {
    const { pixels } = generateStrata(145, 28, 42)
    const firstRock = pixels.findIndex(([, , color]) => color.startsWith('rock'))
    const lastCrystal = pixels.findLastIndex(([, , color]) => color === 'h' || color === 'd')
    expect(firstRock).toBeGreaterThan(0)
    expect(pixels.slice(0, firstRock).every(([, , color]) => !color.startsWith('rock'))).toBe(true)
    expect(lastCrystal).toBeGreaterThan(firstRock)
  })
})
