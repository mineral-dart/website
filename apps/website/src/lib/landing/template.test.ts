import { describe, expect, it } from 'vitest'
import { applyTemplate } from './template'

describe('applyTemplate', () => {
  it('inserts values as plain text, never interpreting them', () => {
    expect(applyTemplate('Hi {{ member.name }}', { 'member.name': '<b>' })).toBe('Hi <b>')
  })

  it('accepts optional spaces around the key', () => {
    expect(applyTemplate('{{a}} {{  a  }}', { a: 1 })).toBe('1 1')
  })

  it('leaves unknown keys untouched', () => {
    expect(applyTemplate('Token {{ env.TOKEN }}', { 'env.RULES': '1' })).toBe('Token {{ env.TOKEN }}')
  })

  it('does not re-expand placeholders found inside a value', () => {
    expect(applyTemplate('{{ a }}', { a: '{{ b }}', b: 'x' })).toBe('{{ b }}')
  })

  it('keeps replacement patterns like $& literal', () => {
    expect(applyTemplate('{{ a }}', { a: '$& $1' })).toBe('$& $1')
  })

  it('does not match inherited object keys', () => {
    expect(applyTemplate('{{ constructor }}', {})).toBe('{{ constructor }}')
  })
})
