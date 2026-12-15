import { describe, expect, it } from 'vitest'
import { resolveCodeIcon } from './language-icons'

describe('resolveCodeIcon', () => {
  it('prefers an icon matching the label', () => {
    expect(resolveCodeIcon('js', 'tailwind.config.js')).toBe('devicon:tailwindcss')
  })

  it('falls back to the language icon', () => {
    expect(resolveCodeIcon('dart', 'bin/mon_bot.dart')).toBe('devicon:dart')
  })

  it('uses a generic icon for an unknown language', () => {
    expect(resolveCodeIcon('text')).toBe('mdi:code-tags')
  })

  it('uses the first command of a shell block when it is a known tool', () => {
    expect(resolveCodeIcon('sh', undefined, '  pnpm install')).toBe('devicon:pnpm')
    expect(resolveCodeIcon('bash', undefined, 'dart run')).toBe('devicon:bash')
  })
})
