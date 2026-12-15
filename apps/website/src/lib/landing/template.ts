const PLACEHOLDER = /\{\{\s*([^{}]*?)\s*\}\}/g

/** Mirrors core's `Placeholder.apply`: `{{ key }}` is replaced, unknown keys are left as is. Output is plain text. */
export function applyTemplate(template: string, values: Record<string, string | number>): string {
  return template.replace(PLACEHOLDER, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  )
}
