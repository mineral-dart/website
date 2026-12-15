import { describe, expect, it } from 'vitest'
import { filterLogs, type LogLine } from './log-filter'

const line = (level: LogLine['level']): LogLine => ({ level, time: '11:00:00', source: 'mineral', message: level })
const lines = [line('trace'), line('info'), line('warn'), line('error'), line('fatal')]

describe('filterLogs', () => {
  it('keeps everything at trace', () => {
    expect(filterLogs(lines, 'trace')).toEqual(lines)
  })

  it('drops trace at info', () => {
    expect(filterLogs(lines, 'info').map((l) => l.level)).toEqual(['info', 'warn', 'error', 'fatal'])
  })

  it('keeps only warn and above at warn', () => {
    expect(filterLogs(lines.slice(0, 4), 'warn').map((l) => l.level)).toEqual(['warn', 'error'])
  })

  it('keeps error and fatal at error', () => {
    expect(filterLogs(lines, 'error').map((l) => l.level)).toEqual(['error', 'fatal'])
  })

  it('preserves input order', () => {
    const mixed = [line('error'), line('info'), line('warn')]
    expect(filterLogs(mixed, 'info').map((l) => l.level)).toEqual(['error', 'info', 'warn'])
  })
})
