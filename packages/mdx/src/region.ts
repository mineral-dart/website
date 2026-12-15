function dedent(lines: string[]): string[] {
  const indents = lines
    .filter((line) => line.trim() !== '')
    .map((line) => line.length - line.trimStart().length)
  const strip = indents.length > 0 ? Math.min(...indents) : 0
  return lines.map((line) => line.slice(Math.min(strip, line.length - line.trimStart().length)))
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function extractRegion(source: string, name?: string): string {
  const whole = source.replace(/\n+$/, '')
  if (!name) {
    return whole
      .split('\n')
      .filter((line) => !/^\s*(\/\/|#) #(region(\s.*)?|endregion)\s*$/.test(line))
      .join('\n')
      .replace(/^(\s*\n)+/, '')
  }

  const lines = source.split('\n')
  const start = lines.findIndex((line) => new RegExp(`^\\s*(//|#) #region ${escapeRegExp(name)}\\s*$`).test(line))
  if (start === -1) throw new Error(`Region "${name}" not found`)

  const end = lines.findIndex((line, i) => i > start && /^\s*(\/\/|#) #endregion\s*$/.test(line))
  if (end === -1) throw new Error(`Region "${name}" not found`)

  return dedent(lines.slice(start + 1, end)).join('\n').replace(/\n\s*$/, '')
}
