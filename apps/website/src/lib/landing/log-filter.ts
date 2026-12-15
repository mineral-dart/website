export type LogLevel = 'trace' | 'info' | 'warn' | 'error' | 'fatal'

export interface LogLine {
  level: LogLevel
  time: string
  source: string
  message: string
}

const ORDER: Record<LogLevel, number> = { trace: 0, info: 1, warn: 2, error: 3, fatal: 4 }

export function filterLogs(lines: LogLine[], level: LogLevel): LogLine[] {
  return lines.filter((line) => ORDER[line.level] >= ORDER[level])
}
