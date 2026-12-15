export const languageIcons: Record<string, string> = {
  markdown: 'devicon:markdown',
  mdx: 'devicon:markdown',
  html: 'devicon:html5',
  css: 'devicon:css3',
  javascript: 'devicon:javascript',
  js: 'devicon:javascript',
  typescript: 'devicon:typescript',
  ts: 'devicon:typescript',
  python: 'devicon:python',
  py: 'devicon:python',
  dart: 'devicon:dart',
  rust: 'catppuccin:rust',
  rs: 'catppuccin:rust',
  npm: 'devicon:npm',
  npx: 'devicon:npm',
  yarn: 'devicon:yarn',
  pnpm: 'devicon:pnpm',
  cargo: 'catppuccin:cargo',
  bun: 'devicon:bun',
  vite: 'devicon:vite',
  'tailwind.config.js': 'devicon:tailwindcss',
  'tailwind.config.ts': 'devicon:tailwindcss',
  react: 'devicon:react',
  nextjs: 'devicon:nextjs',
  svelte: 'devicon:svelte',
  vue: 'devicon:vuejs',
  go: 'devicon:go',
  bash: 'devicon:bash',
  sh: 'devicon:bash',
  shell: 'devicon:bash',
  sql: 'devicon:azuresqldatabase',
  yaml: 'devicon:yaml',
  yml: 'devicon:yaml',
  json: 'devicon:json',
  ini: 'mdi:file-cog-outline',
  dockerfile: 'devicon:docker',
  git: 'devicon:git',
  github: 'devicon:github',
  gitlab: 'devicon:gitlab',
  math: 'mdi:function-variant',
  latex: 'mdi:function-variant',
  mermaid: 'mdi:graph-outline',
}

export const shellLanguages = ['bash', 'sh', 'shell']
export const terminalCommands = ['npm', 'npx', 'pnpm', 'yarn', 'bun', 'cargo']

/** Header icon of a code block: label first, then language; shell blocks use the icon of their first command. */
export function resolveCodeIcon(language?: string, label?: string, code = ''): string {
  const lang = (language || '').toLowerCase()
  const lbl = (label || '').toLowerCase()
  const icon = languageIcons[lbl] || languageIcons[lang] || 'mdi:code-tags'

  if (!shellLanguages.includes(lang)) return icon

  const cmd = code.trim().match(/^(\w+)/)?.[1].toLowerCase()
  return cmd && terminalCommands.includes(cmd) && languageIcons[cmd] ? languageIcons[cmd] : icon
}
