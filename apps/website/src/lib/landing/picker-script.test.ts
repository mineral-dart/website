import { describe, expect, it } from 'vitest'
import { EVENT_POOL, pickerFrames } from './picker-script'

describe('pickerFrames', () => {
  const frames = pickerFrames()

  it('ends on the reply with every row hidden', () => {
    const last = frames[frames.length - 1]
    expect(last.reply).toBe(true)
    expect(last.visible).toEqual([])
  })

  it('shows only say while the query is /sa', () => {
    const matching = frames.filter((frame) => frame.query === '/sa')
    expect(matching.length).toBeGreaterThan(0)
    for (const frame of matching) expect(frame.visible).toEqual(['say'])
  })

  it('cycles the selection say, suggest, soundboard, suggest, say on /s', () => {
    const selections = frames
      .filter((frame) => frame.query === '/s' && frame.selected)
      .map((frame) => frame.selected)
      .slice(0, 5)
    expect(selections).toEqual(['say', 'suggest', 'soundboard', 'suggest', 'say'])
  })

  it('types the full message before replying', () => {
    expect(frames.some((frame) => frame.query === '/say message: Ship it on Friday.')).toBe(true)
    expect(frames.filter((frame) => frame.reply)).toHaveLength(1)
  })

  it('has a positive delay on every frame', () => {
    for (const frame of frames) expect(frame.delay).toBeGreaterThan(0)
  })
})

describe('EVENT_POOL', () => {
  it('has the eight entries with tag and class name only', () => {
    expect(EVENT_POOL).toHaveLength(8)
    for (const entry of EVENT_POOL) expect(Object.keys(entry).sort()).toEqual(['name', 'tag', 'tone'])
  })
})
