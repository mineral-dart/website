import { describe, expect, it } from 'vitest'
import { ui } from './ui'

describe('ui dictionary', () => {
  it('fr has exactly the en keys', () => {
    expect(Object.keys(ui.fr).sort()).toEqual(Object.keys(ui.en).sort())
  })

  it('no value is empty', () => {
    for (const locale of ['en', 'fr'] as const) {
      for (const [key, value] of Object.entries(ui[locale])) {
        expect(value.trim(), `${locale}:${key}`).not.toBe('')
      }
    }
  })
})
