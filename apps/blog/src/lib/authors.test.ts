import { describe, expect, it } from 'vitest'
import { getAuthor } from './authors'

describe('getAuthor', () => {
  it('gives the role in the post locale', () => {
    expect(getAuthor('leadcode_dev', 'fr')?.title).toBe('Créateur de Mineral')
    expect(getAuthor('leadcode_dev', 'en')?.title).toBe('Creator of Mineral')
  })

  it('falls back to English for another locale', () => {
    expect(getAuthor('leadcode_dev', 'de')?.title).toBe('Creator of Mineral')
  })

  it('returns undefined for an unknown author', () => {
    expect(getAuthor('nobody')).toBeUndefined()
  })
})
