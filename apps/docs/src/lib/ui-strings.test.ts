import { describe, expect, it } from 'vitest'
import { docsStrings } from './ui-strings'

describe('docsStrings', () => {
  it('returns the French chrome labels for fr', () => {
    const t = docsStrings('fr')
    expect(t.onThisPage).toBe('Sur cette page')
    expect(t.previous).toBe('Précédent')
    expect(t.next).toBe('Suivant')
    expect(t.openMenu).toBe('Ouvrir le menu')
  })

  it('returns the English chrome labels for en', () => {
    expect(docsStrings('en').onThisPage).toBe('On this page')
  })

  it('falls back to French for an unknown locale', () => {
    expect(docsStrings('de')).toEqual(docsStrings('fr'))
  })
})
