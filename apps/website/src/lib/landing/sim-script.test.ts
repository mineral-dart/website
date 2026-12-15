import { describe, expect, it } from 'vitest'
import { COMMAND_NAMES, SIM_LABELS, simFrames } from './sim-script'

describe('simFrames', () => {
  it('uses /saluer and never /greet in French', () => {
    const json = JSON.stringify(simFrames('fr'))
    expect(json).toContain('/saluer')
    expect(json).not.toContain('/greet')
  })

  it('uses /greet and never /saluer in English', () => {
    const json = JSON.stringify(simFrames('en'))
    expect(json).toContain('/greet')
    expect(json).not.toContain('/saluer')
  })

  it('starts empty and ends on the reply with every receive row lit', () => {
    const frames = simFrames('en')
    expect(frames[0].reply).toBe(false)
    expect(frames[0].recv).toEqual({ member: false, tone: false, loc: false })
    const last = frames[frames.length - 1]
    expect(last.reply).toBe(true)
    expect(last.used).toBe(true)
    expect(last.popup).toBeNull()
    expect(last.recv).toEqual({ member: true, tone: true, loc: true })
  })

  it('shows the filtered command list for /gr', () => {
    const frame = simFrames('en').find((f) => f.input.text === '/gr')
    expect(frame?.popup?.items).toEqual([['/greet', 'Greet a member']])
  })

  it('walks member then tone options in order', () => {
    const frames = simFrames('en')
    const heads = frames.flatMap((f) => (f.popup ? [f.popup.head] : []))
    expect(heads.indexOf('member')).toBeLessThan(heads.indexOf('tone'))
    expect(heads.indexOf('Commands')).toBeLessThan(heads.indexOf('member'))
  })

  it('translates the command name, description and labels', () => {
    expect(COMMAND_NAMES.fr).toEqual({ name: 'saluer', description: 'Saluer un membre' })
    expect(SIM_LABELS.fr.used).toBe('a utilisé')
    expect(JSON.stringify(simFrames('fr'))).toContain('Saluer un membre')
  })
})
