export type Theme = 'light' | 'dark' | 'system'

const DARK_QUERY = '(prefers-color-scheme: dark)'

export function resolveTheme(theme: Theme, prefersDark: boolean): 'light' | 'dark' {
  if (theme === 'system') return prefersDark ? 'dark' : 'light'
  return theme
}

export function applyTheme(theme: Theme): void {
  const prefersDark = window.matchMedia(DARK_QUERY).matches
  document.documentElement.classList.toggle('dark', resolveTheme(theme, prefersDark) === 'dark')
  document.documentElement.dataset.theme = theme
}

export function watchSystemTheme(onChange: () => void): () => void {
  const mq = window.matchMedia(DARK_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}
