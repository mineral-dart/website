import * as culori from 'culori'

// --color-accent-text of the dark theme (packages/ui/src/styles/globals.css).
const DEFAULT_PRIMARY_COLOR = '#5ed8f0'

export function resolveTailwindColor(value: string): string {
  if (/^\d+\s+\d+\s+\d+$/.test(value)) {
    return `rgb(${value})`
  }

  if (value.startsWith('oklch(')) {
    const parsed = culori.parse(value)
    if (parsed) {
      return culori.formatHex(parsed)
    }
  }

  return value
}

export function resolveColor(color?: string): string {
  return resolveTailwindColor(color ?? DEFAULT_PRIMARY_COLOR)
}
